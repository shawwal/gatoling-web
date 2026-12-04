-- =====================================================================
-- Migration 001: Profiles + Daily Check-in Streak
-- Jalankan di Supabase Dashboard -> SQL Editor -> New query -> Run
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. PROFILES (data tambahan user, 1:1 dengan auth.users)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text,
  avatar_url  text,
  timezone    text not null default 'Asia/Jakarta',  -- dipakai untuk menentukan "hari ini"
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Newer Supabase projects do not grant table access automatically
grant usage on schema public to authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, avatar_url, timezone) on public.profiles to authenticated;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Otomatis buat baris profile setiap ada user baru
-- (berlaku untuk register email/password MAUPUN login Google pertama kali)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------
-- 2. DAILY CHECK-INS (1 baris per user per hari)
-- ---------------------------------------------------------------------
create table if not exists public.daily_checkins (
  user_id       uuid not null references auth.users (id) on delete cascade,
  checkin_date  date not null,
  created_at    timestamptz not null default now(),
  primary key (user_id, checkin_date)   -- mencegah check-in dobel di hari yang sama
);

alter table public.daily_checkins enable row level security;
grant select on public.daily_checkins to authenticated;

-- User hanya boleh MEMBACA check-in miliknya sendiri.
-- Sengaja TIDAK ada policy INSERT: check-in hanya lewat fungsi check_in() di bawah,
-- supaya user tidak bisa memalsukan tanggal (misal insert tanggal kemarin).
drop policy if exists "checkins_select_own" on public.daily_checkins;
create policy "checkins_select_own"
  on public.daily_checkins for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------------
-- 3. RPC: check_in()
--    Dipanggil dari frontend saat user membuka dashboard.
--    - Mencatat check-in hari ini (idempotent, aman dipanggil berkali-kali)
--    - Mengembalikan current streak, longest streak, dan hari-hari check-in minggu ini
-- ---------------------------------------------------------------------
create or replace function public.check_in()
returns json
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid         uuid := auth.uid();
  v_tz          text;
  v_today       date;
  v_week_start  date;
  v_current     int := 0;
  v_longest     int := 0;
  v_total       int := 0;
  v_week        date[];
begin
  if v_uid is null then
    raise exception 'Not authenticated';
  end if;

  -- Tentukan "hari ini" berdasarkan timezone user (fallback Asia/Jakarta)
  select p.timezone into v_tz from public.profiles p where p.id = v_uid;
  if v_tz is null
     or not exists (select 1 from pg_catalog.pg_timezone_names where name = v_tz) then
    v_tz := 'Asia/Jakarta';
  end if;

  v_today      := (now() at time zone v_tz)::date;
  v_week_start := date_trunc('week', v_today)::date;  -- minggu dimulai hari Senin

  insert into public.daily_checkins (user_id, checkin_date)
  values (v_uid, v_today)
  on conflict do nothing;

  -- Hitung streak dengan teknik "gaps and islands":
  -- tanggal berurutan dikurangi nomor urutnya menghasilkan nilai grp yang sama.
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
         coalesce(sum(len), 0)::int
    into v_longest, v_current, v_total
  from runs;

  select coalesce(array_agg(c.checkin_date order by c.checkin_date), '{}')
    into v_week
  from public.daily_checkins c
  where c.user_id = v_uid
    and c.checkin_date between v_week_start and v_today;

  return json_build_object(
    'today',          v_today,
    'current_streak', v_current,
    'longest_streak', v_longest,
    'total_days',     v_total,
    'week_start',     v_week_start,
    'week_days',      v_week      -- contoh: ["2026-11-30","2026-12-01","2026-12-04"]
  );
end;
$$;

revoke all on function public.check_in() from public, anon;
grant execute on function public.check_in() to authenticated;
