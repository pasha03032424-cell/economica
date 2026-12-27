-- Uji cepat migration 004. Jalankan di SQL Editor SETELAH migration.
-- Semua data uji dibatalkan (ROLLBACK), tidak ada yang tersimpan.
begin;
update review_private.settings set auto_approve = true, report_threshold = 1, global_per_hour = 100000;
select set_config('request.headers', '{"cf-connecting-ip":"203.0.113.77"}', true);

do $$
declare v_id uuid; r jsonb; v_before int; blocked boolean;
begin
  set local role anon;
  v_before := (public.review_stats(7, 'Asia/Jakarta') ->> 'total')::int;

  v_id := (public.submit_review(5, 'Uji otomatis', 'Isi ulasan untuk pengujian.', 'device-uji-0000000001') ->> 'id')::uuid;
  assert (public.review_stats(7, 'Asia/Jakarta') ->> 'total')::int = v_before + 1, 'statistik tidak bertambah';
  assert jsonb_array_length(public.review_stats(7, 'Asia/Jakarta') -> 'daily') = 7, 'grafik harian harus 7 titik';

  blocked := false;
  begin perform public.submit_review(4, 'Uji kedua', 'Isi ulasan kedua yang beda.', 'device-uji-0000000001');
  exception when others then blocked := true; end;
  assert blocked, 'jeda 60 detik tidak berlaku';

  blocked := false;
  begin perform public.submit_review(5, 'Uji otomatis', 'Isi ulasan untuk pengujian.', 'device-uji-0000000002');
  exception when others then blocked := true; end;
  assert blocked, 'ulasan duplikat tidak ditolak';

  r := public.list_reviews('uji otomatis', 5, 'terbaru', 1, 5, 'device-uji-0000000001');
  assert (r ->> 'total')::int >= 1, 'pencarian/filter gagal';

  assert (public.toggle_review_vote(v_id, 'device-uji-0000000001') ->> 'helpful_count')::int = 1, 'like gagal';
  assert (public.toggle_review_vote(v_id, 'device-uji-0000000001') ->> 'helpful_count')::int = 0, 'batal like gagal';

  blocked := false;
  begin insert into public.reviews (rating, title, body, status) values (5, 'Tembus', 'Insert langsung tanpa fungsi', 'approved');
  exception when insufficient_privilege then blocked := true; end;
  assert blocked, 'BAHAYA: anon bisa insert langsung';

  blocked := false;
  begin perform 1 from public.review_reports;
  exception when insufficient_privilege then blocked := true; end;
  assert blocked, 'BAHAYA: anon bisa membaca laporan';

  perform public.report_review(v_id, 'Spam (uji)');
  assert not exists (select 1 from public.reviews where id = v_id), 'ulasan yang dilaporkan tidak disembunyikan';
  reset role;
end $$;

select 'LULUS: semua uji Review Center berhasil' as hasil;
rollback;
