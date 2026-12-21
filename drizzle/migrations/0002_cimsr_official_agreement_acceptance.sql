create table public.agreement_versions (version text primary key, document_path text not null, document_sha256 text not null, title text not null);
grant select on public.agreement_versions to authenticated; grant all on public.agreement_versions to service_role;
alter table public.agreement_versions enable row level security;
create policy agreement_versions_read on public.agreement_versions for select to authenticated using(true);
insert into public.agreement_versions values ('v2','CIMSR_Volunteer_Retainer_Agreement-v2.pdf','436097e21b2bb012bc9f63d3035736dba23d7bedefaa4bf22264a34edf5ca7af','Volunteer Retainer & Covenant Agreement');
create policy agreement_pdf_read on storage.objects for select to authenticated using(bucket_id='cimsr-agreements' and name='CIMSR_Volunteer_Retainer_Agreement-v2.pdf');
create table public.agreement_acceptances (id uuid primary key default gen_random_uuid(), application_id uuid not null unique references public.applications(id), user_id uuid not null references public.profiles(id), version text not null references public.agreement_versions(version), document_sha256 text not null, legal_name text not null, consent_text text not null, application_snapshot jsonb not null, signed_at timestamptz not null default now(), verification_hash text not null);
create index agreement_acceptances_user on public.agreement_acceptances(user_id);
create index agreement_acceptances_version on public.agreement_acceptances(version);
grant select on public.agreement_acceptances to authenticated; grant all on public.agreement_acceptances to service_role;
alter table public.agreement_acceptances enable row level security;
create policy agreement_acceptances_read on public.agreement_acceptances for select to authenticated using(user_id=(select auth.uid()) or (select public.has_role((select auth.uid()),'admin')));
create function public.accept_official_agreement(_application_id uuid,_legal_name text,_version text,_document_sha256 text,_consent boolean) returns uuid language plpgsql security definer set search_path=public as $$
declare a public.applications; v public.agreement_versions; receipt_id uuid:=gen_random_uuid(); signed_time timestamptz:=clock_timestamp(); consent_statement text:='I have read the complete CIMSR Volunteer Retainer & Covenant Agreement v2, agree to its terms, and intend my typed full legal name to serve as my electronic signature. I consent to electronic records and understand that institutional sign-off is recorded separately.'; snapshot jsonb;
begin
 if auth.uid() is null then raise exception 'Sign in to accept the agreement'; end if;
 select * into a from public.applications where id=_application_id and user_id=auth.uid() for update;
 if not found then raise exception 'Application not found'; end if;
 if a.status<>'approved' then raise exception 'CIMSR approval is required before signing'; end if;
 if not coalesce(_consent,false) then raise exception 'Explicit electronic signature consent is required'; end if;
 if btrim(_legal_name)<>btrim(a.full_name) then raise exception 'Signature must match your application full legal name'; end if;
 select * into v from public.agreement_versions where version=_version and document_sha256=_document_sha256;
 if not found or v.version<>'v2' then raise exception 'Review the current official agreement before signing'; end if;
 if exists(select 1 from public.agreement_acceptances where application_id=a.id) then raise exception 'This agreement has already been accepted'; end if;
 snapshot:=to_jsonb(a);
 insert into public.agreement_acceptances(id,application_id,user_id,version,document_sha256,legal_name,consent_text,application_snapshot,signed_at,verification_hash) values(receipt_id,a.id,auth.uid(),v.version,v.document_sha256,btrim(_legal_name),consent_statement,snapshot,signed_time,encode(sha256(convert_to(jsonb_build_object('receipt_id',receipt_id,'application',snapshot,'version',v.version,'document_sha256',v.document_sha256,'legal_name',btrim(_legal_name),'consent',consent_statement,'signed_at',signed_time)::text,'UTF8')),'hex'));
 return receipt_id;
end $$;
revoke all on function public.accept_official_agreement(uuid,text,text,text,boolean) from public,anon; grant execute on function public.accept_official_agreement(uuid,text,text,text,boolean) to authenticated;