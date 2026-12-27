# ECONOMICA
Beyond Information. Into Innovation.

## Menjalankan di VS Code
1. Pasang Node.js 18+ (cek: `node -v`).
2. Ekstrak zip, buka folder di VS Code, buka terminal (Ctrl + `).
3. `npm install` lalu `npm run dev`, buka http://localhost:5173
4. Untuk Review Center: salin `.env.example` menjadi `.env` dan isi kredensial Supabase (lihat di bawah).

## Progres
- [x] Tahap 1 – Fondasi & desain: sidebar buka/tutup, topbar, pencarian global dengan autocomplete, dark/light mode, transisi halaman, Home, About, Contact, 404, rute untuk 15 halaman
- [x] Tahap 2 – Dashboard (Recharts) & penghitung kunjungan lokal (`src/services/analytics.js`; tools memanggil `trackTool()`)
- [x] Tahap 3 – Productivity Tools
- [x] Tahap 4 – Document Tools
- [x] Tahap 5 – Education & Quiz
- [x] Tahap 6 – Public Information & AI Assistant
- [x] Tahap 7 (forum lokal: postingan, like, komentar, filter, pencarian; tautan "Diskusikan di Forum" dari tools, kuis, info, dan AI) – Community
- [ ] Tahap 8 – Login, database, Admin
- [ ] Tahap 9 – Pengujian

Halaman yang belum dibangun menampilkan label "dibangun pada Tahap N", bukan tombol palsu.

## Struktur
- `src/utils/navigation.js` – daftar halaman, tahap, kata kunci pencarian (ubah `CURRENT_STAGE` tiap tahap)
- `src/components/` – Sidebar, Topbar, GlobalSearch, Logo, StagePage, Footer
- `src/layouts/MainLayout.jsx`, `src/pages/`, `src/hooks/`

## Review Center (ulasan anonim)

Halaman `/review`. Butuh Supabase; tanpa konfigurasi, halaman menampilkan petunjuk dan fitur lain tetap jalan.

1. Buat project di https://supabase.com (atau pakai yang sudah ada).
2. SQL Editor: jalankan `supabase/migrations/004_review_center.sql` (berdiri sendiri).
3. Opsional: jalankan `supabase/tests/004_review_center_smoke.sql`; hasilnya harus `LULUS` (data uji otomatis dibatalkan).
4. Salin `.env.example` menjadi `.env`, isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (anon/publishable key). Jangan pakai service_role/secret key.
5. `npm run dev`.

Disarankan: matikan "Allow new users to sign up" di pengaturan Authentication karena website tidak memakai akun.

### Moderasi (lewat Supabase Dashboard)
- Antrean (dilaporkan atau menunggu): `select * from review_private.antrian_moderasi;`
- Setujui: `update public.reviews set status = 'approved' where id = '...';`
- Tolak/sembunyikan: `update public.reviews set status = 'rejected' where id = '...';`
- Moderasi sebelum tayang: `update review_private.settings set auto_approve = false;`
- Batas lain (laporan untuk menyembunyikan, batas harian) ada di `review_private.settings`.

Batas spam memakai hash IP dan ID acak di browser. Ini menghambat spam biasa, bukan jaminan mutlak terhadap bot yang berganti IP.

## Deploy ke Netlify
1. Hubungkan repository di Netlify (build `npm run build`, publish `dist`, sudah diatur di `netlify.toml`).
2. Site configuration > Environment variables: isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
3. Deploy ulang setiap kali variabel diubah (nilai dibaca saat build).

`public/_redirects` membuat alamat seperti `/review` bisa dibuka langsung.

## Pusat PTN (rencana)
Migration database: `supabase/migrations/002_pusat_ptn.sql` (jalankan setelah `schema.sql`). Data PTN berasal dari sumber resmi (SNPMB dan situs PTN), diisi admin lewat impor/CSV, dan selalu memuat sumber, tahun, serta tanggal ambil.

## Akses terbuka (tanpa login)

Website ini open access: semua halaman dan tools bisa dipakai tanpa akun. Favorit, riwayat pemakaian, tema, dan statistik disimpan di LocalStorage browser masing-masing pengguna (tanpa data sensitif).

Kode login/register sudah dihapus dari aplikasi. Supabase hanya dipakai Review Center lewat REST, tanpa paket `@supabase/supabase-js`. Folder `supabase/` (skema, migration, RLS) **sengaja dipertahankan**; skema dan migration lama tidak diubah. Alamat lama `/login`, `/register`, `/profile`, dan `/admin` diarahkan ke Dashboard.
