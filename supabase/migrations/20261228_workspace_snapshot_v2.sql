-- Apply this migration to an existing ASCEND Supabase project.

-- ASCEND 3.1: versioned, account-private workspace snapshots.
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
