-- HERORA TECH · pegar en el SQL Editor de Supabase
-- Clerk maneja el login. Supabase guarda perfiles, inscripciones y matching.

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  city text,
  role text not null check (role in ('talent', 'company')),
  payload jsonb
);

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  clerk_user_id text unique,
  role text not null default 'talent' check (role in ('talent', 'company')),
  full_name text,
  city text,
  area text,
  level text,
  skills text[] default '{}',
  github text,
  linkedin text,
  bio text,
  herora_score int default 0,
  availability text,
  created_at timestamptz not null default now()
);

create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  clerk_user_id text,
  name text not null,
  industry text,
  city text,
  looking_for text[] default '{}',
  blurb text
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  title text not null,
  city text,
  modality text,
  job_type text,
  area text,
  skills text[] default '{}',
  salary text,
  description text,
  published boolean default true
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete cascade,
  match_score int,
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;
alter table public.profiles enable row level security;
alter table public.companies enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;

-- Catálogo público de empleos. Altas/ediciones solo vía server (service role).
create policy "jobs are readable" on public.jobs for select using (published = true);
create policy "profiles are readable" on public.profiles for select using (true);
create policy "companies are readable" on public.companies for select using (true);

-- waitlist y applications: sin políticas de INSERT para anon.
-- El API de Next usa SUPABASE_SERVICE_ROLE_KEY y bypasea RLS.
