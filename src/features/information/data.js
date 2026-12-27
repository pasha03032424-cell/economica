// Data informasi LOKAL. Berisi panduan dan tautan ke sumber resmi, BUKAN salinan pengumuman.
// Pengumuman, jadwal, dan lowongan selalu harus dicek langsung di tautan sumbernya.
// Tambah informasi: [id, judul, kategori, tanggal (YYYY-MM-DD), sumber, url, ringkasan, isi]
export const CATEGORIES = ["Pendidikan", "Teknologi", "Pemerintahan", "Pelayanan Masyarakat", "Beasiswa", "Lowongan Kerja", "Pengumuman"];
const T = "2026-12-11"; // tanggal entri ditambahkan ke ECONOMICA (bukan tanggal pengumuman)

const rows = [
  ["snpmb", "Info seleksi masuk perguruan tinggi", "Pendidikan", T, "SNPMB", "https://snpmb.id", "Portal resmi seleksi nasional masuk perguruan tinggi.", "Jadwal, persyaratan, dan pengumuman seleksi nasional (SNBP dan SNBT) dipublikasikan di portal SNPMB. Selalu cek jadwal terbaru di sana."],
  ["kemendikdasmen", "Layanan pendidikan dasar dan menengah", "Pendidikan", T, "Kemendikdasmen", "https://www.kemendikdasmen.go.id", "Situs resmi Kementerian Pendidikan Dasar dan Menengah.", "Berisi siaran pers, kebijakan, dan layanan untuk sekolah, guru, dan siswa pendidikan dasar dan menengah."],
  ["kemdiktisaintek", "Layanan pendidikan tinggi, sains, dan teknologi", "Pendidikan", T, "Kemdiktisaintek", "https://kemdiktisaintek.go.id", "Situs resmi Kementerian Pendidikan Tinggi, Sains, dan Teknologi.", "Berisi informasi perguruan tinggi, beasiswa pemerintah, penyetaraan ijazah, dan program untuk mahasiswa dan dosen."],
  ["komdigi", "Kebijakan dan literasi digital", "Teknologi", T, "Komdigi", "https://www.komdigi.go.id", "Situs resmi kementerian bidang komunikasi dan digital.", "Memuat regulasi, layanan, dan informasi seputar ruang digital Indonesia."],
  ["bssn", "Keamanan siber", "Teknologi", T, "BSSN", "https://www.bssn.go.id", "Situs resmi Badan Siber dan Sandi Negara.", "Rujukan resmi untuk informasi dan imbauan keamanan siber. Waspadai tautan yang tidak berakhiran .go.id."],
  ["indonesiago", "Portal informasi pemerintah", "Pemerintahan", T, "Indonesia.go.id", "https://indonesia.go.id", "Portal nasional informasi dan layanan pemerintah Indonesia.", "Titik awal untuk berita, informasi program, dan tautan ke layanan pemerintah."],
  ["peraturan", "Database peraturan perundang-undangan", "Pemerintahan", T, "peraturan.go.id", "https://peraturan.go.id", "Pencarian resmi undang-undang dan peraturan.", "Gunakan untuk membaca teks peraturan dari sumber resminya."],
  ["bps", "Data dan statistik resmi", "Pemerintahan", T, "BPS", "https://www.bps.go.id", "Situs resmi Badan Pusat Statistik.", "Data kependudukan, ekonomi, pendidikan, dan sosial yang bisa dijadikan rujukan tugas atau penelitian."],
  ["lapor", "Pengaduan pelayanan publik", "Pelayanan Masyarakat", T, "LAPOR!", "https://www.lapor.go.id", "Kanal resmi pengaduan dan aspirasi masyarakat.", "Sampaikan pengaduan layanan publik secara online dan pantau tindak lanjutnya."],
  ["bansos", "Cek penerima bantuan sosial", "Pelayanan Masyarakat", T, "Kementerian Sosial", "https://cekbansos.kemensos.go.id", "Layanan resmi pengecekan data penerima bantuan sosial.", "Gunakan hanya situs resmi ini untuk mengecek status. Jangan membagikan data pribadi ke pihak lain."],
  ["bpjs", "Layanan jaminan kesehatan", "Pelayanan Masyarakat", T, "BPJS Kesehatan", "https://www.bpjs-kesehatan.go.id", "Situs resmi BPJS Kesehatan.", "Informasi kepesertaan, iuran, dan layanan jaminan kesehatan nasional."],
  ["kipk", "KIP Kuliah", "Beasiswa", T, "KIP Kuliah", "https://kip-kuliah.kemdikbud.go.id", "Portal resmi bantuan biaya pendidikan KIP Kuliah.", "Cek persyaratan dan jadwal pendaftaran langsung di portal resmi."],
  ["lpdp", "Beasiswa LPDP", "Beasiswa", T, "LPDP", "https://lpdp.kemenkeu.go.id", "Situs resmi Lembaga Pengelola Dana Pendidikan.", "Informasi program beasiswa, persyaratan, dan jadwal seleksi dari LPDP."],
  ["sscasn", "Pendaftaran CPNS dan CASN", "Lowongan Kerja", T, "SSCASN BKN", "https://sscasn.bkn.go.id", "Portal resmi pendaftaran seleksi calon ASN.", "Pembuatan akun, pengecekan formasi, dan pengunggahan berkas dilakukan di portal ini. Hati-hati terhadap penipuan yang mengatasnamakan seleksi ASN."],
  ["karirhub", "Informasi lowongan dan pelatihan kerja", "Lowongan Kerja", T, "Kemnaker KarirHub", "https://karirhub.kemnaker.go.id", "Portal resmi informasi kerja dari Kementerian Ketenagakerjaan.", "Cari lowongan dan program pelatihan. Periksa keaslian perusahaan sebelum melamar."],
  ["pengumuman-asn", "Pengumuman resmi seleksi ASN", "Pengumuman", T, "BKN", "https://www.bkn.go.id", "Pengumuman seleksi ASN diumumkan oleh BKN dan instansi terkait.", "ECONOMICA tidak menyalin pengumuman. Baca langsung di situs BKN atau instansi yang bersangkutan."],
];
export const info = rows.map(([id, judul, kategori, tanggal, sumber, url, ringkasan, isi]) => ({ id, judul, kategori, tanggal, sumber, url, ringkasan, isi }));

// Tautan sumber resmi (halaman "Sumber Resmi")
export const officialLinks = [
  ["Indonesia.go.id", "https://indonesia.go.id", "Portal informasi pemerintah"],
  ["Kemendikdasmen", "https://www.kemendikdasmen.go.id", "Pendidikan dasar dan menengah"],
  ["Kemdiktisaintek", "https://kemdiktisaintek.go.id", "Pendidikan tinggi, sains, dan teknologi"],
  ["BPS", "https://www.bps.go.id", "Data dan statistik resmi"],
  ["BKN", "https://www.bkn.go.id", "Kepegawaian dan seleksi ASN"],
  ["LAPOR!", "https://www.lapor.go.id", "Pengaduan layanan publik"],
  ["peraturan.go.id", "https://peraturan.go.id", "Peraturan perundang-undangan"],
];
