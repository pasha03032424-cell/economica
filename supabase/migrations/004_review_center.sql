-- PASYA GANTENG: Anonymous Review Center (migration 004)
-- Jalankan di Supabase > SQL Editor. Berdiri sendiri (tidak butuh schema.sql), tidak mengubah tabel lama,
-- dan aman dijalankan ulang.
--
-- Model keamanan:
--   * Pengunjung (anon) hanya boleh MEMBACA ulasan berstatus 'approved'.
--   * Semua penulisan lewat fungsi di bawah (validasi + pembatasan di server).
--   * IP dan ID perangkat hanya disimpan sebagai hash bergaram, tidak pernah dikirim ke browser.

begin;

create schema if not exists review_private;   -- tidak diekspos ke API
revoke all on schema review_private from public, anon, authenticated;

-- Pengaturan moderasi & batas (ubah lewat Table Editor, pilih schema review_private)
create table if not exists review_private.settings (
  id boolean primary key default true check (id),
  ip_salt text not null default gen_random_uuid()::text,
  auto_approve boolean not null default true,        -- false = ulasan baru menunggu persetujuan
  report_threshold int not null default 5 check (report_threshold >= 1),
  device_per_day int not null default 3 check (device_per_day >= 1),
  ip_per_day int not null default 20 check (ip_per_day >= 1),   -- longgar karena WiFi kampus berbagi IP
  global_per_hour int not null default 100 check (global_per_hour >= 1)
);
insert into review_private.settings (id) values (true) on conflict do nothing;

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  rating smallint not null check (rating between 1 and 5),
  title text not null check (char_length(title) between 3 and 80),
  body text not null check (char_length(body) between 10 and 1000),
  status text not null default 'pending' check (status in ('approved','pending','rejected')),
  helpful_count int not null default 0 check (helpful_count >= 0),
  created_at timestamptz not null default now()
);
create index if not exists reviews_status_created_idx on public.reviews (status, created_at desc);

-- Catatan pengiriman (untuk batas spam). Tetap ada walau ulasannya dihapus.
create table if not exists review_private.submissions (
  id bigint generated always as identity primary key,
  review_id uuid references public.reviews(id) on delete set null,
  ip_hash text not null,
  device_hash text not null,
  content_hash text not null,
  created_at timestamptz not null default now()
);
create index if not exists submissions_created_idx on review_private.submissions (created_at);

create table if not exists public.review_votes (
  review_id uuid not null references public.reviews(id) on delete cascade,
  device_hash text not null,
  ip_hash text not null,
  created_at timestamptz not null default now(),
  primary key (review_id, device_hash)
);
create index if not exists review_votes_ip_idx on public.review_votes (ip_hash, created_at);

create table if not exists public.review_reports (
  id uuid primary key default gen_random_uuid(),
  review_id uuid not null references public.reviews(id) on delete cascade,
  reason text not null check (char_length(reason) between 3 and 300),
  ip_hash text not null,
  status text not null default 'open' check (status in ('open','resolved')),
  created_at timestamptz not null default now(),
  unique (review_id, ip_hash)
);

-- RLS dan hak akses ------------------------------------------------------------
alter table public.reviews enable row level security;
alter table public.review_votes enable row level security;
alter table public.review_reports enable row level security;

revoke all on public.reviews, public.review_votes, public.review_reports from anon, authenticated;
grant select on public.reviews to anon, authenticated;
grant all on public.reviews, public.review_votes, public.review_reports to service_role;

drop policy if exists reviews_public_read on public.reviews;
create policy reviews_public_read on public.reviews for select to anon, authenticated using (status = 'approved');
-- review_votes dan review_reports sengaja tanpa policy: tidak bisa diakses langsung.

-- Fungsi bantu -----------------------------------------------------------------
create or replace function review_private.client_ip() returns text
language sql stable set search_path = '' as $$
  select coalesce(
    nullif(trim(h ->> 'cf-connecting-ip'), ''),
    nullif(trim(split_part(h ->> 'x-forwarded-for', ',', 1)), ''),
    'unknown')
  from (select nullif(current_setting('request.headers', true), '')::json as h) s;
$$;

create or replace function review_private.hash(v text) returns text
language sql stable set search_path = '' as $$
  select encode(sha256(convert_to((select ip_salt from review_private.settings) || ':' || v, 'UTF8')), 'hex');
$$;

-- Kirim ulasan -----------------------------------------------------------------
create or replace function public.submit_review(p_rating int, p_title text, p_body text, p_device text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  cfg review_private.settings;
  v_title text := regexp_replace(regexp_replace(coalesce(p_title, ''), '\s+', ' ', 'g'), '^ | $', '', 'g');
  v_body text := regexp_replace(coalesce(p_body, ''), '^\s+|\s+$', '', 'g');
  v_ip text; v_dev text; v_content text; v_status text; v_id uuid;
begin
  if p_rating is null or p_rating not between 1 and 5 then raise exception 'Pilih rating 1 sampai 5 bintang.'; end if;
  if char_length(v_title) not between 3 and 80 then raise exception 'Judul harus 3 sampai 80 karakter.'; end if;
  if char_length(v_body) not between 10 and 1000 then raise exception 'Isi ulasan harus 10 sampai 1000 karakter.'; end if;
  if p_device is null or char_length(p_device) not between 16 and 64 then raise exception 'Permintaan tidak valid. Muat ulang halaman.'; end if;

  -- antrekan pengiriman agar batas tidak bisa dilewati dengan request serentak
  perform pg_advisory_xact_lock(hashtext('pg_submit_review'));
  select * into cfg from review_private.settings;
  v_ip := review_private.hash(review_private.client_ip());
  v_dev := review_private.hash(p_device);
  v_content := review_private.hash(lower(v_title || chr(10) || v_body));

  if exists (select 1 from review_private.submissions where device_hash = v_dev and created_at > now() - interval '60 seconds') then
    raise exception 'Tunggu 1 menit sebelum mengirim ulasan lagi.'; end if;
  if (select count(*) from review_private.submissions where device_hash = v_dev and created_at > now() - interval '24 hours') >= cfg.device_per_day then
    raise exception 'Batas ulasan harian untuk perangkat ini sudah tercapai. Coba lagi besok.'; end if;
  if (select count(*) from review_private.submissions where ip_hash = v_ip and created_at > now() - interval '24 hours') >= cfg.ip_per_day then
    raise exception 'Terlalu banyak ulasan dari jaringan ini. Coba lagi besok.'; end if;
  if (select count(*) from review_private.submissions where created_at > now() - interval '1 hour') >= cfg.global_per_hour then
    raise exception 'Review Center sedang sangat ramai. Coba lagi nanti.'; end if;
  if exists (select 1 from review_private.submissions where content_hash = v_content and created_at > now() - interval '30 days') then
    raise exception 'Ulasan yang sama persis sudah pernah dikirim.'; end if;

  v_status := case when cfg.auto_approve then 'approved' else 'pending' end;
  insert into public.reviews (rating, title, body, status) values (p_rating, v_title, v_body, v_status) returning id into v_id;
  insert into review_private.submissions (review_id, ip_hash, device_hash, content_hash) values (v_id, v_ip, v_dev, v_content);
  return jsonb_build_object('id', v_id, 'status', v_status);
end $$;

-- Daftar ulasan (cari, filter, urutkan, halaman) -------------------------------
create or replace function public.list_reviews(
  p_search text default '', p_rating int default null, p_sort text default 'terbaru',
  p_page int default 1, p_page_size int default 5, p_device text default '')
returns jsonb language sql stable security definer set search_path = '' as $$
  with f as (
    select r.id, r.rating, r.title, r.body, r.helpful_count, r.created_at
    from public.reviews r
    where r.status = 'approved'
      and (p_rating is null or r.rating = p_rating)
      and (coalesce(trim(p_search), '') = '' or position(lower(trim(p_search)) in lower(r.title || ' ' || r.body)) > 0)
  ), pg as (
    select f.*, exists (select 1 from public.review_votes v
      where v.review_id = f.id and v.device_hash = review_private.hash(coalesce(p_device, ''))) as voted
    from f
    order by case when p_sort = 'terlama' then f.created_at end asc, f.created_at desc, f.id
    limit least(greatest(p_page_size, 1), 20)
    offset (least(greatest(p_page, 1), 100000) - 1) * least(greatest(p_page_size, 1), 20)
  )
  select jsonb_build_object(
    'total', (select count(*) from f),
    'items', coalesce((select jsonb_agg(to_jsonb(pg)
        order by case when p_sort = 'terlama' then pg.created_at end asc, pg.created_at desc, pg.id) from pg), '[]'::jsonb));
$$;

-- Suka / batal suka ("Membantu") ------------------------------------------------
create or replace function public.toggle_review_vote(p_review uuid, p_device text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_ip text; v_dev text; v_voted boolean; v_count int;
begin
  if p_device is null or char_length(p_device) not between 16 and 64 then raise exception 'Permintaan tidak valid. Muat ulang halaman.'; end if;
  perform 1 from public.reviews where id = p_review and status = 'approved' for update;
  if not found then raise exception 'Ulasan tidak ditemukan.'; end if;
  v_ip := review_private.hash(review_private.client_ip());
  v_dev := review_private.hash(p_device);

  delete from public.review_votes where review_id = p_review and device_hash = v_dev;
  if found then
    v_voted := false;
  else
    perform pg_advisory_xact_lock(hashtext(v_ip));
    if (select count(*) from public.review_votes where review_id = p_review and ip_hash = v_ip) >= 5
       or (select count(*) from public.review_votes where ip_hash = v_ip and created_at > now() - interval '1 hour') >= 60 then
      raise exception 'Batas suka dari jaringan ini sudah tercapai.'; end if;
    insert into public.review_votes (review_id, device_hash, ip_hash) values (p_review, v_dev, v_ip);
    v_voted := true;
  end if;

  select count(*) into v_count from public.review_votes where review_id = p_review;
  update public.reviews set helpful_count = v_count where id = p_review;
  return jsonb_build_object('voted', v_voted, 'helpful_count', v_count);
end $$;

-- Laporkan ulasan ----------------------------------------------------------------
create or replace function public.report_review(p_review uuid, p_reason text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_ip text; v_reason text := trim(coalesce(p_reason, '')); v_limit int;
begin
  if char_length(v_reason) not between 3 and 300 then raise exception 'Alasan harus 3 sampai 300 karakter.'; end if;
  perform 1 from public.reviews where id = p_review and status = 'approved' for update;
  if not found then raise exception 'Ulasan tidak ditemukan.'; end if;
  v_ip := review_private.hash(review_private.client_ip());
  perform pg_advisory_xact_lock(hashtext(v_ip));
  if (select count(*) from public.review_reports where ip_hash = v_ip and created_at > now() - interval '24 hours') >= 10 then
    raise exception 'Batas laporan harian sudah tercapai.'; end if;

  insert into public.review_reports (review_id, reason, ip_hash) values (p_review, v_reason, v_ip)
  on conflict (review_id, ip_hash) do nothing;

  -- cukup banyak laporan dari jaringan berbeda: sembunyikan sampai ditinjau
  select report_threshold into v_limit from review_private.settings;
  if (select count(*) from public.review_reports where review_id = p_review and status = 'open') >= v_limit then
    update public.reviews set status = 'pending' where id = p_review;
  end if;
  return jsonb_build_object('ok', true);
end $$;

-- Statistik (dihitung langsung dari ulasan yang disetujui) -----------------------
create or replace function public.review_stats(p_days int default 30, p_tz text default 'Asia/Jakarta')
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  v_days int := case when p_days in (7, 30, 90, 365) then p_days else 30 end;
  v_tz text := coalesce(p_tz, 'Asia/Jakarta');
  v_today date; v_from date; v_from_ts timestamptz; v_prev_ts timestamptz; v_res jsonb;
begin
  begin perform now() at time zone v_tz;
  exception when others then v_tz := 'Asia/Jakarta'; end;
  v_today := (now() at time zone v_tz)::date;
  v_from := v_today - (v_days - 1);
  v_from_ts := v_from::timestamp at time zone v_tz;
  v_prev_ts := (v_from - v_days)::timestamp at time zone v_tz;

  with cur as (
    select rating, (created_at at time zone v_tz)::date as d
    from public.reviews where status = 'approved' and created_at >= v_from_ts
  )
  select jsonb_build_object(
    'days', v_days,
    'total', count(*),
    'average', round(avg(rating), 2),
    'positive_pct', round(100.0 * count(*) filter (where rating >= 4) / nullif(count(*), 0), 1),
    'distribution', jsonb_build_object(
      '1', count(*) filter (where rating = 1), '2', count(*) filter (where rating = 2),
      '3', count(*) filter (where rating = 3), '4', count(*) filter (where rating = 4),
      '5', count(*) filter (where rating = 5)),
    'previous_total', (select count(*) from public.reviews
        where status = 'approved' and created_at >= v_prev_ts and created_at < v_from_ts),
    'all_total', (select count(*) from public.reviews where status = 'approved'),
    'daily', (select jsonb_agg(jsonb_build_object('date', to_char(g.d, 'YYYY-MM-DD'), 'count', coalesce(c.n, 0)) order by g.d)
        from (select v_from + i as d from generate_series(0, v_days - 1) i) g
        left join (select d, count(*) as n from cur group by d) c on c.d = g.d)
  ) into v_res from cur;
  return v_res;
end $$;

revoke all on function public.submit_review(int, text, text, text) from public;
revoke all on function public.list_reviews(text, int, text, int, int, text) from public;
revoke all on function public.toggle_review_vote(uuid, text) from public;
revoke all on function public.report_review(uuid, text) from public;
revoke all on function public.review_stats(int, text) from public;
grant execute on function public.submit_review(int, text, text, text) to anon, authenticated;
grant execute on function public.list_reviews(text, int, text, int, int, text) to anon, authenticated;
grant execute on function public.toggle_review_vote(uuid, text) to anon, authenticated;
grant execute on function public.report_review(uuid, text) to anon, authenticated;
grant execute on function public.review_stats(int, text) to anon, authenticated;

-- Moderasi: keputusan moderator menutup laporan terbuka --------------------------
create or replace function review_private.resolve_reports() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.review_reports set status = 'resolved' where review_id = new.id and status = 'open';
  return new;
end $$;
drop trigger if exists reviews_resolve_reports on public.reviews;
create trigger reviews_resolve_reports after update of status on public.reviews
  for each row when (new.status in ('approved','rejected')) execute function review_private.resolve_reports();

create or replace view review_private.antrian_moderasi as
  select r.id, r.status, r.rating, r.title, r.body, r.created_at,
         count(p.id) filter (where p.status = 'open') as laporan_terbuka,
         string_agg(p.reason, ' | ') filter (where p.status = 'open') as alasan
  from public.reviews r left join public.review_reports p on p.review_id = r.id
  group by r.id
  having r.status = 'pending' or count(p.id) filter (where p.status = 'open') > 0;

-- Sisa fitur Register: fungsi cek username tidak lagi boleh dipanggil publik.
-- Fungsi dan tabel lama TIDAK dihapus.
do $$ begin
  if to_regprocedure('public.username_tersedia(text)') is not null then
    revoke execute on function public.username_tersedia(text) from public, anon, authenticated;
  end if;
end $$;

commit;
notify pgrst, 'reload schema';
