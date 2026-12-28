-- ASCEND relational foundation. Run in the Supabase SQL editor after creating a project.
-- RLS is enabled on every user-owned table. Never expose the service-role key in the browser.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  area text not null check (area in ('Academics','Technical Roadmap','Projects & Research','Daily Execution','Discipline & Routine','Reflection & Growth')),
  status text not null default 'todo' check (status in ('todo','doing','done')),
  priority text not null default 'medium' check (priority in ('low','medium','high')),
  due_date date,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz
);
create index if not exists tasks_user_due_idx on public.tasks(user_id, due_date);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  semester text not null,
  progress integer not null default 0 check (progress between 0 and 100),
  color text not null default '#8b9cff',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.units (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  title text not null,
  position integer not null default 0,
  progress integer not null default 0 check (progress between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.topics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  unit_id uuid not null references public.units(id) on delete cascade,
  title text not null,
  mastery text not null default 'not_started' check (mastery in ('not_started','learning','revising','mastered')),
  last_studied_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text not null default '',
  status text not null default 'active' check (status in ('active','paused','completed')),
  next_milestone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.milestones (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  due_date date,
  status text not null default 'todo' check (status in ('todo','doing','done')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  category text not null default 'General',
  status text not null default 'not_started' check (status in ('not_started','learning','practicing','complete')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  target text not null default 'Daily',
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.habit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  habit_id uuid not null references public.habits(id) on delete cascade,
  log_date date not null,
  done boolean not null default false,
  note text,
  unique(habit_id, log_date)
);
create table if not exists public.daily_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_date date not null,
  intention text,
  energy text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, plan_date)
);
create table if not exists public.reflections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reflection_date date not null default current_date,
  mood text,
  body text not null,
  private boolean not null default true,
  created_at timestamptz not null default now()
);

do $$
declare t text;
begin
  foreach t in array array['profiles','tasks','subjects','units','topics','projects','milestones','skills','habits','habit_logs','daily_plans','reflections']
  loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

create policy "Users manage own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "Users manage own tasks" on public.tasks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own subjects" on public.subjects for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own units" on public.units for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own topics" on public.topics for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own projects" on public.projects for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own milestones" on public.milestones for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own skills" on public.skills for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own habits" on public.habits for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own habit logs" on public.habit_logs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own daily plans" on public.daily_plans for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own reflections" on public.reflections for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name) values (new.id, coalesce(new.raw_user_meta_data->>'name',''));
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

-- ASCEND 2.1 planning, roadmap and milestone extensions.
alter table public.tasks add column if not exists planned_date date;
alter table public.tasks add column if not exists duration_minutes integer;
alter table public.tasks add column if not exists actual_minutes integer;
alter table public.tasks add column if not exists link_type text;
alter table public.tasks add column if not exists link_id text;
alter table public.projects add column if not exists github_url text;
alter table public.projects add column if not exists deadline date;

create table if not exists public.weekly_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  week_start date not null,
  title text not null,
  area text not null,
  status text not null default 'active' check (status in ('active','completed')),
  created_at timestamptz not null default now()
);
create table if not exists public.roadmap_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  skill_id uuid not null references public.skills(id) on delete cascade,
  parent_id uuid references public.roadmap_items(id) on delete cascade,
  title text not null,
  kind text not null default 'concept',
  status text not null default 'todo' check (status in ('todo','doing','done')),
  estimated_minutes integer,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.daily_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_date date not null,
  intention text not null default '',
  energy text not null default 'Normal',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, plan_date)
);

alter table public.weekly_goals enable row level security;
alter table public.roadmap_items enable row level security;
alter table public.daily_notes enable row level security;
drop policy if exists "Users manage own weekly goals" on public.weekly_goals;
create policy "Users manage own weekly goals" on public.weekly_goals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users manage own roadmap items" on public.roadmap_items;
create policy "Users manage own roadmap items" on public.roadmap_items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users manage own daily notes" on public.daily_notes;
create policy "Users manage own daily notes" on public.daily_notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ASCEND 3.0: versioned, account-private workspace snapshots.
-- A single JSONB snapshot keeps related local records consistent across devices.
create table if not exists public.workspace_snapshots (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  revision bigint not null default 1 check (revision > 0),
  updated_at timestamptz not null default now()
);
alter table public.workspace_snapshots enable row level security;
drop policy if exists "Users read own workspace snapshot" on public.workspace_snapshots;
create policy "Users read own workspace snapshot" on public.workspace_snapshots
  for select to authenticated using (auth.uid() = user_id);

-- Writes are deliberately routed through this compare-and-swap function.
-- A stale device cannot silently overwrite a newer cloud revision.
create or replace function public.save_workspace_snapshot(p_data jsonb, p_expected_revision bigint)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_revision bigint;
begin
  if v_user_id is null then
    raise exception 'AUTH_REQUIRED';
  end if;
  if jsonb_typeof(p_data) <> 'object'
     or p_data->>'app' <> 'ASCEND'
     or coalesce((p_data->>'schemaVersion')::integer, -1) <> 2
     or jsonb_typeof(p_data->'tables') <> 'object' then
    raise exception 'INVALID_WORKSPACE_SNAPSHOT';
  end if;

  if p_expected_revision = 0 then
    insert into public.workspace_snapshots(user_id, data, revision, updated_at)
    values (v_user_id, p_data, 1, now())
    on conflict (user_id) do nothing
    returning revision into v_revision;
  else
    update public.workspace_snapshots
       set data = p_data, revision = revision + 1, updated_at = now()
     where user_id = v_user_id and revision = p_expected_revision
     returning revision into v_revision;
  end if;

  if v_revision is null then
    raise exception 'REVISION_CONFLICT';
  end if;
  return jsonb_build_object('revision', v_revision, 'updated_at', now());
end;
$$;
revoke all on function public.save_workspace_snapshot(jsonb, bigint) from public;
grant execute on function public.save_workspace_snapshot(jsonb, bigint) to authenticated;
