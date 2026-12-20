create type public.app_role as enum ('admin','user');
create table public.profiles (id uuid primary key references auth.users(id) on delete cascade, full_name text not null default '', created_at timestamptz not null default now());
grant select,insert,update on public.profiles to authenticated; grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy profiles_read on public.profiles for select to authenticated using (id=(select auth.uid()));
create policy profiles_edit on public.profiles for update to authenticated using (id=(select auth.uid())) with check(id=(select auth.uid()));
create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, role public.app_role not null, unique(user_id,role));
grant select on public.user_roles to authenticated; grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy roles_read on public.user_roles for select to authenticated using(user_id=(select auth.uid()));
create function public.has_role(_user_id uuid,_role public.app_role) returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.user_roles where user_id=_user_id and role=_role) $$;
revoke execute on function public.has_role(uuid,public.app_role) from public,anon; grant execute on function public.has_role(uuid,public.app_role) to authenticated,service_role;
create function public.create_profile() returns trigger language plpgsql security definer set search_path=public as $$ begin insert into public.profiles(id) values(new.id); return new; end $$;
create trigger cimsr_profile_created after insert on auth.users for each row execute function public.create_profile();
create table public.interview_slots (id uuid primary key default gen_random_uuid(), starts_at timestamptz not null unique, meeting_url text not null default '', created_at timestamptz not null default now());
grant select on public.interview_slots to anon; grant select,insert,update,delete on public.interview_slots to authenticated; grant all on public.interview_slots to service_role;
alter table public.interview_slots enable row level security;
create policy slots_public on public.interview_slots for select to anon using(true);
create policy slots_read on public.interview_slots for select to authenticated using(true);
create policy slots_insert on public.interview_slots for insert to authenticated with check((select public.has_role((select auth.uid()),'admin')));
create policy slots_edit on public.interview_slots for update to authenticated using((select public.has_role((select auth.uid()),'admin'))) with check((select public.has_role((select auth.uid()),'admin')));
create policy slots_delete on public.interview_slots for delete to authenticated using((select public.has_role((select auth.uid()),'admin')));
create table public.applications (id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id), full_name text not null, email text not null, phone text not null, credentials text not null, home_address text not null, mailing_address text not null, track text not null, category text not null, citizenship boolean not null, pathway text not null, qualification jsonb not null, mission_statement text not null, growth_capabilities text[] not null default '{}', lab_scope text[] not null default '{}', network_reach text not null default '', cv_path text not null default '', interview_slot_id uuid unique references public.interview_slots(id), status text not null default 'submitted', signed_at timestamptz, signature text, verification_hash text, created_at timestamptz not null default now());
create index applications_user_created on public.applications(user_id,created_at desc); create index applications_category on public.applications(category); create index applications_status on public.applications(status);
grant select,insert,update on public.applications to authenticated; grant all on public.applications to service_role;
alter table public.applications enable row level security;
create policy applications_read on public.applications for select to authenticated using(user_id=(select auth.uid()) or (select public.has_role((select auth.uid()),'admin')));
create policy applications_create on public.applications for insert to authenticated with check(user_id=(select auth.uid()) and citizenship=true and status='submitted' and signed_at is null and signature is null and verification_hash is null);
create policy applications_edit on public.applications for update to authenticated using(user_id=(select auth.uid()) or (select public.has_role((select auth.uid()),'admin'))) with check(user_id=(select auth.uid()) or (select public.has_role((select auth.uid()),'admin')));
create function public.validate_application() returns trigger language plpgsql set search_path=public as $$ begin
if not new.citizenship then raise exception 'Canadian citizenship/national attestation is required'; end if;
if new.pathway='A' then
 if coalesce(new.qualification->>'regulatory_body','')='' or coalesce(new.qualification->>'province','')='' or coalesce(new.qualification->>'license_number','')='' or coalesce(new.qualification->>'good_standing','false')<>'true' then raise exception 'Complete active Canadian licensure and good standing'; end if;
elsif new.pathway='B' then
 if coalesce(new.qualification->>'degree','') not in ('MD','MD-PhD','PhD') or coalesce(new.qualification->>'university','')='' or coalesce(new.qualification->>'year','')='' or coalesce(new.qualification->>'laboratory','')='' or coalesce(new.qualification->>'research_focus','')='' then raise exception 'Complete Canadian recognized degree and laboratory collaboration details'; end if;
else raise exception 'Choose qualification pathway A or B'; end if;
if new.signed_at is not null or new.signature is not null or new.verification_hash is not null or new.status='active' then raise exception 'Approved legal agreement required before execution'; end if;
if TG_OP='UPDATE' and not public.has_role(auth.uid(),'admin') then
 if new.status is distinct from old.status or new.user_id is distinct from old.user_id then raise exception 'Only administrators can change approval status'; end if;
end if;
return new; end $$;
create trigger application_validation before insert or update on public.applications for each row execute function public.validate_application();