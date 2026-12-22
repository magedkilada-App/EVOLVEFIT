-- EvolveFit standalone Supabase schema (tables, strict RLS, token-verified RPCs, Realtime cheers)
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.evolvefit_profiles (
    id text primary key check (char_length(id) between 12 and 64),
    edit_token_hash text not null,
    display_name text not null default 'Athlete' check (char_length(display_name) <= 60),
    focus text not null default 'Balanced Strength' check (char_length(focus) <= 80),
    streak integer not null default 0 check (streak >= 0 and streak <= 100000),
    total_sessions integer not null default 0 check (total_sessions >= 0 and total_sessions <= 100000),
    tiers jsonb not null default '{"push":0,"pull":0,"squat":0,"core":0}'::jsonb,
    recent_history jsonb not null default '[]'::jsonb,
    share_enabled boolean not null default true,
    privacy jsonb not null default '{"streak":true,"tiers":true,"focus":true,"history":true}'::jsonb,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists public.evolvefit_workouts (
    id uuid primary key default gen_random_uuid(),
    profile_id text not null references public.evolvefit_profiles(id) on delete cascade,
    summary text not null check (char_length(summary) <= 240),
    effort text not null default '' check (char_length(effort) <= 40),
    body_feel text not null default '' check (char_length(body_feel) <= 40),
    adjustment text not null default '' check (char_length(adjustment) <= 240),
    exercises jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now()
);

create table if not exists public.evolvefit_cheers (
    id uuid primary key default gen_random_uuid(),
    profile_id text not null references public.evolvefit_profiles(id) on delete cascade,
    sender_name text not null check (char_length(sender_name) between 1 and 50),
    message text not null check (char_length(message) between 1 and 500),
    thanked boolean not null default false,
    created_at timestamptz not null default now()
);

create index if not exists idx_evolvefit_workouts_profile on public.evolvefit_workouts(profile_id, created_at desc);
create index if not exists idx_evolvefit_cheers_profile on public.evolvefit_cheers(profile_id, created_at desc);

-- Helper: hash device edit token with SHA-256
create or replace function public._ef_hash(p_token text)
returns text
language sql
immutable
set search_path = public, extensions
as $$
    select encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex');
$$;

-- Helper: check if a profile has sharing enabled (for Realtime RLS on cheers)
create or replace function public._ef_is_shared(p_profile_id text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
    select exists (
        select 1 from public.evolvefit_profiles p
        where p.id = p_profile_id and p.share_enabled = true
    );
$$;

-- Lock down all 3 tables with Row-Level Security
alter table public.evolvefit_profiles enable row level security;
alter table public.evolvefit_workouts enable row level security;
alter table public.evolvefit_cheers enable row level security;

revoke all on public.evolvefit_profiles from anon, authenticated;
revoke all on public.evolvefit_workouts from anon, authenticated;
revoke all on public.evolvefit_cheers from anon, authenticated;

-- Allow SELECT on evolvefit_cheers only when the parent profile has sharing enabled
-- (enables Supabase Realtime live push for profile_id=eq.<id> without exposing private profiles)
grant select on public.evolvefit_cheers to anon, authenticated;
drop policy if exists "cheers_select_shared" on public.evolvefit_cheers;
create policy "cheers_select_shared"
    on public.evolvefit_cheers
    for select
    to anon, authenticated
    using (public._ef_is_shared(profile_id));

-- RPC 1: Create or update own profile (verified by private device edit_token)
create or replace function public.upsert_evolvefit_profile(
    p_id text,
    p_edit_token text,
    p_display_name text,
    p_focus text,
    p_streak integer,
    p_total_sessions integer,
    p_tiers jsonb,
    p_recent_history jsonb,
    p_share_enabled boolean,
    p_privacy jsonb
)
returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
    v_hash text;
    v_existing text;
begin
    if p_id is null or char_length(trim(p_id)) < 12 or char_length(trim(p_id)) > 64 then
        raise exception 'Invalid profile id';
    end if;
    if p_edit_token is null or char_length(p_edit_token) < 16 then
        raise exception 'Invalid edit token';
    end if;

    v_hash := public._ef_hash(p_edit_token);
    select edit_token_hash into v_existing from public.evolvefit_profiles where id = p_id;

    if v_existing is null then
        insert into public.evolvefit_profiles (
            id, edit_token_hash, display_name, focus, streak, total_sessions,
            tiers, recent_history, share_enabled, privacy, updated_at
        ) values (
            trim(p_id),
            v_hash,
            left(coalesce(nullif(trim(p_display_name), ''), 'Athlete'), 60),
            left(coalesce(nullif(trim(p_focus), ''), 'Balanced Strength'), 80),
            greatest(0, least(coalesce(p_streak, 0), 100000)),
            greatest(0, least(coalesce(p_total_sessions, 0), 100000)),
            coalesce(p_tiers, '{"push":0,"pull":0,"squat":0,"core":0}'::jsonb),
            coalesce(p_recent_history, '[]'::jsonb),
            coalesce(p_share_enabled, true),
            coalesce(p_privacy, '{"streak":true,"tiers":true,"focus":true,"history":true}'::jsonb),
            now()
        );
        return true;
    end if;

    if v_existing <> v_hash then
        raise exception 'Profile key mismatch';
    end if;

    update public.evolvefit_profiles
    set display_name = left(coalesce(nullif(trim(p_display_name), ''), 'Athlete'), 60),
        focus = left(coalesce(nullif(trim(p_focus), ''), 'Balanced Strength'), 80),
        streak = greatest(0, least(coalesce(p_streak, 0), 100000)),
        total_sessions = greatest(0, least(coalesce(p_total_sessions, 0), 100000)),
        tiers = coalesce(p_tiers, tiers),
        recent_history = coalesce(p_recent_history, recent_history),
        share_enabled = coalesce(p_share_enabled, share_enabled),
        privacy = coalesce(p_privacy, privacy),
        updated_at = now()
    where id = p_id;

    return true;
end;
$$;

-- RPC 2: Log a workout (verified by private device edit_token)
create or replace function public.log_evolvefit_workout(
    p_profile_id text,
    p_edit_token text,
    p_summary text,
    p_effort text,
    p_body_feel text,
    p_adjustment text,
    p_exercises jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
    v_id uuid;
begin
    if not exists (
        select 1 from public.evolvefit_profiles
        where id = p_profile_id and edit_token_hash = public._ef_hash(p_edit_token)
    ) then
        raise exception 'Unauthorized profile';
    end if;

    insert into public.evolvefit_workouts (profile_id, summary, effort, body_feel, adjustment, exercises)
    values (
        p_profile_id,
        left(coalesce(trim(p_summary), 'Workout'), 240),
        left(coalesce(trim(p_effort), ''), 40),
        left(coalesce(trim(p_body_feel), ''), 40),
        left(coalesce(trim(p_adjustment), ''), 240),
        coalesce(p_exercises, '{}'::jsonb)
    )
    returning id into v_id;

    return v_id;
end;
$$;

-- RPC 3: Fetch a shared profile for the Supporter View (respects share_enabled + privacy toggles)
create or replace function public.get_evolvefit_shared_profile(p_share_id text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
    v_p public.evolvefit_profiles%rowtype;
    v_priv jsonb;
    v_cheers jsonb;
begin
    select * into v_p from public.evolvefit_profiles where id = p_share_id;
    if not found then
        return jsonb_build_object('available', false, 'reason', 'not_found');
    end if;
    if not v_p.share_enabled then
        return jsonb_build_object('available', false, 'reason', 'paused', 'display_name', v_p.display_name);
    end if;

    v_priv := coalesce(v_p.privacy, '{"streak":true,"tiers":true,"focus":true,"history":true}'::jsonb);

    select coalesce(jsonb_agg(jsonb_build_object(
        'id', c.id,
        'sender_name', c.sender_name,
        'message', c.message,
        'thanked', c.thanked,
        'created_at', c.created_at
    ) order by c.created_at desc), '[]'::jsonb)
    into v_cheers
    from (
        select * from public.evolvefit_cheers
        where profile_id = p_share_id
        order by created_at desc
        limit 30
    ) c;

    return jsonb_build_object(
        'available', true,
        'id', v_p.id,
        'display_name', v_p.display_name,
        'privacy', v_priv,
        'focus', case when coalesce((v_priv->>'focus')::boolean, true) then v_p.focus else null end,
        'streak', case when coalesce((v_priv->>'streak')::boolean, true) then v_p.streak else null end,
        'total_sessions', case when coalesce((v_priv->>'streak')::boolean, true) then v_p.total_sessions else null end,
        'tiers', case when coalesce((v_priv->>'tiers')::boolean, true) then v_p.tiers else null end,
        'recent_history', case when coalesce((v_priv->>'history')::boolean, true) then v_p.recent_history else '[]'::jsonb end,
        'updated_at', v_p.updated_at,
        'cheers', v_cheers
    );
end;
$$;

-- RPC 4: Send a live cheer to any shared profile (with length & anti-spam rate guard)
create or replace function public.send_evolvefit_cheer(
    p_share_id text,
    p_sender_name text,
    p_message text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
    v_sender text;
    v_msg text;
    v_recent integer;
    v_row public.evolvefit_cheers%rowtype;
begin
    if not public._ef_is_shared(p_share_id) then
        raise exception 'Sharing is paused or profile not found';
    end if;

    v_sender := left(coalesce(nullif(trim(p_sender_name), ''), 'A Friend'), 50);
    v_msg := left(trim(coalesce(p_message, '')), 500);
    if char_length(v_msg) = 0 then
        raise exception 'Message cannot be empty';
    end if;

    select count(*) into v_recent
    from public.evolvefit_cheers
    where profile_id = p_share_id and created_at > now() - interval '10 minutes';

    if v_recent >= 25 then
        raise exception 'Too many cheers sent recently; please wait a few minutes';
    end if;

    insert into public.evolvefit_cheers (profile_id, sender_name, message)
    values (p_share_id, v_sender, v_msg)
    returning * into v_row;

    return jsonb_build_object(
        'id', v_row.id,
        'sender_name', v_row.sender_name,
        'message', v_row.message,
        'thanked', v_row.thanked,
        'created_at', v_row.created_at
    );
end;
$$;

-- RPC 5: Fetch owner's own cheers (works even when sharing is paused)
create or replace function public.get_evolvefit_owner_cheers(
    p_profile_id text,
    p_edit_token text
)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, extensions
as $$
declare
    v_cheers jsonb;
begin
    if not exists (
        select 1 from public.evolvefit_profiles
        where id = p_profile_id and edit_token_hash = public._ef_hash(p_edit_token)
    ) then
        return '[]'::jsonb;
    end if;

    select coalesce(jsonb_agg(jsonb_build_object(
        'id', c.id,
        'sender_name', c.sender_name,
        'message', c.message,
        'thanked', c.thanked,
        'created_at', c.created_at
    ) order by c.created_at desc), '[]'::jsonb)
    into v_cheers
    from (
        select * from public.evolvefit_cheers
        where profile_id = p_profile_id
        order by created_at desc
        limit 50
    ) c;

    return v_cheers;
end;
$$;

-- RPC 6: Mark a cheer as thanked (verified by private device edit_token)
create or replace function public.toggle_evolvefit_thank(
    p_profile_id text,
    p_edit_token text,
    p_cheer_id uuid,
    p_thanked boolean
)
returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
    if not exists (
        select 1 from public.evolvefit_profiles
        where id = p_profile_id and edit_token_hash = public._ef_hash(p_edit_token)
    ) then
        raise exception 'Unauthorized profile';
    end if;

    update public.evolvefit_cheers
    set thanked = coalesce(p_thanked, false)
    where id = p_cheer_id and profile_id = p_profile_id;

    return found;
end;
$$;

revoke all on function public._ef_hash(text) from public, anon, authenticated;
grant execute on function public.upsert_evolvefit_profile(text, text, text, text, integer, integer, jsonb, jsonb, boolean, jsonb) to anon, authenticated;
grant execute on function public.log_evolvefit_workout(text, text, text, text, text, text, jsonb) to anon, authenticated;
grant execute on function public.get_evolvefit_shared_profile(text) to anon, authenticated;
grant execute on function public.send_evolvefit_cheer(text, text, text) to anon, authenticated;
grant execute on function public.get_evolvefit_owner_cheers(text, text) to anon, authenticated;
grant execute on function public.toggle_evolvefit_thank(text, text, uuid, boolean) to anon, authenticated;

-- Enable Supabase Realtime for live cheers & thanked reactions
alter table public.evolvefit_cheers replica identity full;
do $$
begin
    if not exists (
        select 1 from pg_publication_tables
        where pubname = 'supabase_realtime'
          and schemaname = 'public'
          and tablename = 'evolvefit_cheers'
    ) then
        alter publication supabase_realtime add table public.evolvefit_cheers;
    end if;
end $$;
