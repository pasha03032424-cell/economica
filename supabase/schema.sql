-- PASYA GANTENG: skema database + Row Level Security (RLS)
-- Jalankan sekali di Supabase > SQL Editor.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Pengguna',
  username text constraint profiles_username_format check (username is null or username ~ '^[a-z0-9_]{3,20}$'),
  avatar_url text,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);
create unique index profiles_username_unique on public.profiles (username) where username is not null;

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  category text not null, title text not null check (char_length(title) between 3 and 120),
  body text not null check (char_length(body) between 5 and 2000),
  created_at timestamptz not null default now()
);
create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);
create table public.likes (
  post_id uuid references public.posts(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  primary key (post_id, user_id)
);
create table public.activities (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null, label text not null, created_at timestamptz not null default now()
);
create table public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  quiz_id text not null, score int not null check (score >= 0), total int not null check (total > 0),
  created_at timestamptz not null default now()
);
create table public.learning_progress (
  user_id uuid references public.profiles(id) on delete cascade,
  material_id text, completed_at timestamptz not null default now(),
  primary key (user_id, material_id)
);
create table public.reports (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.posts(id) on delete cascade,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  reason text not null check (char_length(reason) between 3 and 300),
  status text not null default 'open' check (status in ('open','resolved')),
  created_at timestamptz not null default now()
);

-- Profil dibuat otomatis saat register
create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name, username)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data->>'display_name'), ''), 'Pengguna'),
    nullif(lower(trim(new.raw_user_meta_data->>'username')), '')
  );
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Dipakai halaman Register untuk memeriksa username sebelum akun dibuat (hanya mengembalikan true/false)
create function public.username_tersedia(nama text) returns boolean language sql security definer stable set search_path = '' as $$
  select not exists (select 1 from public.profiles where username = lower(trim(nama)));
$$;
revoke all on function public.username_tersedia(text) from public;
grant execute on function public.username_tersedia(text) to anon, authenticated;

-- Pengecekan admin dilakukan di database, bukan di frontend
create function public.is_admin() returns boolean language sql security definer stable set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;
create function public.set_user_role(target uuid, new_role text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Hanya admin'; end if;
  if new_role not in ('user','admin') then raise exception 'Role tidak valid'; end if;
  update public.profiles set role = new_role where id = target;
end $$;

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;
alter table public.activities enable row level security;
alter table public.quiz_results enable row level security;
alter table public.learning_progress enable row level security;
alter table public.reports enable row level security;

-- Pengguna hanya boleh mengubah nama dan foto, TIDAK bisa mengubah role sendiri
revoke update on public.profiles from authenticated, anon;
grant update (display_name, avatar_url) on public.profiles to authenticated;
create policy "profil terbaca pengguna login" on public.profiles for select to authenticated using (true);
create policy "ubah profil sendiri" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "baca postingan" on public.posts for select to authenticated using (true);
create policy "buat postingan sendiri" on public.posts for insert to authenticated with check (user_id = auth.uid());
create policy "hapus postingan sendiri atau admin" on public.posts for delete to authenticated using (user_id = auth.uid() or public.is_admin());

create policy "baca komentar" on public.comments for select to authenticated using (true);
create policy "buat komentar sendiri" on public.comments for insert to authenticated with check (user_id = auth.uid());
create policy "hapus komentar sendiri atau admin" on public.comments for delete to authenticated using (user_id = auth.uid() or public.is_admin());

create policy "baca like" on public.likes for select to authenticated using (true);
create policy "like sendiri" on public.likes for insert to authenticated with check (user_id = auth.uid());
create policy "batal like sendiri" on public.likes for delete to authenticated using (user_id = auth.uid());

create policy "aktivitas sendiri atau admin" on public.activities for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy "catat aktivitas sendiri" on public.activities for insert to authenticated with check (user_id = auth.uid());

create policy "hasil kuis sendiri atau admin" on public.quiz_results for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy "simpan hasil kuis sendiri" on public.quiz_results for insert to authenticated with check (user_id = auth.uid());

create policy "progres sendiri" on public.learning_progress for select to authenticated using (user_id = auth.uid());
create policy "catat progres sendiri" on public.learning_progress for insert to authenticated with check (user_id = auth.uid());
create policy "hapus progres sendiri" on public.learning_progress for delete to authenticated using (user_id = auth.uid());

create policy "lapor sebagai diri sendiri" on public.reports for insert to authenticated with check (reporter_id = auth.uid());
create policy "admin membaca laporan" on public.reports for select to authenticated using (public.is_admin());
create policy "admin memperbarui laporan" on public.reports for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- Menjadikan akun admin pertama (jalankan manual di SQL Editor, ganti emailnya):
-- update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'emailanda@contoh.com');
