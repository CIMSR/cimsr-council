create table public.agreement_countersignatures (id uuid primary key default gen_random_uuid(), acceptance_id uuid not null unique references public.agreement_acceptances(id), officer_user_id uuid not null references public.profiles(id), officer_name text not null, office text not null default 'President / Secretariat', signed_at timestamptz not null default now());
create index agreement_countersignatures_officer on public.agreement_countersignatures(officer_user_id);
grant select on public.agreement_countersignatures to authenticated; grant all on public.agreement_countersignatures to service_role;
alter table public.agreement_countersignatures enable row level security;
create policy countersignatures_read on public.agreement_countersignatures for select to authenticated using((select public.has_role((select auth.uid()),'admin')) or exists(select 1 from public.agreement_acceptances a where a.id=acceptance_id and a.user_id=(select auth.uid())));
create function public.countersign_official_agreement(_acceptance_id uuid,_officer_name text,_authorized boolean) returns uuid language plpgsql security definer set search_path=public as $$ declare result uuid; begin
if auth.uid() is null or not public.has_role(auth.uid(),'admin') then raise exception 'CIMSR administrator access required'; end if;
if not coalesce(_authorized,false) then raise exception 'President / Secretariat authority attestation required'; end if;
if length(btrim(_officer_name))<2 or length(btrim(_officer_name))>200 then raise exception 'Enter the authorized officer full legal name'; end if;
if not exists(select 1 from public.agreement_acceptances a join public.applications p on p.id=a.application_id where a.id=_acceptance_id and p.status='approved') then raise exception 'An approved application and volunteer acceptance are required'; end if;
insert into public.agreement_countersignatures(acceptance_id,officer_user_id,officer_name) values(_acceptance_id,auth.uid(),btrim(_officer_name)) returning id into result; return result;
end $$;
revoke all on function public.countersign_official_agreement(uuid,text,boolean) from public,anon; grant execute on function public.countersign_official_agreement(uuid,text,boolean) to authenticated;