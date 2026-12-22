-- EvolveFit Security & Sync Hardening Migration (Must-Fix #1, #2, #3 + anti-spam)
-- 1. Strict server-side sanitization of tiers, privacy, history, and app_state
-- 2. Revoke direct anon/authenticated SELECT on evolvefit_cheers + remove from Realtime
-- 3. Add private owner app_state storage + get_evolvefit_owner_state RPC + delete_evolvefit_cheer RPC

-- Add private app_state storage for full iPhone <-> iPad profile migration (never returned to supporters)
alter table public.evolvefit_profiles
    add column if not exists app_state jsonb not null default '{}'::jsonb,
    add column if not exists state_updated_at timestamptz not null default now();

-- Default sharing to OFF for brand-new profiles until the owner explicitly shares
alter table public.evolvefit_profiles
    alter column share_enabled set default false;

-- Must-Fix #2: Completely block direct table reads on evolvefit_cheers (no public enumeration)
drop policy if exists "cheers_select_shared" on public.evolvefit_cheers;
revoke all on public.evolvefit_cheers from anon, authenticated;

-- Remove evolvefit_cheers from Realtime publication if present
do $$
begin
    if exists (
        select 1 from pg_publication_tables
        where pubname = 'supabase_realtime'
          and schemaname = 'public'
          and tablename = 'evolvefit_cheers'
    ) then
        alter publication supabase_realtime drop table public.evolvefit_cheers;
    end if;
end $$;

-- Must-Fix #1: Sanitization helpers (prevent XSS payloads / oversized JSON in profile columns)
create or replace function public._ef_sanitize_tiers(p_tiers jsonb)
returns jsonb
language plpgsql
immutable
set search_path = public
as $$
declare
    v_push int := 0;
    v_pull int := 0;
    v_squat int := 0;
    v_core int := 0;
begin
    if p_tiers is null or jsonb_typeof(p_tiers) <> 'object' then
        return '{"push":0,"pull":0,"squat":0,"core":0}'::jsonb;
    end if;
    if jsonb_typeof(p_tiers->'push') = 'number' then
        v_push := greatest(0, least(floor((p_tiers->>'push')::numeric)::int, 3));
    end if;
    if jsonb_typeof(p_tiers->'pull') = 'number' then
        v_pull := greatest(0, least(floor((p_tiers->>'pull')::numeric)::int, 3));
    end if;
    if jsonb_typeof(p_tiers->'squat') = 'number' then
        v_squat := greatest(0, least(floor((p_tiers->>'squat')::numeric)::int, 3));
    end if;
    if jsonb_typeof(p_tiers->'core') = 'number' then
        v_core := greatest(0, least(floor((p_tiers->>'core')::numeric)::int, 3));
    end if;
    return jsonb_build_object('push', v_push, 'pull', v_pull, 'squat', v_squat, 'core', v_core);
end;
$$;

create or replace function public._ef_sanitize_privacy(p_privacy jsonb)
returns jsonb
language plpgsql
immutable
set search_path = public
as $$
begin
    if p_privacy is null or jsonb_typeof(p_privacy) <> 'object' then
        return '{"streak":true,"tiers":true,"focus":true,"history":true}'::jsonb;
    end if;
    return jsonb_build_object(
        'streak', case when jsonb_typeof(p_privacy->'streak') = 'boolean' then (p_privacy->'streak')::boolean else true end,
        'tiers', case when jsonb_typeof(p_privacy->'tiers') = 'boolean' then (p_privacy->'tiers')::boolean else true end,
        'focus', case when jsonb_typeof(p_privacy->'focus') = 'boolean' then (p_privacy->'focus')::boolean else true end,
        'history', case when jsonb_typeof(p_privacy->'history') = 'boolean' then (p_privacy->'history')::boolean else true end
    );
end;
$$;

create or replace function public._ef_sanitize_history(p_history jsonb)
returns jsonb
language plpgsql
immutable
set search_path = public
as $$
declare
    v_out jsonb := '[]'::jsonb;
    v_elem jsonb;
    v_count int := 0;
begin
    if p_history is null or jsonb_typeof(p_history) <> 'array' then
        return '[]'::jsonb;
    end if;
    for v_elem in select value from jsonb_array_elements(p_history)
    loop
        exit when v_count >= 10;
        if jsonb_typeof(v_elem) = 'object' then
            v_out := v_out || jsonb_build_array(jsonb_build_object(
                'createdAt', left(coalesce(v_elem->>'createdAt', ''), 40),
                'localDate', left(coalesce(v_elem->>'localDate', ''), 20),
                'date', left(coalesce(v_elem->>'date', ''), 40),
                'summary', left(coalesce(v_elem->>'summary', 'Adaptive Session'), 140),
                'effort', left(coalesce(v_elem->>'effort', ''), 40),
                'bodyFeel', left(coalesce(v_elem->>'bodyFeel', ''), 40),
                'adjustment', left(coalesce(v_elem->>'adjustment', ''), 180)
            ));
            v_count := v_count + 1;
        end if;
    end loop;
    return v_out;
end;
$$;

-- Sanitize any existing rows defensively
update public.evolvefit_profiles
set tiers = public._ef_sanitize_tiers(tiers),
    privacy = public._ef_sanitize_privacy(privacy),
    recent_history = public._ef_sanitize_history(recent_history);

-- Replace upsert_evolvefit_profile with strict validation + optional private app_state sync
drop function if exists public.upsert_evolvefit_profile(text, text, text, text, integer, integer, jsonb, jsonb, boolean, jsonb);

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
    p_privacy jsonb,
    p_app_state jsonb default null
)
returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
    v_hash text;
    v_existing text;
    v_tiers jsonb;
    v_privacy jsonb;
    v_history jsonb;
    v_state jsonb;
begin
    if p_id is null or char_length(trim(p_id)) < 12 or char_length(trim(p_id)) > 64 then
        raise exception 'Invalid profile id';
    end if;
    if p_edit_token is null or char_length(p_edit_token) < 16 then
        raise exception 'Invalid edit token';
    end if;

    v_tiers := public._ef_sanitize_tiers(p_tiers);
    v_privacy := public._ef_sanitize_privacy(p_privacy);
    v_history := public._ef_sanitize_history(p_recent_history);

    if p_app_state is not null then
        if jsonb_typeof(p_app_state) <> 'object' then
            raise exception 'Invalid app state format';
        end if;
        if octet_length(p_app_state::text) > 32768 then
            raise exception 'App state exceeds maximum allowed size';
        end if;
        if position('data:image/' in p_app_state::text) > 0 then
            raise exception 'Private photos must remain local to device';
        end if;
        v_state := p_app_state;
    end if;

    v_hash := public._ef_hash(p_edit_token);
    select edit_token_hash into v_existing from public.evolvefit_profiles where id = trim(p_id);

    if v_existing is null then
        insert into public.evolvefit_profiles (
            id, edit_token_hash, display_name, focus, streak, total_sessions,
            tiers, recent_history, share_enabled, privacy, app_state, state_updated_at, updated_at
        ) values (
            trim(p_id),
            v_hash,
            left(coalesce(nullif(trim(p_display_name), ''), 'Athlete'), 60),
            left(coalesce(nullif(trim(p_focus), ''), 'Beginner Foundations'), 80),
            greatest(0, least(coalesce(p_streak, 0), 100000)),
            greatest(0, least(coalesce(p_total_sessions, 0), 100000)),
            v_tiers,
            v_history,
            coalesce(p_share_enabled, false),
            v_privacy,
            coalesce(v_state, '{}'::jsonb),
            now(),
            now()
        );
        return true;
    end if;

    if v_existing <> v_hash then
        raise exception 'Profile key mismatch';
    end if;

    update public.evolvefit_profiles
    set display_name = left(coalesce(nullif(trim(p_display_name), ''), 'Athlete'), 60),
        focus = left(coalesce(nullif(trim(p_focus), ''), 'Beginner Foundations'), 80),
        streak = greatest(0, least(coalesce(p_streak, 0), 100000)),
        total_sessions = greatest(0, least(coalesce(p_total_sessions, 0), 100000)),
        tiers = v_tiers,
        recent_history = v_history,
        share_enabled = coalesce(p_share_enabled, share_enabled),
        privacy = v_privacy,
        app_state = coalesce(v_state, app_state),
        state_updated_at = case when v_state is not null then now() else state_updated_at end,
        updated_at = now()
    where id = trim(p_id);

    return true;
end;
$$;

-- Sanitize tiers inside log_evolvefit_workout as well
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
        public._ef_sanitize_tiers(p_exercises)
    )
    returning id into v_id;

    return v_id;
end;
$$;

-- Must-Fix #3: Fetch full private owner state before uploading on device restore/sync
create or replace function public.get_evolvefit_owner_state(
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
    v_p public.evolvefit_profiles%rowtype;
begin
    if p_profile_id is null or p_edit_token is null or char_length(p_edit_token) < 16 then
        return jsonb_build_object('valid', false);
    end if;

    select * into v_p
    from public.evolvefit_profiles
    where id = trim(p_profile_id)
      and edit_token_hash = public._ef_hash(p_edit_token);

    if not found then
        return jsonb_build_object('valid', false);
    end if;

    return jsonb_build_object(
        'valid', true,
        'id', v_p.id,
        'display_name', v_p.display_name,
        'focus', v_p.focus,
        'streak', v_p.streak,
        'total_sessions', v_p.total_sessions,
        'tiers', public._ef_sanitize_tiers(v_p.tiers),
        'recent_history', public._ef_sanitize_history(v_p.recent_history),
        'share_enabled', v_p.share_enabled,
        'privacy', public._ef_sanitize_privacy(v_p.privacy),
        'app_state', coalesce(v_p.app_state, '{}'::jsonb),
        'state_updated_at', v_p.state_updated_at,
        'updated_at', v_p.updated_at
    );
end;
$$;

-- Hardened get_evolvefit_shared_profile (always returns sanitized tiers/history/privacy; never app_state)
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

    v_priv := public._ef_sanitize_privacy(v_p.privacy);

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
        'tiers', case when coalesce((v_priv->>'tiers')::boolean, true) then public._ef_sanitize_tiers(v_p.tiers) else null end,
        'recent_history', case when coalesce((v_priv->>'history')::boolean, true) then public._ef_sanitize_history(v_p.recent_history) else '[]'::jsonb end,
        'updated_at', v_p.updated_at,
        'cheers', v_cheers
    );
end;
$$;

-- Improved anti-spam cheer rate limit (per-sender AND per-profile)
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
    v_recent_profile integer;
    v_recent_sender integer;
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

    select count(*) into v_recent_sender
    from public.evolvefit_cheers
    where profile_id = p_share_id
      and lower(sender_name) = lower(v_sender)
      and created_at > now() - interval '10 minutes';

    if v_recent_sender >= 6 then
        raise exception 'Please wait a few minutes before sending more cheers';
    end if;

    select count(*) into v_recent_profile
    from public.evolvefit_cheers
    where profile_id = p_share_id and created_at > now() - interval '10 minutes';

    if v_recent_profile >= 25 then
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

-- Owner RPC to delete unwanted cheers
create or replace function public.delete_evolvefit_cheer(
    p_profile_id text,
    p_edit_token text,
    p_cheer_id uuid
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

    delete from public.evolvefit_cheers
    where id = p_cheer_id and profile_id = p_profile_id;

    return found;
end;
$$;

revoke all on function public._ef_sanitize_tiers(jsonb) from public, anon, authenticated;
revoke all on function public._ef_sanitize_privacy(jsonb) from public, anon, authenticated;
revoke all on function public._ef_sanitize_history(jsonb) from public, anon, authenticated;
grant execute on function public.upsert_evolvefit_profile(text, text, text, text, integer, integer, jsonb, jsonb, boolean, jsonb, jsonb) to anon, authenticated;
grant execute on function public.get_evolvefit_owner_state(text, text) to anon, authenticated;
grant execute on function public.delete_evolvefit_cheer(text, text, uuid) to anon, authenticated;
