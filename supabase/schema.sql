-- Execute once in a dedicated Supabase project after approving privacy and retention.
begin;
create table if not exists public.guest_applications (
 id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
 name text not null check (char_length(name) between 2 and 200), email text not null check (char_length(email)<=254),
 city text not null, profile text, role text not null, stage text not null, interests text[] not null check (cardinality(interests)>0),
 consent boolean not null check(consent)
);
create table if not exists public.partnership_inquiries (
 id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
 name text not null check (char_length(name) between 2 and 200), email text not null check (char_length(email)<=254),
 organization text not null, website text, partnership_type text not null, budget text not null,
 goals text not null check(char_length(goals) between 3 and 2000), consent boolean not null check(consent)
);
alter table public.guest_applications enable row level security;
alter table public.partnership_inquiries enable row level security;
revoke all on public.guest_applications, public.partnership_inquiries from anon, authenticated;
grant insert on public.guest_applications, public.partnership_inquiries to service_role;
commit;
