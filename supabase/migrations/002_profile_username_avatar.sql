-- =====================================================================
-- Migration 002: username + profile photo
-- Jalankan di Supabase Dashboard -> SQL Editor -> New query -> Run
-- (aman dijalankan ulang)
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. USERNAME di profiles
--    3-20 karakter: huruf kecil, angka, garis bawah. Harus unik.
-- ---------------------------------------------------------------------
alter table public.profiles add column if not exists username text;

alter table public.profiles drop constraint if exists profiles_username_format;
alter table public.profiles add constraint profiles_username_format
  check (username is null or username ~ '^[a-z0-9_]{3,20}$');

alter table public.profiles drop constraint if exists profiles_full_name_length;
alter table public.profiles add constraint profiles_full_name_length
  check (full_name is null or char_length(full_name) <= 50);

create unique index if not exists profiles_username_key on public.profiles (username);

-- User hanya boleh mengubah kolom-kolom ini (bukan id / created_at)
revoke update on public.profiles from authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, username, avatar_url, timezone) on public.profiles to authenticated;

-- ---------------------------------------------------------------------
-- 2. STORAGE BUCKET "avatars" untuk foto profil
--    Publik untuk dilihat, maks 2 MB, hanya JPG / PNG / WebP.
--    Setiap user hanya bisa upload ke folder miliknya: avatars/<user_id>/...
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "avatars_insert_own" on storage.objects;
create policy "avatars_insert_own"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
