-- =====================================================================
-- Migration 003: friend streaks + monthly rewards
-- Jalankan di Supabase Dashboard -> SQL Editor -> New query -> Run
-- (aman dijalankan ulang)
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. FRIENDSHIPS
--    Tidak ada policy: tabel ini hanya diakses lewat fungsi di bawah.
-- ---------------------------------------------------------------------
create table if not exists public.friendships (
  requester   uuid not null references auth.users (id) on delete cascade,
  addressee   uuid not null references auth.users (id) on delete cascade,
  status      text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at  timestamptz not null default now(),
  primary key (requester, addressee),
  check (requester <> addressee)
);

-- Satu pasangan hanya boleh punya satu baris, ke arah mana pun
create unique index if not exists friendships_pair_key
  on public.friendships (least(requester, addressee), greatest(requester, addressee));

alter table public.friendships enable row level security;
revoke all on public.friendships from anon, authenticated;

-- ---------------------------------------------------------------------
-- 2. HELPERS (internal)
-- ---------------------------------------------------------------------

-- "Hari ini" menurut timezone user (fallback Asia/Jakarta)
create or replace function public._today_for(p_user uuid)
returns date
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_tz text;
begin
  select p.timezone into v_tz from public.profiles p where p.id = p_user;
  if v_tz is null
     or not exists (select 1 from pg_catalog.pg_timezone_names where name = v_tz) then
    v_tz := 'Asia/Jakarta';
  end if;
  return (now() at time zone v_tz)::date;
end;
$$;

-- Panjang deretan hari berturut-turut yang berakhir hari ini atau kemarin
-- (kalau kemarin masih check-in, apinya belum padam)
create or replace function public._run_ending(p_dates date[], p_today date)
returns int
language sql
immutable
set search_path = ''
as $$
  with d as (select distinct x as day from unnest(p_dates) as x),
  g as (select day, day - (row_number() over (order by day))::int as grp from d),
  r as (select max(day) as end_day, count(*)::int as len from g group by grp)
  select coalesce(max(len) filter (where end_day >= p_today - 1), 0) from r;
$$;

revoke all on function public._today_for(uuid) from public, anon, authenticated;
revoke all on function public._run_ending(date[], date) from public, anon, authenticated;

-- ---------------------------------------------------------------------
-- 3. check_in() versi baru: + monthly_rewards
--    monthly_rewards = jumlah blok 30 hari penuh di semua streak
-- ---------------------------------------------------------------------
create or replace function public.check_in()
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid         uuid := auth.uid();
  v_today       date;
  v_week_start  date;
  v_current     int := 0;
  v_longest     int := 0;
  v_total       int := 0;
  v_rewards     int := 0;
  v_week        date[];
begin
  if v_uid is null then
    raise exception 'Not authenticated';
  end if;

  v_today      := public._today_for(v_uid);
  v_week_start := date_trunc('week', v_today)::date;  -- Senin

  insert into public.daily_checkins (user_id, checkin_date)
  values (v_uid, v_today)
  on conflict do nothing;

  with d as (
    select checkin_date,
           checkin_date - (row_number() over (order by checkin_date))::int as grp
    from public.daily_checkins
    where user_id = v_uid
  ),
  runs as (
    select max(checkin_date) as end_date, count(*)::int as len
    from d
    group by grp
  )
  select coalesce(max(len), 0),
         coalesce(max(len) filter (where end_date = v_today), 0),
         coalesce(sum(len), 0)::int,
         coalesce(sum(len / 30), 0)::int
    into v_longest, v_current, v_total, v_rewards
  from runs;

  select coalesce(array_agg(c.checkin_date order by c.checkin_date), '{}')
    into v_week
  from public.daily_checkins c
  where c.user_id = v_uid
    and c.checkin_date between v_week_start and v_today;

  return json_build_object(
    'today',           v_today,
    'current_streak',  v_current,
    'longest_streak',  v_longest,
    'total_days',      v_total,
    'monthly_rewards', v_rewards,
    'week_start',      v_week_start,
    'week_days',       v_week
  );
end;
$$;

revoke all on function public.check_in() from public, anon;
grant execute on function public.check_in() to authenticated;

-- ---------------------------------------------------------------------
-- 4. FRIEND FUNCTIONS
-- ---------------------------------------------------------------------

-- Kirim permintaan pertemanan lewat username.
-- Hasil: 'sent' | 'accepted' | 'not_found' | 'self' | 'already_friends' | 'already_sent'
create or replace function public.send_friend_request(p_username text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid     uuid := auth.uid();
  v_target  uuid;
  v_row     public.friendships%rowtype;
begin
  if v_uid is null then
    raise exception 'Not authenticated';
  end if;

  select p.id into v_target
  from public.profiles p
  where p.username = lower(btrim(ltrim(btrim(coalesce(p_username, '')), '@')));

  if v_target is null then return 'not_found'; end if;
  if v_target = v_uid then return 'self'; end if;

  select * into v_row
  from public.friendships f
  where (f.requester = v_uid and f.addressee = v_target)
     or (f.requester = v_target and f.addressee = v_uid);

  if found then
    if v_row.status = 'accepted' then return 'already_friends'; end if;
    if v_row.requester = v_uid then return 'already_sent'; end if;
    -- Dia sudah lebih dulu mengirim permintaan: langsung jadi teman
    update public.friendships set status = 'accepted'
    where requester = v_target and addressee = v_uid;
    return 'accepted';
  end if;

  insert into public.friendships (requester, addressee) values (v_uid, v_target);
  return 'sent';
end;
$$;

-- Terima / tolak permintaan yang masuk
create or replace function public.respond_friend_request(p_requester uuid, p_accept boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'Not authenticated';
  end if;

  if p_accept then
    update public.friendships set status = 'accepted'
    where requester = p_requester and addressee = v_uid and status = 'pending';
  else
    delete from public.friendships
    where requester = p_requester and addressee = v_uid and status = 'pending';
  end if;
end;
$$;

-- Hapus teman, atau batalkan permintaan yang sudah dikirim
create or replace function public.remove_friend(p_friend uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'Not authenticated';
  end if;

  delete from public.friendships
  where (requester = v_uid and addressee = p_friend)
     or (requester = p_friend and addressee = v_uid);
end;
$$;

-- Daftar teman + streak masing-masing + streak bersama, dan permintaan yang tertunda
create or replace function public.list_friends()
returns json
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid    uuid := auth.uid();
  v_today  date;
  v_result json;
begin
  if v_uid is null then
    raise exception 'Not authenticated';
  end if;

  v_today := public._today_for(v_uid);

  select json_build_object(
    'friends', coalesce((
      select json_agg(f order by f.shared_streak desc, f.streak desc, f.name)
      from (
        select
          p.id,
          coalesce(nullif(p.full_name, ''), p.username, 'Learner') as name,
          p.username,
          p.avatar_url,
          public._run_ending(
            array(select c.checkin_date from public.daily_checkins c where c.user_id = p.id),
            v_today
          ) as streak,
          public._run_ending(
            array(
              select a.checkin_date
              from public.daily_checkins a
              join public.daily_checkins b on b.checkin_date = a.checkin_date and b.user_id = p.id
              where a.user_id = v_uid
            ),
            v_today
          ) as shared_streak,
          exists (
            select 1 from public.daily_checkins c
            where c.user_id = p.id and c.checkin_date = v_today
          ) as checked_in_today
        from public.friendships fr
        join public.profiles p
          on p.id = case when fr.requester = v_uid then fr.addressee else fr.requester end
        where fr.status = 'accepted'
          and v_uid in (fr.requester, fr.addressee)
      ) as f
    ), '[]'::json),

    'incoming', coalesce((
      select json_agg(json_build_object(
        'id', p.id,
        'name', coalesce(nullif(p.full_name, ''), p.username, 'Learner'),
        'username', p.username,
        'avatar_url', p.avatar_url
      ) order by fr.created_at desc)
      from public.friendships fr
      join public.profiles p on p.id = fr.requester
      where fr.addressee = v_uid and fr.status = 'pending'
    ), '[]'::json),

    'outgoing', coalesce((
      select json_agg(json_build_object(
        'id', p.id,
        'name', coalesce(nullif(p.full_name, ''), p.username, 'Learner'),
        'username', p.username,
        'avatar_url', p.avatar_url
      ) order by fr.created_at desc)
      from public.friendships fr
      join public.profiles p on p.id = fr.addressee
      where fr.requester = v_uid and fr.status = 'pending'
    ), '[]'::json)
  ) into v_result;

  return v_result;
end;
$$;

revoke all on function public.send_friend_request(text) from public, anon;
revoke all on function public.respond_friend_request(uuid, boolean) from public, anon;
revoke all on function public.remove_friend(uuid) from public, anon;
revoke all on function public.list_friends() from public, anon;
grant execute on function public.send_friend_request(text) to authenticated;
grant execute on function public.respond_friend_request(uuid, boolean) to authenticated;
grant execute on function public.remove_friend(uuid) to authenticated;
grant execute on function public.list_friends() to authenticated;
