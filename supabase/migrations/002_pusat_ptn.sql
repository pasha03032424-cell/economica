-- PASYA GANTENG: Pusat PTN, migration 002 (aman dijalankan ulang)
-- Prasyarat: supabase/schema.sql sudah dijalankan (butuh tabel profiles dan fungsi is_admin()).
-- Prinsip: TIDAK ada kolom/tabel "passing grade" resmi. Setiap data wajib punya sumber, tahun, dan tanggal ambil.

create or replace function public.set_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

-- 1. Data referensi (dibaca publik, ditulis admin) -------------------------------------------
create table if not exists public.ptn_institutions (
  id uuid primary key default gen_random_uuid(),
  name text not null, short_name text,
  category text not null check (category in ('universitas','institut','politeknik','akademik','vokasi')),
  city text, province text, logo_url text,
  website_url text, pmb_url text,
  source_url text not null,                 -- sumber data baris ini
  data_year int not null,                   -- tahun data
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles(id) on delete set null,
  unique (name)
);
create table if not exists public.ptn_programs (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.ptn_institutions(id) on delete cascade,
  name text not null, faculty text,
  jenjang text not null check (jenjang in ('D3','D4/Sarjana Terapan','S1')),
  cluster text check (cluster in ('saintek','soshum')),
  source_url text not null, data_year int not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles(id) on delete set null,
  unique (institution_id, name, jenjang)
);
-- Daya tampung dan peminat per prodi per jalur, sesuai format SNPMB
-- (contoh: daya tampung 2026 + peminat 2025 + jenis portofolio)
create table if not exists public.ptn_admissions (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.ptn_programs(id) on delete cascade,
  path text not null check (path in ('SNBP','SNBT','MANDIRI')),
  year int not null,                        -- tahun seleksi daya tampung
  capacity int check (capacity >= 0),       -- null = data belum tersedia
  applicants int check (applicants >= 0),   -- peminat tahun sebelumnya; null = belum tersedia
  applicants_year int,
  portfolio_type text,
  tuition_note text,                        -- biaya/UKT/IPI bila dipublikasikan PTN
  source_url text not null, retrieved_on date not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles(id) on delete set null,
  unique (program_id, path, year)
);
-- Informasi jalur (persyaratan, jadwal, biaya). institution_id null = informasi nasional (SNBP/SNBT)
create table if not exists public.ptn_path_info (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid references public.ptn_institutions(id) on delete cascade,
  path text not null check (path in ('SNBP','SNBT','MANDIRI')),
  year int not null,
  requirements text, schedule text, selection_process text, fee_note text,
  source_url text not null, retrieved_on date not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles(id) on delete set null
);
-- Data nilai hanya jika ADA sumber resmi/historis yang jelas. Estimasi sistem tidak disimpan di sini.
create table if not exists public.ptn_score_data (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.ptn_programs(id) on delete cascade,
  year int not null,
  data_type text not null check (data_type in ('resmi','historis')),
  metric text not null,                     -- mis. "rata-rata nilai peserta diterima"
  value numeric not null,
  source_url text not null, retrieved_on date not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles(id) on delete set null
);

-- 2. Data pengguna (hanya milik sendiri) ----------------------------------------------------
create table if not exists public.ptn_favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  institution_id uuid references public.ptn_institutions(id) on delete cascade,
  program_id uuid references public.ptn_programs(id) on delete cascade,
  created_at timestamptz not null default now(),
  check ((institution_id is null) <> (program_id is null))   -- tepat satu terisi
);
create unique index if not exists ptn_fav_inst_uq on public.ptn_favorites (user_id, institution_id) where institution_id is not null;
create unique index if not exists ptn_fav_prog_uq on public.ptn_favorites (user_id, program_id) where program_id is not null;
create table if not exists public.ptn_simulations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  program_id uuid not null references public.ptn_programs(id) on delete cascade,
  path text not null check (path in ('SNBP','SNBT','MANDIRI')),
  year int not null,
  utbk_score numeric check (utbk_score between 0 and 1000),
  target_score numeric check (target_score between 0 and 1000),
  result jsonb not null default '{}'::jsonb,  -- hasil analisis; berlabel ESTIMASI SISTEM
  created_at timestamptz not null default now()
);
create table if not exists public.ptn_search_history (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  query text not null check (char_length(query) between 1 and 100),
  created_at timestamptz not null default now()
);
create table if not exists public.ptn_user_goals (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  target_utbk numeric check (target_utbk between 0 and 1000),
  notes text check (char_length(notes) <= 2000),
  updated_at timestamptz not null default now()
);

create index if not exists ptn_prog_inst_idx on public.ptn_programs (institution_id);
create index if not exists ptn_prog_name_idx on public.ptn_programs (lower(name));
create index if not exists ptn_inst_name_idx on public.ptn_institutions (lower(name));
create index if not exists ptn_adm_prog_idx on public.ptn_admissions (program_id);

do $$ declare t text; begin
  foreach t in array array['ptn_institutions','ptn_programs','ptn_admissions','ptn_path_info','ptn_score_data','ptn_user_goals'] loop
    execute format('drop trigger if exists %I on public.%I', t || '_upd', t);
    execute format('create trigger %I before update on public.%I for each row execute function public.set_updated_at()', t || '_upd', t);
  end loop;
end $$;

-- 3. RLS ---------------------------------------------------------------------------------------
do $$ declare t text; begin
  foreach t in array array['ptn_institutions','ptn_programs','ptn_admissions','ptn_path_info','ptn_score_data','ptn_favorites','ptn_simulations','ptn_search_history','ptn_user_goals'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
  -- data referensi: semua orang boleh membaca; hanya admin menulis
  foreach t in array array['ptn_institutions','ptn_programs','ptn_admissions','ptn_path_info','ptn_score_data'] loop
    execute format('drop policy if exists %I on public.%I', t || '_read', t);
    execute format('create policy %I on public.%I for select to anon, authenticated using (true)', t || '_read', t);
    execute format('drop policy if exists %I on public.%I', t || '_admin_write', t);
    execute format('create policy %I on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t || '_admin_write', t);
  end loop;
  -- data pengguna: hanya pemilik
  foreach t in array array['ptn_favorites','ptn_simulations','ptn_search_history','ptn_user_goals'] loop
    execute format('drop policy if exists %I on public.%I', t || '_own', t);
    execute format('create policy %I on public.%I for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t || '_own', t);
  end loop;
end $$;
