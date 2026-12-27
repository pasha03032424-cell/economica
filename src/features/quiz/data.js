// Format soal: [pertanyaan, jawaban benar, salah1, salah2, salah3, pembahasan]
// Urutan pilihan diacak saat kuis dimulai.
export const quizzes = [
  { id: "pancasila", name: "Kuis Pancasila", desc: "Dasar negara dan lima sila", qs: [
    ["Hari Lahir Pancasila diperingati setiap tanggal…", "1 Juni", "17 Agustus", "18 Agustus", "28 Oktober", "Pada 1 Juni 1945 Soekarno menyampaikan pidato tentang dasar negara di sidang BPUPKI."],
    ["Sila ketiga Pancasila berbunyi…", "Persatuan Indonesia", "Kemanusiaan yang Adil dan Beradab", "Ketuhanan Yang Maha Esa", "Keadilan Sosial bagi Seluruh Rakyat Indonesia", "Urutan sila: Ketuhanan, Kemanusiaan, Persatuan, Kerakyatan, Keadilan Sosial."],
    ["Rumusan resmi Pancasila terdapat pada…", "Alinea keempat Pembukaan UUD 1945", "Pasal 1 UUD 1945", "Piagam Jakarta", "Penjelasan UU Pemilu", "Rumusan final tercantum pada alinea keempat Pembukaan UUD 1945."],
    ["Contoh pengamalan sila keempat adalah…", "Menyelesaikan masalah lewat musyawarah", "Memaksakan kehendak", "Menghindari kegiatan bersama", "Menolak semua pendapat orang lain", "Sila keempat menekankan musyawarah untuk mufakat."],
    ["Semboyan Bhinneka Tunggal Ika bermakna…", "Berbeda-beda tetapi tetap satu", "Satu untuk semua", "Maju bersama", "Bersatu kita teguh", "Semboyan ini diambil dari Kakawin Sutasoma karya Mpu Tantular."],
  ] },
  { id: "sejarah", name: "Kuis Sejarah Indonesia", desc: "Dari pergerakan hingga reformasi", qs: [
    ["Proklamasi Kemerdekaan Indonesia dibacakan pada…", "17 Agustus 1945", "1 Juni 1945", "28 Oktober 1928", "10 November 1945", "Proklamasi dibacakan oleh Soekarno bersama Mohammad Hatta."],
    ["Sumpah Pemuda diikrarkan pada tahun…", "1928", "1908", "1945", "1955", "Sumpah Pemuda diikrarkan pada 28 Oktober 1928."],
    ["Organisasi Budi Utomo berdiri pada tahun…", "1908", "1928", "1912", "1945", "Budi Utomo berdiri 20 Mei 1908, kini diperingati sebagai Hari Kebangkitan Nasional."],
    ["Konferensi Asia-Afrika diselenggarakan di kota…", "Bandung", "Jakarta", "Yogyakarta", "Surabaya", "KAA berlangsung di Bandung pada tahun 1955."],
    ["Kerajaan maritim yang berpusat di Sumatra dan berjaya sebelum Majapahit adalah…", "Sriwijaya", "Mataram Kuno", "Kutai", "Singasari", "Sriwijaya adalah kerajaan maritim besar yang berpusat di Sumatra bagian selatan."],
  ] },
  { id: "lambang", name: "Tebak Lambang Pancasila", desc: "Cocokkan lambang dengan sila", qs: [
    ["Lambang bintang mewakili sila ke-…", "1", "2", "3", "5", "Bintang melambangkan Ketuhanan Yang Maha Esa."],
    ["Lambang rantai mewakili sila…", "Kemanusiaan yang Adil dan Beradab", "Persatuan Indonesia", "Kerakyatan", "Keadilan Sosial", "Rantai melambangkan hubungan sesama manusia yang saling terkait."],
    ["Pohon beringin melambangkan sila…", "Persatuan Indonesia", "Ketuhanan Yang Maha Esa", "Kemanusiaan", "Kerakyatan", "Beringin besar dan rindang melambangkan persatuan yang mengayomi."],
    ["Kepala banteng melambangkan sila ke-…", "4", "1", "2", "5", "Banteng adalah hewan sosial yang melambangkan kerakyatan dan musyawarah."],
    ["Padi dan kapas melambangkan…", "Keadilan sosial", "Persatuan", "Ketuhanan", "Musyawarah", "Padi dan kapas melambangkan kecukupan pangan dan sandang bagi semua."],
  ] },
  { id: "umum", name: "Kuis Pengetahuan Umum", desc: "Wawasan umum seputar Indonesia dan dunia", qs: [
    ["Lagu kebangsaan Indonesia Raya diciptakan oleh…", "W.R. Supratman", "Ismail Marzuki", "C. Simanjuntak", "H. Mutahar", "W.R. Supratman memperdengarkan lagu ini pada Kongres Pemuda II tahun 1928."],
    ["Puncak tertinggi di Indonesia adalah…", "Puncak Jaya", "Gunung Kerinci", "Gunung Semeru", "Gunung Rinjani", "Puncak Jaya (Carstensz) di Papua setinggi sekitar 4.884 meter."],
    ["Planet terdekat dari Matahari adalah…", "Merkurius", "Venus", "Mars", "Bumi", "Merkurius adalah planet dengan orbit paling dekat ke Matahari."],
    ["Rumus kimia air adalah…", "H2O", "CO2", "O2", "NaCl", "Satu molekul air terdiri atas dua atom hidrogen dan satu atom oksigen."],
    ["Samudra terluas di dunia adalah…", "Samudra Pasifik", "Samudra Atlantik", "Samudra Hindia", "Samudra Arktik", "Samudra Pasifik meliputi sekitar sepertiga permukaan bumi."],
  ] },
  { id: "logika", name: "Kuis Logika", desc: "Pola, silogisme, dan penalaran", qs: [
    ["Lanjutkan pola: 2, 4, 8, 16, …", "32", "24", "30", "20", "Setiap angka dikali 2."],
    ["Semua kucing adalah hewan. Tom adalah kucing. Maka Tom adalah…", "Hewan", "Manusia", "Tumbuhan", "Tidak dapat ditentukan", "Tom termasuk kucing, dan semua kucing termasuk hewan."],
    ["Mana yang tidak sejenis: apel, jeruk, wortel, mangga?", "Wortel", "Apel", "Jeruk", "Mangga", "Wortel adalah sayuran, yang lain buah."],
    ["Jika hari ini Kamis, 3 hari lagi adalah hari…", "Minggu", "Sabtu", "Senin", "Jumat", "Kamis + 3 hari = Minggu."],
    ["Jika A lebih besar dari B dan B lebih besar dari C, maka…", "A lebih besar dari C", "C lebih besar dari A", "A sama dengan C", "Tidak dapat ditentukan", "Sifat transitif perbandingan."],
  ] },
  { id: "matematika", name: "Kuis Matematika", desc: "Hitungan dasar", qs: [
    ["15% dari 200 adalah…", "30", "15", "20", "35", "200 × 15/100 = 30."],
    ["7 × 8 = …", "56", "54", "48", "63", "7 × 8 = 56."],
    ["√144 = …", "12", "14", "11", "13", "12 × 12 = 144."],
    ["2 pangkat 5 = …", "32", "10", "25", "64", "2×2×2×2×2 = 32."],
    ["(12 + 8) ÷ 4 = …", "5", "14", "20", "8", "Kurung dahulu: 20 ÷ 4 = 5."],
  ] },
];
