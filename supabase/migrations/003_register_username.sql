-- PASYA GANTENG: dukungan register (username unik, profil otomatis, cek username).
-- Aman dijalankan ulang. Jalankan di Supabase > SQL Editor pada database yang sudah memakai schema.sql.

alter table public.profiles add column if not exists username text;
alter table public.profiles drop constraint if exists profiles_username_format;
alter table public.profiles add constraint profiles_username_format
  check (username is null or username ~ '^[a-z0-9_]{3,20}$');
create unique index if not exists profiles_username_unique on public.profiles (username) where username is not null;

-- Profil dibuat otomatis oleh database saat akun baru terdaftar di auth.users
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name, username)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data->>'display_name'), ''), 'Pengguna'),
    nullif(lower(trim(new.raw_user_meta_data->>'username')), '')
  );
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Akun lama yang belum punya profil
insert into public.profiles (id, display_name)
select u.id, coalesce(nullif(trim(u.raw_user_meta_data->>'display_name'), ''), 'Pengguna')
from auth.users u where not exists (select 1 from public.profiles p where p.id = u.id);

-- Dipakai halaman Register untuk memeriksa username sebelum akun dibuat (hanya mengembalikan true/false)
create or replace function public.username_tersedia(nama text) returns boolean language sql security definer stable set search_path = '' as $$
  select not exists (select 1 from public.profiles where username = lower(trim(nama)));
$$;
revoke all on function public.username_tersedia(text) from public;
grant execute on function public.username_tersedia(text) to anon, authenticated;
