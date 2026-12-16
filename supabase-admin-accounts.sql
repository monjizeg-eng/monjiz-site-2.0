-- Monjiz unified account management, audit trail, and admin-only notes.
-- Safe to apply after the legacy clients/freelancers/admins tables exist.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  avatar_url text,
  role text not null check (role in ('admin', 'client', 'freelancer')),
  status text not null default 'pending_review'
    check (status in ('pending_review', 'approved', 'suspended')),
  specialty_or_company text not null default '',
  phone text not null default '',
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);

create index if not exists profiles_role_status_idx on public.profiles (role, status);
create index if not exists profiles_created_at_idx on public.profiles (created_at desc);

-- Backfill the existing account tables without replacing rows already present.
insert into public.profiles (id, full_name, email, avatar_url, role, status, specialty_or_company, phone, created_at)
select f.auth_id, coalesce(f.name, ''), coalesce(f.email, ''), f.avatar_url,
       'freelancer', case when f.approved then 'approved' else 'pending_review' end,
       coalesce(f.niche, ''), coalesce(f.phone, ''), f.created_at
from public.freelancers f
where f.auth_id is not null
on conflict (id) do nothing;

insert into public.profiles (id, full_name, email, role, status, specialty_or_company, phone, created_at)
select c.auth_id, coalesce(c.name, ''), coalesce(c.email, ''), 'client', 'approved',
       coalesce(c.company, ''), coalesce(c.phone, ''), c.created_at
from public.clients c
where c.auth_id is not null
on conflict (id) do nothing;

-- Preserve administrators already explicitly listed in the legacy admin table.
insert into public.profiles (id, full_name, email, role, status)
select a.id, coalesce(u.raw_user_meta_data ->> 'full_name', u.raw_user_meta_data ->> 'name', ''),
       coalesce(u.email, ''), 'admin', 'approved'
from public.admins a join auth.users u on u.id = a.id
on conflict (id) do update set role = 'admin', status = 'approved', deleted_at = null;

create or replace function public.is_monjiz_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid())
      and p.role = 'admin'
      and p.status = 'approved'
      and p.deleted_at is null
  );
$$;
revoke all on function public.is_monjiz_admin() from public;
grant execute on function public.is_monjiz_admin() to authenticated;

-- Prevent self-service users from promoting themselves, changing moderation
-- state, or removing their soft-delete marker. Admins retain those controls.
create or replace function public.protect_profile_moderation_fields()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is not null and not public.is_monjiz_admin() then
    if new.role is distinct from old.role
       or new.status is distinct from old.status
       or new.deleted_at is distinct from old.deleted_at then
      raise exception 'Only an administrator can change account role or status';
    end if;
  end if;
  return new;
end;
$$;
drop trigger if exists profiles_protect_moderation_fields on public.profiles;
create trigger profiles_protect_moderation_fields
before update on public.profiles
for each row execute function public.protect_profile_moderation_fields();

create table if not exists public.admin_account_notes (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  notes text not null default '',
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_account_audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  target_profile_id uuid references auth.users(id) on delete set null,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists admin_account_audit_created_idx on public.admin_account_audit_log (created_at desc);

create or replace function public.audit_profile_admin_changes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  change_action text := 'profile_updated';
  change_details jsonb := '{}'::jsonb;
begin
  if old.role is distinct from new.role then
    change_action := 'role_changed';
    change_details := change_details || jsonb_build_object('from_role', old.role, 'to_role', new.role);
  end if;
  if old.status is distinct from new.status then
    change_action := case when new.status = 'approved' then 'account_approved'
                          when new.status = 'suspended' then 'account_suspended'
                          else 'status_changed' end;
    change_details := change_details || jsonb_build_object('from_status', old.status, 'to_status', new.status);
  end if;
  if old.deleted_at is distinct from new.deleted_at and new.deleted_at is not null then
    change_action := 'account_soft_deleted';
  end if;
  if old.full_name is distinct from new.full_name then change_details := change_details || jsonb_build_object('name_changed', true); end if;
  if old.email is distinct from new.email then change_details := change_details || jsonb_build_object('email_changed', true); end if;
  insert into public.admin_account_audit_log(actor_id, target_profile_id, action, details)
  values ((select auth.uid()), new.id, change_action, change_details);
  return new;
end;
$$;
drop trigger if exists profiles_audit_admin_changes on public.profiles;
create trigger profiles_audit_admin_changes
after update on public.profiles
for each row execute function public.audit_profile_admin_changes();

create or replace function public.audit_admin_note_changes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.admin_account_audit_log(actor_id, target_profile_id, action, details)
  values ((select auth.uid()), new.profile_id, 'admin_note_updated', '{}'::jsonb);
  return new;
end;
$$;
drop trigger if exists admin_notes_audit_changes on public.admin_account_notes;
create trigger admin_notes_audit_changes
after insert or update on public.admin_account_notes
for each row execute function public.audit_admin_note_changes();

-- Profiles are created for explicit client/freelancer signup metadata only.
-- A browser cannot self-assign the admin role through this trigger.
create or replace function public.create_monjiz_profile_for_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_role text := new.raw_user_meta_data ->> 'role';
begin
  if new_role is null or new_role not in ('client', 'freelancer') then
    return new;
  end if;
  insert into public.profiles (id, full_name, email, avatar_url, role, status, specialty_or_company, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''),
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'picture', new.raw_user_meta_data ->> 'avatar_url'),
    new_role,
    'pending_review',
    coalesce(new.raw_user_meta_data ->> 'specialty_or_company', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', '')
  ) on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created_monjiz_profile on auth.users;
create trigger on_auth_user_created_monjiz_profile
after insert on auth.users
for each row execute function public.create_monjiz_profile_for_new_auth_user();

alter table public.profiles enable row level security;
alter table public.admin_account_notes enable row level security;
alter table public.admin_account_audit_log enable row level security;

drop policy if exists "profiles_read_self_or_admin" on public.profiles;
create policy "profiles_read_self_or_admin" on public.profiles
for select to authenticated
using (id = (select auth.uid()) or (select public.is_monjiz_admin()));

drop policy if exists "profiles_insert_own_non_admin" on public.profiles;
create policy "profiles_insert_own_non_admin" on public.profiles
for insert to authenticated
with check (
  id = (select auth.uid())
  and role in ('client', 'freelancer')
  and status = 'pending_review'
  and deleted_at is null
);

drop policy if exists "profiles_update_self_or_admin" on public.profiles;
create policy "profiles_update_self_or_admin" on public.profiles
for update to authenticated
using (id = (select auth.uid()) or (select public.is_monjiz_admin()))
with check (id = (select auth.uid()) or (select public.is_monjiz_admin()));

drop policy if exists "admin_notes_only_admin" on public.admin_account_notes;
create policy "admin_notes_only_admin" on public.admin_account_notes
for all to authenticated
using ((select public.is_monjiz_admin()))
with check ((select public.is_monjiz_admin()));

drop policy if exists "admin_audit_only_admin" on public.admin_account_audit_log;
create policy "admin_audit_only_admin" on public.admin_account_audit_log
for select to authenticated
using ((select public.is_monjiz_admin()));

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.admin_account_notes to authenticated;
grant select on public.admin_account_audit_log to authenticated;
grant usage, select on sequence public.admin_account_audit_log_id_seq to authenticated;

-- Let the unified administrator role moderate legacy directory rows too.
drop policy if exists "profiles_admin_manage_freelancers" on public.freelancers;
create policy "profiles_admin_manage_freelancers" on public.freelancers
for all to authenticated
using ((select public.is_monjiz_admin()))
with check ((select public.is_monjiz_admin()));

drop policy if exists "profiles_admin_manage_clients" on public.clients;
create policy "profiles_admin_manage_clients" on public.clients
for all to authenticated
using ((select public.is_monjiz_admin()))
with check ((select public.is_monjiz_admin()));

-- Keep the public freelancer directory in sync with account moderation.
create or replace function public.sync_monjiz_freelancer_approval()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.freelancers f
  set approved = (new.role = 'freelancer' and new.status = 'approved' and new.deleted_at is null)
  where f.auth_id = new.id
    and f.approved is distinct from (new.role = 'freelancer' and new.status = 'approved' and new.deleted_at is null);
  return new;
end;
$$;
drop trigger if exists profiles_sync_freelancer_approval on public.profiles;
create trigger profiles_sync_freelancer_approval
after update of role, status, deleted_at on public.profiles
for each row execute function public.sync_monjiz_freelancer_approval();

update public.freelancers f
set approved = false
from public.profiles p
where p.id = f.auth_id
  and (p.role <> 'freelancer' or p.status <> 'approved' or p.deleted_at is not null)
  and f.approved is distinct from false;
