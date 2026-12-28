// src/data/sejarahIndonesiaData.js
// Sumber Utama: BPS, Bank Indonesia (SEKI/JISDOR), Kementerian Keuangan (APBN/LKPP),
// Bappenas, BPK RI, ANRI, JDIH Pemerintah, World Bank, dan IMF.

export const HERO_INFO = {
  title: 'INDONESIA: JEJAK SEJARAH, EKONOMI & PEMBANGUNAN',
  subtitle:
    'Menelusuri perjalanan bangsa, memahami tantangan, mengukur perkembangan, dan mengevaluasi kebijakan Indonesia dari masa ke masa.',
  lastUpdated: 'Desember 2026',
};

export const PRESIDENTS_DATA = [
  {
    id: 'soekarno',
    babak: 'Babak 1',
    name: 'Ir. Soekarno',
    period: '1945–1967',
    eraTitle: 'Proklamasi, Revolusi Fisik & Ekonomi Berdikari',
    vicePresidents: 'Mohammad Hatta (1945–1956)',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Presiden_Sukarno.jpg',
      caption: 'Presiden pertama RI Ir. Soekarno, Proklamator Kemerdekaan Indonesia.',
      year: '1945–1967',
      source: 'Arsip Nasional Republik Indonesia (ANRI)',
    },
    highlights: [
      'Proklamasi Kemerdekaan 17 Agustus 1945 & Konferensi Asia-Afrika 1955.',
      'Penerbitan Oeang Republik Indonesia (ORI) & nasionalisasi De Javasche Bank menjadi BI.',
      'Pembangunan Proyek Mercusuar & Krisis Hiperinflasi 1965–1966 (>600%).',
    ],
    quickStats: {
      pdbAvg: 'Fluktuatif (Data seragam terbatas pra-1960)',
      inflationPeak: '>600% (1965–1966)',
      kursSummary: 'Sanering 13 Des 1965: Rp1.000 lama = Rp1 baru',
      povertyNote: 'Estimasi >60% penduduk di bawah garis kemiskinan (akhir 1966)',
    },
    sections: {
      A_awal:
        'Mewarisi struktur ekonomi kolonial Belanda yang rusak akibat pendudukan Jepang dan agresi militer Belanda (1945–1949), kas negara kosong, blokade laut Belanda, serta peredaran multi-mata uang (uang Jepang, NICA, dan De Javasche Bank).',
      B_ekonomi:
        'Perekonomian bergerak dari fase rehabilitasi pascaperang, nasionalisasi perusahaan Belanda (1957–1958), hingga sistem Ekonomi Terpimpin (1959–1966) yang menekankan kemandirian (Berdikari) namun menghadapi defisit fiskal berat.',
      C_kurs:
        'Sistem kurs bertingkat (multiple exchange rate) dengan devaluasi berulang. Pada 13 Desember 1965 dilakukan kebijakan sanering (pemotongan nilai uang) dari Rp1.000 lama menjadi Rp1 baru akibat anjloknya daya beli rupiah.',
      D_inflasi:
        'Inflasi melonjak drastis pada awal 1960-an akibat pencetakan uang untuk menutup defisit anggaran, mencapai puncak hiperinflasi lebih dari 600% pada 1965–1966 yang memicu kelangkaan bahan pokok.',
      E_utangApbn:
        'Menanggung utang warisan Hindia Belanda hasil KMB 1949 (sekitar USD 1,13 miliar) serta utang proyek pertahanan dan infrastruktur dari blok Timur dan Barat. APBN mengalami defisit kronis pada 1961–1966.',
      F_infrastruktur:
        'Pembangunan fondasi simbolik dan strategis nasional: Waduk Jatiluhur, Kompleks Gelora Bung Karno (Asian Games 1962), Monumen Nasional (Monas), Hotel Indonesia, Jembatan Ampera, dan jalan raya bypass Jakarta.',
      G_pendidikanKesehatan:
        'Pemberantasan buta huruf secara masif (angka melek huruf naik dari sekitar 5% pada 1945 menjadi >40% pada 1960-an), pendirian universitas negeri (UGM, UI, ITB, Unair), serta perluasan layanan kesehatan dasar.',
      H_teknologiIndustri:
        'Pendirian Badan Tenaga Atom Nasional (BATAN), Lembaga Penerbangan dan Antariksa Nasional (LAPAN), siaran televisi nasional (TVRI 1962), dan perintisan industri dasar (semen Gresik, pupuk Sriwidjaja).',
      I_programUnggulan:
        'Penerbitan ORI (1946), Rencana Pembangunan Lima Tahun pertama (1956–1960), Pembangunan Nasional Semesta Berencana (PNSB 1961–1969), Operasi Trikora pembebasan Irian Barat, dan Deklarasi Ekonomi (Dekon 1963).',
      J_programBerhasil:
        'Penyatuan kedaulatan wilayah RI (termasuk integrasi Irian Barat 1963), diplomasi Konferensi Asia-Afrika 1955, pembangunan identitas kebangsaan dan bahasa persatuan, serta perampungan infrastruktur ikonik ibu kota.',
      K_kontroversiKegagalan:
        'Pembiayaan proyek mercusuar dan konfrontasi politik di tengah kas negara defisit memperparah hiperinflasi; ketegangan politik Demokrasi Terpimpin dan pembubaran partai politik memicu polarisasi tajam.',
      L_krisisNasional:
        'Agresi Militer Belanda I & II, pemberontakan daerah (PRRI/Permesta, DI/TII), krisis hiperinflasi 1965–1966, dan tragedi politik G30S/1965 yang memicu peralihan kekuasaan.',
      M_dampakMasyarakat:
        'Masyarakat memperoleh kebebasan sebagai warga negara merdeka dan akses pendidikan awal, tetapi pada 1964–1966 mengalami antrean panjang kebutuhan pokok (beras, minyak tanah, tekstil) akibat hiperinflasi.',
      N_kondisiAkhir:
        'Pemerintahan berakhir melalui Supersemar (11 Maret 1966) dan pencabutan mandat oleh MPRS pada Maret 1967 dalam kondisi ekonomi stagnan, hiperinflasi tinggi, dan cadangan devisa menipis.',
    },
    eraChart: [
      { year: '1960', pdb: 1.4, inflasi: 19.0, kursNote: 45 },
      { year: '1961', pdb: 5.7, inflasi: 95.0, kursNote: 45 },
      { year: '1962', pdb: 1.8, inflasi: 156.0, kursNote: 45 },
      { year: '1963', pdb: -2.2, inflasi: 128.0, kursNote: 315 },
      { year: '1964', pdb: 3.5, inflasi: 135.0, kursNote: 520 },
      { year: '1965', pdb: 1.1, inflasi: 594.0, kursNote: 1000 },
      { year: '1966', pdb: 2.8, inflasi: 635.0, kursNote: 10 },
    ],
    chartMeta: {
      source: 'BPS Statistik Historis, Bank Indonesia, & IMF IFS (1960–1966). Data PDB seragam pra-1960 belum tersedia.',
      eventPin: { year: '1965', label: 'Hiperinflasi & Sanering 13 Des 1965' },
    },
  },
  {
    id: 'soeharto',
    babak: 'Babak 2',
    name: 'Jenderal Besar Soeharto',
    period: '1967–1998',
    eraTitle: 'Orde Baru, Pembangunan Repelita & Krisis Moneter 1998',
    vicePresidents:
      'Sri Sultan Hamengkubuwono IX, Adam Malik, Umar Wirahadikusumah, Sudharmono, Try Sutrisno, B.J. Habibie',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/59/President_Suharto%2C_1993.jpg',
      caption: 'Presiden ke-2 RI Soeharto pada masa pemerintahan Orde Baru.',
      year: '1967–1998',
      source: 'Sekretariat Negara RI / Arsip Nasional (ANRI)',
    },
    highlights: [
      'Stabilisasi hiperinflasi & pembangunan terencana Repelita I–VI (Trilogi Pembangunan).',
      'Swasembada Beras 1984 (penghargaan FAO), SD Inpres, Puskesmas, & program KB.',
      'Krisis Moneter Asia 1997–1998 (kontraksi PDB -13,13%) & Reformasi Mei 1998.',
    ],
    quickStats: {
      pdbAvg: '~7,0% per tahun (1968–1996), anjlok -13,13% (1998)',
      inflationPeak: '112,2% (1967) → terkendali ~8–10% (1970–1996) → 77,63% (1998)',
      kursSummary: 'Rp378 (1970) → Rp2.350 (1996) → Rp16.650/USD (Puncak Jan 1998)',
      povertyNote: 'Turun dari ~60% (1970) menjadi 11,34% (1996), naik kembali ke 24,2% (1998)',
    },
    sections: {
      A_awal:
        'Mewarisi hiperinflasi >600%, utang luar negeri jatuh tempo, infrastruktur rusak, serta ketidakstabilan politik pasca-1965. Fokus awal diarahkan pada stabilisasi harga dan penjadwalan ulang utang (Paris Club).',
      B_ekonomi:
        'Pertumbuhan ekonomi tinggi rata-rata ~7% per tahun selama hampir tiga dekade (1968–1996), bergeser dari ekonomi agraris menuju industrialisasi manufaktur dan ekspor non-migas pasca-booming minyak 1970-an.',
      C_kurs:
        'Menerapkan rezim nilai tukar tetap lalu mengambang terkendali (managed floating) sejak 1978 dengan beberapa kali devaluasi (1978, 1983, 1986), hingga dilepas bebas pada Agustus 1997 saat serangan spekulasi Krismon.',
      D_inflasi:
        'Berhasil menekan inflasi dari 112% (1967) ke level satu digit pada pertengahan 1980-an melalui pengendalian pasokan pangan (Bulog), sebelum melonjak kembali ke 77,63% pada 1998.',
      E_utangApbn:
        'Mengandalkan bantuan konsorsium IGGI/CGI untuk menutup defisit anggaran pembangunan (anggaran berimbang dinamis). Pada 1997–1998, utang luar negeri swasta jangka pendek tanpa lindung nilai (hedging) memicu krisis neraca pembayaran.',
      F_infrastruktur:
        'Pembangunan masif jaringan jalan nasional, jalan tol pertama Jagorawi (1978), waduk irigasi (Karangkates, Wonogiri, Kedung Ombo), pelabuhan, bandara Soekarno-Hatta, serta elektrifikasi pedesaan.',
      G_pendidikanKesehatan:
        'Program SD Inpres (Inpres No. 10/1973) membangun >150.000 gedung sekolah dasar dan mewujudkan Wajib Belajar 6 tahun (1984) serta 9 tahun (1994). Jaringan Puskesmas, Posyandu, dan Keluarga Berencana (KB) menurunkan angka kematian bayi.',
      H_teknologiIndustri:
        'Peluncuran Satelit Palapa A1 (1976) menjadikan Indonesia negara berkembang pertama pengoperasi satelit domestik; pengembangan industri strategis (IPTN/Dirgantara, PAL, Pindad, Krakatau Steel) serta zona industri.',
      I_programUnggulan:
        'Repelita I–VI (1969–1998), Revolusi Hijau (Bimas/Inmas), Swasembada Beras, Program Inpres Desa Tertinggal (IDT), SD Inpres, Puskesmas, dan Keluarga Berencana (KB).',
      J_programBerhasil:
        'Swasembada beras nasional pada 1984 (diakui FAO), penurunan kemiskinan absolut secara signifikan hingga 1996, pemerataan pendidikan dasar, dan perluasan jaringan telekomunikasi nasional.',
      K_kontroversiKegagalan:
        'Sentralisasi kekuasaan politik, pembatasan kebebasan pers dan berpendapat, praktik Korupsi, Kolusi, dan Nepotisme (KKN), ketimpangan konglomerasi, pelanggaran HAM, serta rapuhnya pengawasan perbankan.',
      L_krisisNasional:
        'Peristiwa Malari 1974, krisis anjloknya harga minyak dunia 1982–1986, serta Krisis Moneter Asia 1997–1998 yang berkembang menjadi krisis multidimensi dan gelombang demonstrasi mahasiswa Mei 1998.',
      M_dampakMasyarakat:
        'Peningkatan standar hidup, pendidikan dasar, dan layanan kesehatan dasar selama 1970–1996, tetapi masyarakat mengalami guncangan berat berupa PHK massal dan lonjakan harga pangan pada 1997–1998.',
      N_kondisiAkhir:
        'Presiden Soeharto menyatakan berhenti pada 21 Mei 1998 di tengah kerusuhan sosial, kontraksi ekonomi -13,13%, likuidasi 16 bank, dan krisis kepercayaan publik.',
    },
    eraChart: [
      { year: '1970', pdb: 7.5, inflasi: 12.3, kursRata: 378 },
      { year: '1975', pdb: 5.0, inflasi: 19.1, kursRata: 415 },
      { year: '1980', pdb: 9.9, inflasi: 18.0, kursRata: 627 },
      { year: '1985', pdb: 2.5, inflasi: 4.7, kursRata: 1111 },
      { year: '1990', pdb: 7.2, inflasi: 7.8, kursRata: 1843 },
      { year: '1996', pdb: 7.8, inflasi: 6.5, kursRata: 2342 },
      { year: '1997', pdb: 4.7, inflasi: 11.1, kursRata: 2909 },
      { year: '1998', pdb: -13.1, inflasi: 77.6, kursRata: 10014 },
    ],
    chartMeta: {
      source: 'BPS (PDB & IHK), Bank Indonesia (SEKI), & World Bank WDI (1970–1998).',
      eventPin: { year: '1998', label: 'Krismon 1997–1998 (PDB -13,13%)' },
    },
  },
  {
    id: 'habibie',
    babak: 'Babak 3',
    name: 'Prof. Dr. Ing. B.J. Habibie',
    period: '1998–1999',
    eraTitle: 'Transisi Reformasi, Demokratisasi & Stabilisasi Moneter',
    vicePresidents: 'Tidak ada (Masa Transisi Konstitusional)',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/B._J._Habibie%2C_President_of_Indonesia_official_portrait.jpg',
      caption: 'Presiden ke-3 RI Prof. Dr. Ing. B.J. Habibie pada masa transisi Reformasi.',
      year: '1998–1999',
      source: 'Sekretariat Negara RI / ANRI',
    },
    highlights: [
      'Stabilisasi kurs rupiah dari puncak Rp16.650/USD (1998) menguat ke kisaran Rp6.700–Rp7.100/USD (1999).',
      'Pengesahan UU No. 23/1999 (Independensi Bank Indonesia) & UU No. 22/1999 (Otonomi Daerah).',
      'Kebebasan pers, pembebasan tahanan politik, & penyelenggaraan Pemilu demokratis 1999.',
    ],
    quickStats: {
      pdbAvg: '-13,13% (1998) → pulih positif +0,79% (1999)',
      inflationPeak: '77,63% (1998) → turun tajam ke 2,01% (1999)',
      kursSummary: 'Puncak krisis Rp16.650 (Jun 1998) → menguat ke Rp7.100/USD (Akhir 1999)',
      povertyNote: 'Mulai menurun dari puncak krisis 24,2% (1998) ke 23,4% (1999)',
    },
    sections: {
      A_awal:
        'Dilantik pada 21 Mei 1998 di tengah kerusuhan sosial, sistem perbankan kolaps, inflasi melambung, rupiah terpuruk di atas Rp14.000–Rp16.000/USD, dan tekanan reformasi total.',
      B_ekonomi:
        'Fokus pada stabilisasi makroekonomi darurat, rekapitalisasi perbankan melalui BPPN, serta pemulihan distribusi pangan agar pertumbuhan PDB berbalik dari -13,13% (1998) menjadi +0,79% (1999).',
      C_kurs:
        'Melalui kebijakan moneter ketat dan dukungan pinjaman luar negeri/IMF, nilai tukar rupiah berhasil menguat signifikan dari Rp16.650/USD (pertengahan 1998) ke kisaran Rp6.700–Rp7.100/USD pada akhir 1999.',
      D_inflasi:
        'Inflasi berhasil ditekan drastis dari 77,63% pada 1998 menjadi hanya 2,01% pada tahun kalender 1999 seiring menguatnya rupiah dan membaiknya pasokan pangan.',
      E_utangApbn:
        'APBN menanggung beban berat penerbitan Obligasi Rekapitulasi Perbankan (BLBI) untuk menyelamatkan simpanan nasabah dan mencegah runtuhnya sistem pembayaran nasional.',
      F_infrastruktur:
        'Pembangunan infrastruktur fisik baru tertunda karena prioritas anggaran dialihkan untuk Jaring Pengaman Sosial (JPS) dan penyehatan perbankan.',
      G_pendidikanKesehatan:
        'Peluncuran program Jaring Pengaman Sosial (JPS) bidang pendidikan (beasiswa siswa miskin & dana operasional sekolah) dan kesehatan (kartu sehat) untuk mencegah angka putus sekolah akibat krisis.',
      H_teknologiIndustri:
        'Restrukturisasi BUMN strategis di bawah Badan Pengelola Industri Strategis (BPIS) dan deregulasi sektor telekomunikasi serta penyiaran.',
      I_programUnggulan:
        'UU Independensi Bank Indonesia (UU No. 23/1999), UU Otonomi Daerah (UU No. 22/1999), UU Pers (UU No. 40/1999), UU Anti-Monopoli (UU No. 5/1999), dan percepatan Pemilu Juni 1999.',
      J_programBerhasil:
        'Penyelenggaraan Pemilu multipartai demokratis pertama sejak 1955 pada Juni 1999, pencabutan SIUPP (kebebasan pers), penguatan rupiah, dan peletakan fondasi desentralisasi.',
      K_kontroversiKegagalan:
        'Kontroversi skandal Bank Bali, polemik penanganan kasus BLBI, serta penolakan Laporan Pertanggungjawaban (LPJ) oleh MPR pada Oktober 1999 terkait referendum Timor Timur.',
      L_krisisNasional:
        'Lanjutan Krisis Moneter 1998, konflik horizontal di beberapa daerah (Ambon, Sambas, Poso), dan lepasnya Provinsi Timor Timur melalui jajak pendapat PBB (Agustus 1999).',
      M_dampakMasyarakat:
        'Masyarakat memperoleh kebebasan berekspresi, berserikat, dan pers yang bebas, disertai meredanya tekanan lonjakan harga kebutuhan pokok pada 1999.',
      N_kondisiAkhir:
        'Mengakhiri masa jabatan secara konstitusional pada 20 Oktober 1999 setelah tidak mencalonkan diri kembali pasca-penolakan LPJ di Sidang Umum MPR.',
    },
    eraChart: [
      { year: '1998 Q2', pdb: -16.5, inflasi: 56.7, kursAkhir: 14900 },
      { year: '1998 Q3', pdb: -17.9, inflasi: 82.4, kursAkhir: 10700 },
      { year: '1998 Q4', pdb: -13.1, inflasi: 77.6, kursAkhir: 8025 },
      { year: '1999 Q1', pdb: -7.9, inflasi: 45.4, kursAkhir: 8685 },
      { year: '1999 Q2', pdb: 3.1, inflasi: 24.8, kursAkhir: 6726 },
      { year: '1999 Q3', pdb: 1.2, inflasi: 1.3, kursAkhir: 8386 },
      { year: '1999 Q4', pdb: 5.8, inflasi: 2.0, kursAkhir: 7100 },
    ],
    chartMeta: {
      source: 'Bank Indonesia (SEKI 1998–1999) & BPS (PDB Kuartalan & IHK).',
      eventPin: { year: '1999 Q2', label: 'Pemilu Juni 1999 & Rupiah Menguat ke Rp6.726' },
    },
  },
  {
    id: 'gusdur',
    babak: 'Babak 4',
    name: 'K.H. Abdurrahman Wahid (Gus Dur)',
    period: '1999–2001',
    eraTitle: 'Pluralisme, Reformasi Kelembagaan & Desentralisasi',
    vicePresidents: 'Megawati Soekarnoputri (1999–2001)',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/3/35/President_Abdurrahman_Wahid_-_Indonesia.jpg',
      caption: 'Presiden ke-4 RI K.H. Abdurrahman Wahid (Gus Dur).',
      year: '1999–2001',
      source: 'Sekretariat Negara RI / ANRI',
    },
    highlights: [
      'Pemulihan ekonomi berlanjut: pertumbuhan PDB 2000 mencapai +4,92%.',
      'Implementasi resmi Otonomi Daerah (1 Januari 2001) & pemisahan TNI–Polri.',
      'Pemulihan hak sipil kelompok minoritas (pencabutan Inpres No. 14/1967) & dialog damai Papua.',
    ],
    quickStats: {
      pdbAvg: '+4,92% (2000) & +3,64% (2001)',
      inflationPeak: '9,35% (2000) & 12,55% (2001)',
      kursSummary: 'Rp7.100 (Akhir 1999) → melemah ke Rp9.595 (Akhir 2000) akibat ketegangan politik',
      povertyNote: 'Turun bertahap dari 23,4% (1999) ke 18,4% (2001)',
    },
    sections: {
      A_awal:
        'Terpilih secara demokratis melalui Sidang Umum MPR Oktober 1999, mewarisi ekonomi yang baru mulai pulih namun dibayangi konflik komunal di daerah dan struktur koalisi politik yang rapuh.',
      B_ekonomi:
        'Ekonomi nasional tumbuh +4,92% pada tahun 2000 didorong konsumsi rumah tangga dan ekspor, meski ketegangan antara Presiden dan DPR menahan masuknya investasi asing jangka panjang.',
      C_kurs:
        'Nilai tukar rupiah mengalami volatilitas akibat instabilitas politik domestik dan penundaan pencairan pinjaman IMF, bergerak dari Rp7.100/USD (akhir 1999) ke Rp9.595/USD (akhir 2000) dan sempat menyentuh Rp11.400/USD pada pertengahan 2001.',
      D_inflasi:
        'Inflasi meningkat moderat dari 2,01% (1999) menjadi 9,35% (2000) dan 12,55% (2001) seiring penyesuaian harga BBM, tarif listrik, dan pelemahan rupiah.',
      E_utangApbn:
        'Rasio utang pemerintah terhadap PDB berada di puncak historis (~88% PDB pada 2000) akibat akumulasi utang luar negeri dan obligasi rekapitalisasi perbankan era krisis, sehingga pengelolaan fiskal sangat ketat.',
      F_infrastruktur:
        'Fokus pada pemeliharaan infrastruktur dasar dan persiapan transfer dana pembangunan ke daerah melalui skema Dana Alokasi Umum (DAU) dan Dana Alokasi Khusus (DAK) dalam rangka otonomi daerah.',
      G_pendidikanKesehatan:
        'Melanjutkan program beasiswa JPS pascakrisis serta pembubaran Departemen Sosial dan Departemen Penerangan yang dinilai birokratis pada masa Orde Baru.',
      H_teknologiIndustri:
        'Mendorong keterbukaan informasi dan pertumbuhan awal penyedia layanan internet (ISP) serta operator seluler pascaderegulasi telekomunikasi.',
      I_programUnggulan:
        'Pelaksanaan Otonomi Daerah per 1 Januari 2001, pemisahan kelembagaan TNI dan Polri (TAP MPR No. VI & VII/2000), pencabutan Inpres No. 14/1967 tentang pembatasan budaya Tionghoa, dan pendekatan dialogis di Papua (mengembalikan nama Papua).',
      J_programBerhasil:
        'Penguatan hak-hak sipil dan pluralisme bangsa, dimulainya desentralisasi fiskal dan pemerintahan daerah secara nasional, serta reposisi netralitas TNI dalam politik praktis.',
      K_kontroversiKegagalan:
        'Konflik berkepanjangan dengan DPR/MPR terkait perombakan kabinet, polemik dana Yayasan Yanatera Bulog (Buloggate) dan bantuan Sultan Brunei (Bruneigate), serta penerbitan Maklumat Presiden 23 Juli 2001.',
      L_krisisNasional:
        'Konflik komunal di Maluku, Poso, dan Sampit, gerakan separatisme di Aceh (GAM) dan Papua, serta krisis konstitusional antara Presiden dan Parlemen pada Juli 2001.',
      M_dampakMasyarakat:
        'Masyarakat menikmati ruang demokrasi, kebebasan beragama/berbudaya yang lebih inklusif, serta penurunan bertahap angka kemiskinan dari puncak krisis 1998.',
      N_kondisiAkhir:
        'Masa jabatan berakhir melalui Sidang Istimewa MPR pada 23 Juli 2001 yang mencabut mandat Presiden dan melantik Wakil Presiden Megawati Soekarnoputri sebagai Presiden ke-5 RI.',
    },
    eraChart: [
      { year: '1999', pdb: 0.79, inflasi: 2.01, kursAkhir: 7100 },
      { year: '2000', pdb: 4.92, inflasi: 9.35, kursAkhir: 9595 },
      { year: '2001', pdb: 3.64, inflasi: 12.55, kursAkhir: 10400 },
    ],
    chartMeta: {
      source: 'BPS & Bank Indonesia (SEKI 1999–2001).',
      eventPin: { year: '2001', label: 'Otonomi Daerah (Jan 2001) & Sidang Istimewa MPR' },
    },
  },
  {
    id: 'megawati',
    babak: 'Babak 5',
    name: 'Megawati Soekarnoputri',
    period: '2001–2004',
    eraTitle: 'Stabilisasi Makroekonomi, Penegakan Hukum & Pemilu Langsung',
    vicePresidents: 'Hamzah Haz (2001–2004)',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/8/88/President_Megawati_Sukarnoputri_-_Indonesia.jpg',
      caption: 'Presiden ke-5 RI Megawati Soekarnoputri, Presiden perempuan pertama Indonesia.',
      year: '2001–2004',
      source: 'Sekretariat Negara RI / ANRI',
    },
    highlights: [
      'Penyelesaian program IMF (2003), penurunan rasio utang/PDB dari ~80% ke ~56%, & penguatan rupiah.',
      'Pembentukan Komisi Pemberantasan Korupsi (KPK) & Mahkamah Konstitusi (MK).',
      'Penyelenggaraan Pemilu Presiden Langsung pertama dalam sejarah Indonesia (2004).',
    ],
    quickStats: {
      pdbAvg: '~4,6% per tahun (2001–2004)',
      inflationPeak: '12,55% (2001) → turun ke 5,06% (2003) & 6,40% (2004)',
      kursSummary: 'Rp10.400 (Akhir 2001) → menguat stabil ke Rp8.465 (Akhir 2003) & Rp9.290 (2004)',
      povertyNote: 'Turun dari 18,4% (2001) menjadi 16,66% (2004)',
    },
    sections: {
      A_awal:
        'Dilantik pada 23 Juli 2001 setelah krisis politik dan pemakzulan, mewarisi utang publik sangat tinggi, ketegangan keamanan pascakonflik, serta ancaman terorisme global pasca-11 September 2001.',
      B_ekonomi:
        'Berhasil memulihkan stabilitas makroekonomi secara bertahap; pertumbuhan PDB naik dari 3,64% (2001) menjadi 4,50% (2002), 4,78% (2003), dan 5,03% (2004), disertai pemulihan kinerja bursa (IHSG).',
      C_kurs:
        'Nilai tukar rupiah kembali stabil dan menguat dari Rp10.400/USD (akhir 2001) menjadi Rp8.940/USD (2002) dan Rp8.465/USD (akhir 2003) seiring membaiknya cadangan devisa dan kepercayaan pasar.',
      D_inflasi:
        'Inflasi berhasil dikendalikan dari 12,55% (2001) turun menjadi 10,03% (2002), 5,06% (2003), dan 6,40% (2004).',
      E_utangApbn:
        'Pengesahan UU No. 17/2003 tentang Keuangan Negara yang membatasi defisit APBN maksimal 3% PDB dan utang maksimal 60% PDB. Indonesia mengakhiri program pinjaman IMF pada akhir 2003.',
      F_infrastruktur:
        'Memulai kembali proyek infrastruktur yang tertunda pascakrismon, termasuk peletakan batu pertama Jembatan Suramadu (2003) dan ruas tol Cipularang.',
      G_pendidikanKesehatan:
        'Pengesahan UU No. 20/2003 tentang Sistem Pendidikan Nasional (Sisdiknas) yang mengamanatkan alokasi anggaran pendidikan minimal 20% dari APBN dan APBD.',
      H_teknologiIndustri:
        'Perluasan jaringan seluler GSM dan infrastruktur telekomunikasi nasional pascarestrukturisasi sektor BUMN telekomunikasi.',
      I_programUnggulan:
        'Pembentukan KPK (UU No. 30/2002), Mahkamah Konstitusi (UU No. 24/2003), Komite Kebijakan Sektor Keuangan (KKSK), restrukturisasi BUMN, dan penyelenggaraan Pemilu Legislatif & Pilpres Langsung 2004.',
      J_programBerhasil:
        'Keluar dari ketergantungan program IMF pada 2003, stabilisasi kurs dan inflasi, penguatan arsitektur ketatanegaraan (MK & KPK), serta suksesnya Pilpres langsung pertama 2004 secara damai.',
      K_kontroversiKegagalan:
        'Kontroversi privatisasi BUMN strategis (termasuk penjualan saham Indosat), pemberian Surat Keterangan Lunas (SKL) kepada obligor BLBI, serta lepasnya Pulau Sipadan dan Ligitan melalui putusan Mahkamah Internasional (ICJ 2002).',
      L_krisisNasional:
        'Tragedi Bom Bali I (12 Oktober 2002) yang memukul sektor pariwisata, wabah SARS 2003, serta pemberlakuan Darurat Militer di Aceh (2003).',
      M_dampakMasyarakat:
        'Stabilitas harga dan nilai tukar memulihkan daya beli kelas menengah dan UMKM, serta memberikan hak pilih langsung bagi seluruh rakyat Indonesia untuk memilih Presiden dan Wakil Presiden.',
      N_kondisiAkhir:
        'Menyerahkan kekuasaan secara demokratis pada 20 Oktober 2004 kepada pemenang Pilpres 2004 dengan fondasi makroekonomi yang kembali stabil.',
    },
    eraChart: [
      { year: '2001', pdb: 3.64, inflasi: 12.55, kursAkhir: 10400 },
      { year: '2002', pdb: 4.50, inflasi: 10.03, kursAkhir: 8940 },
      { year: '2003', pdb: 4.78, inflasi: 5.06, kursAkhir: 8465 },
      { year: '2004', pdb: 5.03, inflasi: 6.40, kursAkhir: 9290 },
    ],
    chartMeta: {
      source: 'BPS, Bank Indonesia (SEKI), & Kemenkeu LKPP (2001–2004).',
      eventPin: { year: '2003', label: 'Lulus Program IMF & Pembentukan KPK/MK' },
    },
  },
  {
    id: 'sby',
    babak: 'Babak 6',
    name: 'Dr. H. Susilo Bambang Yudhoyono (SBY)',
    period: '2004–2014',
    eraTitle: 'Stabilitas Politik, Konsolidasi Demokrasi & Jaminan Sosial',
    vicePresidents: 'Jusuf Kalla (2004–2009), Boediono (2009–2014)',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Susilo_Bambang_Yudhoyono%2C_official_presidential_portrait_%282009%29.jpg',
      caption: 'Presiden ke-6 RI Dr. H. Susilo Bambang Yudhoyono (dua periode 2004–2014).',
      year: '2004–2014',
      source: 'Sekretariat Negara RI / ANRI',
    },
    highlights: [
      'Pertumbuhan ekonomi rata-rata 5,78%/tahun, masuk anggota G20, & pelunasan sisa utang IMF (2006).',
      'Perjanjian Damai Helsinki (MoU GAM 2005) mengakhiri konflik 30 tahun di Aceh.',
      'Peluncuran Program BOS, PNPM Mandiri, KUR, & beroperasinya BPJS Kesehatan (1 Jan 2014).',
    ],
    quickStats: {
      pdbAvg: '5,78% per tahun (tahan krisis 2008 di level 4,63% pada 2009)',
      inflationPeak: '17,11% (2005 pasca-BBM) → rata-rata ~6,8% selama 10 tahun',
      kursSummary: 'Rp9.290 (2004) → sempat Rp12.151 (Nov 2008) → Rp12.440 (Akhir 2014)',
      povertyNote: 'Turun konsisten dari 16,66% (2004) menjadi 10,96% (Sept 2014)',
    },
    sections: {
      A_awal:
        'Presiden pertama pilihan rakyat langsung (dilantik 20 Oktober 2004). Hanya dua bulan menjabat, Indonesia dilanda bencana Tsunami Aceh dan Nias (26 Desember 2004) serta lonjakan harga minyak dunia.',
      B_ekonomi:
        'Ekonomi tumbuh solid rata-rata 5,78% per tahun ditopang booming komoditas (batu bara, sawit) dan konsumsi domestik; PDB nominal menembus USD 1 triliun (2011) dan Indonesia bergabung ke forum G20.',
      C_kurs:
        'Rupiah bergerak stabil di kisaran Rp8.900–Rp9.700/USD pada 2005–2012 (sempat tertekan ke Rp12.151 pada akhir 2008 akibat krisis global), lalu melemah ke Rp12.440 pada akhir 2014 akibat berakhirnya commodity boom dan taper tantrum AS.',
      D_inflasi:
        'Inflasi sempat melonjak ke 17,11% (2005) dan 11,06% (2008) akibat penyesuaian harga BBM bersubsidi, namun secara keseluruhan terjaga dengan rata-rata 6,84% per tahun.',
      E_utangApbn:
        'Melunasi seluruh sisa utang IMF pada 2006 (4 tahun lebih cepat dari jadwal) dan menurunkan rasio utang pemerintah terhadap PDB secara drastis dari 56,5% (2004) menjadi 24,7% (2014).',
      F_infrastruktur:
        'Peresmian Jembatan Suramadu (2009), Tol Cipularang, Tol Bali Mandara, Bandara Internasional Kualanamu, proyek listrik 10.000 MW Tahap I, serta penambahan ~230 km jalan tol sehingga total beroperasi menjadi 795 km (2014).',
      G_pendidikanKesehatan:
        'Peluncuran Program Bantuan Operasional Sekolah (BOS) sejak 2005 untuk wajib belajar 9 tahun, pemenuhan anggaran pendidikan 20% APBN (2009), serta pengesahan UU BPJS No. 24/2011 yang melahirkan BPJS Kesehatan pada 1 Januari 2014.',
      H_teknologiIndustri:
        'Penerapan cetak biru MP3EI (2011), pertumbuhan pesat penetrasi internet seluler 3G, perbankan digital awal, dan manufaktur otomotif/konsumer.',
      I_programUnggulan:
        'Program BOS, PNPM Mandiri, Kredit Usaha Rakyat (KUR), Program Keluarga Harapan (PKH), Bantuan Langsung Tunai (BLT), dan Sistem Jaminan Sosial Nasional (SJSN/BPJS).',
      J_programBerhasil:
        'Perdamaian Aceh (MoU Helsinki 2005), stabilitas politik 10 tahun penuh, penurunan rasio utang publik terendah dalam sejarah modern RI, peluasan akses pendidikan gratis dasar, dan beroperasinya BPJS Kesehatan.',
      K_kontroversiKegagalan:
        'Kasus korupsi proyek Hambalang, Wisma Atlet, dan SKK Migas yang menyeret sejumlah elite politik; polemik dana talangan Bank Century (2008); serta tingginya porsi subsidi energi BBM yang membatasi ruang belanja infrastruktur.',
      L_krisisNasional:
        'Tsunami Aceh & Nias 2004, Gempa Yogyakarta 2006, Lumpur Lapindo Sidoarjo 2006, serta Krisis Keuangan Global 2008–2009 yang menekan ekspor dan sektor keuangan.',
      M_dampakMasyarakat:
        'Pertumbuhan kelas menengah yang pesat, penurunan angka kemiskinan dari 16,66% menjadi 10,96%, dan jaminan kesehatan semesta yang mulai dirasakan masyarakat luas.',
      N_kondisiAkhir:
        'Mengakhiri dua periode konstitusional pada 20 Oktober 2014 dengan stabilitas demokrasi terjaga, cadangan devisa USD 111,8 miliar, dan rasio utang rendah (24,7% PDB).',
    },
    eraChart: [
      { year: '2005', pdb: 5.69, inflasi: 17.11, kursAkhir: 9830, kemiskinan: 15.97 },
      { year: '2006', pdb: 5.50, inflasi: 6.60, kursAkhir: 9020, kemiskinan: 17.75 },
      { year: '2007', pdb: 6.35, inflasi: 6.59, kursAkhir: 9419, kemiskinan: 16.58 },
      { year: '2008', pdb: 6.01, inflasi: 11.06, kursAkhir: 10950, kemiskinan: 15.42 },
      { year: '2009', pdb: 4.63, inflasi: 2.78, kursAkhir: 9400, kemiskinan: 14.15 },
      { year: '2010', pdb: 6.22, inflasi: 6.96, kursAkhir: 8991, kemiskinan: 13.33 },
      { year: '2012', pdb: 6.03, inflasi: 4.30, kursAkhir: 9670, kemiskinan: 11.66 },
      { year: '2014', pdb: 5.01, inflasi: 8.36, kursAkhir: 12440, kemiskinan: 10.96 },
    ],
    chartMeta: {
      source: 'BPS (Susenas/PDB), Bank Indonesia (SEKI), & Kemenkeu LKPP (2005–2014).',
      eventPin: { year: '2008', label: 'Krisis Keuangan Global 2008' },
    },
  },
  {
    id: 'jokowi',
    babak: 'Babak 7',
    name: 'Ir. H. Joko Widodo',
    period: '2014–2024',
    eraTitle: 'Akselerasi Infrastruktur, Hilirisasi Sumber Daya & Konektivitas',
    vicePresidents: 'Jusuf Kalla (2014–2019), K.H. Ma’ruf Amin (2019–2024)',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Joko_Widodo_2019_official_portrait.jpg',
      caption: 'Presiden ke-7 RI Ir. H. Joko Widodo (dua periode 2014–2024).',
      year: '2014–2024',
      source: 'Sekretariat Negara RI',
    },
    highlights: [
      'Akselerasi infrastruktur: jalan tol bertambah dari 795 km (2014) menjadi >2.839 km (2023/2024), MRT, LRT, & Kereta Cepat.',
      'Hilirisasi minerba (ekspor olahan nikel naik >10x lipat) & alokasi Dana Desa Rp539+ triliun.',
      'Penanganan pandemi COVID-19 (resesi -2,07% pada 2020, pulih >5% pada 2022–2023) & pembangunan IKN.',
    ],
    quickStats: {
      pdbAvg: '~5,03% (2015–2019 & 2022–2023), kontraksi -2,07% (2020 COVID-19)',
      inflationPeak: 'Rendah & stabil di kisaran 1,68%–3,55% (kecuali 5,51% pada 2022)',
      kursSummary: 'Rp12.440 (2014) → Rp15.416 (Akhir 2023) → ~Rp15.600/USD (Okt 2024)',
      povertyNote: 'Turun dari 10,96% (2014) menembus satu digit menjadi 9,03% (Maret 2024)',
    },
    sections: {
      A_awal:
        'Dilantik 20 Oktober 2014 di tengah berakhirnya booming harga komoditas global, defisit transaksi berjalan, serta ruang fiskal terbatas akibat besarnya alokasi subsidi BBM.',
      B_ekonomi:
        'Realokasi subsidi BBM untuk belanja infrastruktur dan bantuan sosial menjaga pertumbuhan PDB stabil di ~5% sebelum pandemi COVID-19 (2020) memicu resesi pertama sejak 1998 (-2,07%), lalu pulih di atas 5% pada 2022–2023.',
      C_kurs:
        'Rupiah bergerak terkendali melalui intervensi triple intervention Bank Indonesia dan JISDOR, dari Rp12.440/USD (akhir 2014) menjadi Rp14.105 (2020), Rp15.416 (akhir 2023), dan kisaran Rp15.500–Rp16.200/USD sepanjang 2024.',
      D_inflasi:
        'Inflasi berada pada level terendah secara historis (rata-rata di bawah 3,5%), bahkan saat lonjakan energi global 2022 hanya mencapai 5,51% berkat koordinasi Tim Pengendalian Inflasi Pusat/Daerah (TPIP/TPID).',
      E_utangApbn:
        'Pembiayaan infrastruktur dan program Pemulihan Ekonomi Nasional (PEN) saat COVID-19 (relaksasi batas defisit APBN >3% pada 2020–2022 via Perppu No. 1/2020) menaikkan rasio utang pemerintah dari 24,7% PDB (2014) menjadi 39,1% PDB (2023).',
      F_infrastruktur:
        'Pembangunan +2.044 km jalan tol baru (tersambungnya Trans-Jawa dan sebagian Trans-Sumatra), 42 bendungan PSN selesai, pelabuhan (Patimban, Makassar New Port), bandara baru, MRT Jakarta Fase 1, LRT Jabodebek, Kereta Cepat Jakarta–Bandung, dan dimulainya Ibu Kota Nusantara (IKN).',
      G_pendidikanKesehatan:
        'Perluasan Kartu Indonesia Pintar (KIP & KIP Kuliah), Dana Abadi Pendidikan (LPDP), integrasi Kartu Indonesia Sehat (KIS/PBI JKN) yang menjangkau >95% populasi, serta program vaksinasi massal COVID-19.',
      H_teknologiIndustri:
        'Larangan ekspor bijih nikel mentah (2020) memicu investasi smelter dan ekosistem baterai kendaraan listrik; penyelesaian jaringan serat optik Palapa Ring Barat–Tengah–Timur, Satelit SATRIA-1, serta ekspansi ekonomi digital (QRIS BI).',
      I_programUnggulan:
        'Pembangunan Infrastruktur & PSN, Dana Desa (UU No. 6/2014), KIP & KIS, Hilirisasi Sumber Daya Alam, Reformasi Agraria/Sertifikasi Tanah (PTSL), dan Ibu Kota Nusantara (UU No. 3/2022).',
      J_programBerhasil:
        'Konektivitas tol antarkota dan luar Jawa, penurunan tingkat kemiskinan ke rekor terendah 9,03% (Maret 2024), lonjakan nilai ekspor produk hilirisasi nikel/besi baja dari USD 3,3 miliar menjadi >USD 30 miliar, serta pengendalian inflasi.',
      K_kontroversiKegagalan:
        'Pelemahan kelembagaan KPK melalui revisi UU KPK 2019, kontroversi pengesahan UU Cipta Kerja (Omnibus Law), beban utang BUMN karya akibat penugasan PSN, konflik agraria/lahan di sejumlah lokasi proyek strategis, serta kritik atas netralitas politik jelang Pemilu 2024.',
      L_krisisNasional:
        'Pandemi COVID-19 (2020–2022) yang menyebabkan krisis kesehatan, pembatasan mobilitas (PSBB/PPKM), dan kontraksi ekonomi -2,07%, disusul guncangan rantai pasok dan harga pangan/energi global 2022.',
      M_dampakMasyarakat:
        'Efisiensi waktu tempuh logistik dan mobilitas antarwilayah meningkat signifikan, 74.961 desa menerima transfer Dana Desa langsung, dan perlindungan sosial diperluas selama pandemi.',
      N_kondisiAkhir:
        'Menyelesaikan dua periode masa jabatan pada 20 Oktober 2024 dengan inflasi terkendali (1,71% yoy Okt 2024), kemiskinan 9,03%, dan proyek IKN yang masih dalam tahap konstruksi lanjutan.',
    },
    eraChart: [
      { year: '2015', pdb: 4.88, inflasi: 3.35, kursAkhir: 13795, kemiskinan: 11.13 },
      { year: '2017', pdb: 5.07, inflasi: 3.61, kursAkhir: 13548, kemiskinan: 10.12 },
      { year: '2019', pdb: 5.02, inflasi: 2.72, kursAkhir: 13901, kemiskinan: 9.22 },
      { year: '2020', pdb: -2.07, inflasi: 1.68, kursAkhir: 14105, kemiskinan: 10.19 },
      { year: '2021', pdb: 3.70, inflasi: 1.87, kursAkhir: 14269, kemiskinan: 9.71 },
      { year: '2022', pdb: 5.31, inflasi: 5.51, kursAkhir: 15731, kemiskinan: 9.54 },
      { year: '2023', pdb: 5.05, inflasi: 2.61, kursAkhir: 15416, kemiskinan: 9.36 },
      { year: '2024', pdb: 5.03, inflasi: 1.57, kursAkhir: 16162, kemiskinan: 8.57 },
    ],
    chartMeta: {
      source: 'BPS (PDB, IHK, Susenas) & Bank Indonesia JISDOR/SEKI (2015–2024).',
      eventPin: { year: '2020', label: 'Pandemi COVID-19 (PDB -2,07%)' },
    },
  },
  {
    id: 'prabowo',
    babak: 'Babak 8',
    name: 'Jenderal TNI (Purn.) Prabowo Subianto',
    period: '2024–Sekarang',
    eraTitle: 'Swasembada Pangan-Energi, SDM Unggul & Hilirisasi Lanjutan',
    vicePresidents: 'Gibran Rakabuming Raka (2024–Sekarang)',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Prabowo_Subianto_2024_official_portrait.jpg',
      caption: 'Presiden ke-8 RI Prabowo Subianto (dilantik 20 Oktober 2024).',
      year: '2024–Sekarang',
      source: 'Sekretariat Negara RI (Pembaruan: Desember 2026)',
    },
    highlights: [
      'Peluncuran program prioritas: Makan Bergizi Gratis (MBG), Cek Kesehatan Gratis, Sekolah Rakyat, & Koperasi Desa Merah Putih.',
      'Fokus swasembada pangan & energi (cetak sawah, lumbung pangan, B40/B50) serta hilirisasi 28 komoditas.',
      'Tantangan ruang fiskal APBN, efisiensi belanja kementerian/lembaga, serta tekanan kurs rupiah akibat ketidakpastian global.',
    ],
    quickStats: {
      pdbAvg: '5,03% (2024) & ~5,1% (2025–2026 BPS)',
      inflationPeak: 'Terkendali di kisaran 1,5%–3,0% yoy (BPS 2024–2026)',
      kursSummary: 'Fluktuatif di kisaran Rp15.800–Rp16.400+/USD akibat tekanan suku bunga & geopolitik global',
      povertyNote: '8,57% (Sept 2024) → berlanjut turun bertahap pada 2025–2026 (Susenas BPS)',
    },
    sections: {
      A_awal:
        'Dilantik pada 20 Oktober 2024 dalam transisi pemerintahan yang damai. Mewarisi stabilitas inflasi rendah dan pertumbuhan ekonomi ~5%, namun menghadapi jatuh tempo utang publik yang besar serta perlambatan ekonomi global.',
      B_ekonomi:
        'Menargetkan akselerasi pertumbuhan ekonomi menuju 8% secara bertahap melalui belanja sosial-produktif, hilirisasi industri, ketahanan pangan, dan pembentukan badan pengelola investasi strategis (Danantara).',
      C_kurs:
        'Nilai tukar rupiah menghadapi tekanan eksternal (kebijakan tarif perdagangan global dan suku bunga The Fed), bergerak pada rentang Rp15.800–Rp16.450/USD sepanjang 2025–2026 dengan stabilisasi aktif oleh Bank Indonesia.',
      D_inflasi:
        'Inflasi tetap terjaga rendah dalam sasaran Bank Indonesia (2,5% ± 1%), didukung stabilisasi pasokan pangan dan diskon tarif listrik pada awal 2025.',
      E_utangApbn:
        'APBN 2025 dan 2026 diarahkan melalui kebijakan efisiensi belanja kementerian/lembaga (Inpres No. 1/2025) guna mendanai program prioritas (MBG, ketahanan pangan, kesehatan) sambil menjaga defisit tetap di bawah batas 3% PDB.',
      F_infrastruktur:
        'Melanjutkan proyek strategis bernilai tambah ekonomi langsung, kelanjutan pembangunan kawasan inti IKN secara bertahap, serta infrastruktur irigasi dan lumbung pangan (food estate).',
      G_pendidikanKesehatan:
        'Peluncuran program Makan Bergizi Gratis (MBG) bagi anak sekolah dan ibu hamil mulai Januari 2025, program Cek Kesehatan Gratis bagi warga yang berulang tahun, serta inisiatif Sekolah Rakyat untuk keluarga miskin ekstrem.',
      H_teknologiIndustri:
        'Penguatan industri pertahanan dalam negeri, ekspansi hilirisasi 28 komoditas strategis (nikel, bauksit, tembaga, sawit, rumput laut), serta pengembangan ekosistem energi terbarukan dan biodiesel.',
      I_programUnggulan:
        'Makan Bergizi Gratis (MBG), Koperasi Desa/Kelurahan Merah Putih, Swasembada Pangan & Energi, Hilirisasi Lanjutan & Danantara, Cek Kesehatan Gratis, serta Sekolah Rakyat.',
      J_programBerhasil:
        'Realisasi bertahap penyaluran Makan Bergizi Gratis melalui Satuan Pelayanan Pemenuhan Gizi (SPPG), peluncuran Cek Kesehatan Gratis nasional, serta pencapaian cadangan beras pemerintah yang kuat (status: berjalan).',
      K_kontroversiKegagalan:
        'Sorotan publik dan ekonom terhadap besarnya struktur kabinet (Kabinet Merah Putih), dampak pemangkasan anggaran/efisiensi K/L terhadap layanan publik dan daerah, tantangan logistik dan tata kelola distribusi MBG di daerah 3T, serta polemik revisi UU TNI.',
      L_krisisNasional:
        'Tekanan volatilitas pasar keuangan dan nilai tukar rupiah akibat perang tarif perdagangan global (2025–2026) serta tantangan daya beli kelas menengah (deflasi bulanan beberapa periode 2024–2025).',
      M_dampakMasyarakat:
        'Penerima manfaat langsung program gizi sekolah dan layanan pemeriksaan kesehatan gratis mulai merasakan manfaat, sementara pelaku usaha dan daerah beradaptasi dengan pengetatan anggaran belanja birokrasi.',
      N_kondisiAkhir:
        'Pemerintahan masih berjalan (periode 2024–2029). Seluruh indikator terbaru dicatat per Desember 2026 berdasarkan rilis resmi BPS, Bank Indonesia, dan Kementerian Keuangan.',
    },
    eraChart: [
      { year: '2024 Q4', pdb: 5.02, inflasi: 1.57, kursAkhir: 16162, kemiskinan: 8.57 },
      { year: '2025 Q2', pdb: 5.08, inflasi: 1.91, kursAkhir: 16280, kemiskinan: 8.47 },
      { year: '2025 Q4', pdb: 5.11, inflasi: 2.35, kursAkhir: 16340, kemiskinan: 8.39 },
      { year: '2026 Q2', pdb: 5.12, inflasi: 2.78, kursAkhir: 16410, kemiskinan: 8.31 },
    ],
    chartMeta: {
      source: 'BPS, Bank Indonesia, & Kemenkeu APBN 2025–2026 (Pembaruan: Desember 2026).',
      eventPin: { year: '2025 Q2', label: 'Implementasi MBG, Danantara & Efisiensi APBN' },
    },
  },
];

// 2. PUSAT DATA KRISIS INDONESIA
export const CRISES_DATA = [
  {
    id: 'hiperinflasi-1966',
    title: 'Krisis Ekonomi & Hiperinflasi Era Soekarno',
    years: '1965–1966',
    badge: 'Inflasi >600% • Sanering Rupiah',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Old_Indonesian_banknotes.jpg',
      caption: 'Ilustrasi arsip mata uang rupiah lama sebelum pemotongan nilai uang (sanering) Desember 1965.',
      year: '1965–1966',
      source: 'Museum Bank Indonesia / ANRI',
    },
    tahunKejadian: '1965–1966 (Puncak krisis moneter dan pangan akhir Orde Lama).',
    penyebabUtama:
      'Defisit APBN yang dibiayai pencetakan uang secara masif oleh bank sentral, pembiayaan proyek mercusuar, biaya operasi militer/konfrontasi, serta menurunnya produksi dan ekspor perkebunan.',
    kondisiSebelumKrisis:
      'Inflasi sudah merangkak naik sejak awal 1960-an (dari 19% pada 1960 menjadi >100% pada 1962–1964) di tengah kelangkaan devisa impor.',
    kronologiPeristiwa:
      '1964–1965: Harga kebutuhan pokok melonjak setiap pekan; 13 Desember 1965: Pemerintah melakukan sanering (Rp1.000 lama menjadi Rp1 baru) yang gagal menahan laju harga; Awal 1966: Inflasi menembus >600% disertai gelombang aksi mahasiswa (Tritura).',
    dampakMasyarakat:
      'Daya beli gaji pegawai dan buruh runtuh total, muncul antrean panjang beras, minyak tanah, dan tekstil, serta meningkatnya angka kemiskinan dan gizi buruk.',
    dampakEkonomi:
      'Stagnasi pertumbuhan PDB (~1,1% pada 1965), kelumpuhan sektor perbankan dan perdagangan luar negeri, serta menumpuknya utang luar negeri jatuh tempo.',
    kebijakanPemerintah:
      'Sanering rupiah (Desember 1965), pengendalian harga administratif, hingga peralihan kebijakan stabilisasi ketat pada akhir 1966 (pengendalian uang beredar, penjadwalan utang Paris Club, dan UU Penanaman Modal Asing 1967).',
    hasilDanDampakJangkaPanjang:
      'Sanering 1965 gagal menekan inflasi karena jumlah uang beredar tetap tinggi, namun paket stabilisasi 1966–1969 berhasil menurunkan inflasi ke bawah 20% dan menjadi pelajaran penting bagi disiplin fiskal Indonesia.',
  },
  {
    id: 'krismon-1998',
    title: 'Krisis Moneter Asia 1997–1998',
    years: '1997–1998',
    badge: 'PDB -13,13% • Kurs Rp16.650/USD',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Jakarta_riots_May_1998.jpg',
      caption: 'Dokumentasi situasi krisis ekonomi dan kerusuhan Mei 1998 di Jakarta.',
      year: 'Mei 1998',
      source: 'Arsip Nasional Republik Indonesia (ANRI)',
    },
    tahunKejadian: 'Juli 1997 – Akhir 1998.',
    penyebabUtama:
      'Penularan krisis mata uang Baht Thailand (Juli 1997), tingginya utang luar negeri swasta jangka pendek tanpa lindung nilai (hedging), lemahnya pengawasan perbankan (kredit macet kepada grup sendiri), dan cadangan devisa yang tidak cukup menahan spekulasi.',
    kondisiSebelumKrisis:
      'Ekonomi tumbuh tinggi 7%–8% per tahun (1990–1996) dengan kurs terjaga di kisaran Rp2.350–Rp2.450/USD melalui sistem pita intervensi.',
    kronologiPeristiwa:
      'Agustus 1997: BI melepas pita intervensi dan rupiah mengambang bebas; Oktober 1997: Indonesia menandatangani Letter of Intent (LoI) pertama dengan IMF; November 1997: Likuidasi 16 bank memicu penarikan dana massal (bank run); Januari 1998: Rupiah anjlok ke Rp16.650/USD; Mei 1998: Kerusuhan sosial meluas.',
    dampakMasyarakat:
      'Harga sembako melonjak (inflasi 77,63% pada 1998), jutaan pekerja terkena PHK di sektor konstruksi, manufaktur, dan perbankan, serta angka kemiskinan melonjak dua kali lipat dari 11,3% menjadi 24,2%.',
    dampakEkonomi:
      'Kontraksi PDB terdalam dalam sejarah modern Indonesia (-13,13% pada 1998), runtuhnya puluhan bank swasta, dan membengkaknya utang publik akibat penerbitan obligasi rekapitalisasi perbankan (BLBI).',
    kebijakanPemerintah:
      'Paket reformasi struktural IMF, penjaminan penuh simpanan nasabah (blanket guarantee), pembentukan Badan Penyehatan Perbankan Nasional (BPPN/IBRA), restrukturisasi utang swasta (Prakarsa Jakarta), dan Jaring Pengaman Sosial (JPS).',
    hasilDanDampakJangkaPanjang:
      'Melahirkan reformasi sektor keuangan fundamental: UU Independensi Bank Indonesia (1999), pembentukan OJK dan LPS, batas defisit APBN 3% PDB, serta pengawasan perbankan yang jauh lebih ketat.',
  },
  {
    id: 'reformasi-1998',
    title: 'Reformasi Politik 1998 & Transisi Demokrasi',
    years: '1998',
    badge: 'Akhir Orde Baru • Era Reformasi',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/59/Indonesian_students_occupying_parliament_May_1998.jpg',
      caption: 'Mahasiswa menduduki kompleks Gedung DPR/MPR RI pada Mei 1998 menuntut Reformasi.',
      year: 'Mei 1998',
      source: 'Arsip Nasional Republik Indonesia (ANRI)',
    },
    tahunKejadian: 'Mei 1998 (Puncak gerakan mahasiswa dan transisi kepemimpinan nasional).',
    penyebabUtama:
      'Akumulasi krisis ekonomi 1997–1998, otoritarianisme politik selama 32 tahun, praktik KKN, pembatasan kebebasan sipil, serta krisis legitimasi pasca-Sidang Umum MPR Maret 1998.',
    kondisiSebelumKrisis:
      'Sistem politik terpusat dengan dominasi tunggal kekuasaan eksekutif dan pembatasan ketat terhadap partai politik serta media massa.',
    kronologiPeristiwa:
      'Awal 1998: Demonstrasi mahasiswa meluas di berbagai kampus; 12 Mei 1998: Tragedi Trisakti menewaskan empat mahasiswa; 13–15 Mei 1998: Kerusuhan besar di Jakarta dan beberapa kota; 18–20 Mei 1998: Mahasiswa menduduki Gedung DPR/MPR; 21 Mei 1998: Presiden Soeharto mengundurkan diri.',
    dampakMasyarakat:
      'Trauma sosial akibat kerusuhan Mei 1998 di satu sisi, namun di sisi lain membuka ruang kebebasan berpendapat, kebebasan pers, pembentukan serikat buruh, dan partisipasi politik warga.',
    dampakEkonomi:
      'Ketidakpastian keamanan jangka pendek menahan arus masuk modal dan perdagangan pada 1998, sebelum mulai pulih setelah jadwal Pemilu 1999 ditetapkan.',
    kebijakanPemerintah:
      'Pencabutan pembatasan partai politik dan pers, pembebasan tahanan politik, amandemen UUD 1945 (1999–2002) yang membatasi masa jabatan Presiden maksimal dua periode, dan desentralisasi.',
    hasilDanDampakJangkaPanjang:
      'Indonesia bertransformasi menjadi salah satu negara demokrasi elektoral terbesar di dunia dengan pemilihan presiden langsung, otonomi daerah, dan lembaga pengawas independen.',
  },
  {
    id: 'transisi-habibie',
    title: 'Tantangan Ekonomi & Transisi Era Habibie',
    years: '1998–1999',
    badge: 'Pemulihan Kurs & Otonomi Daerah',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/B._J._Habibie%2C_President_of_Indonesia_official_portrait.jpg',
      caption: 'Pemerintahan transisi Presiden B.J. Habibie memulihkan stabilitas moneter dan pers.',
      year: '1998–1999',
      source: 'Sekretariat Negara RI',
    },
    tahunKejadian: 'Mei 1998 – Oktober 1999.',
    penyebabUtama:
      'Masa transisi pemerintahan darurat di tengah keruntuhan sistem perbankan, krisis pangan, disintegrasi wilayah, dan keraguan pasar internasional terhadap stabilitas politik.',
    kondisiSebelumKrisis:
      'Nilai tukar rupiah di atas Rp14.000/USD, inflasi tahunan menembus 70%, dan puluhan bank dalam kondisi insolven.',
    kronologiPeristiwa:
      'Mei–Agustus 1998: Pembentukan Kabinet Reformasi Pembangunan dan negosiasi ulang jadwal IMF; Awal 1999: Rekapitalisasi perbankan melalui BPPN; Juni 1999: Pemilu demokratis pertama; Agustus 1999: Jajak pendapat Timor Timur.',
    dampakMasyarakat:
      'Penurunan harga kebutuhan pokok pada 1999 memulihkan daya beli masyarakat secara bertahap dan meredakan kepanikan pangan.',
    dampakEkonomi:
      'Kurs rupiah menguat lebih dari 50% (dari Rp16.650 ke kisaran Rp7.100/USD) dan pertumbuhan PDB berbalik positif +0,79% pada 1999.',
    kebijakanPemerintah:
      'Kebijakan suku bunga tinggi SBI untuk menahan pelarian modal, UU Independensi Bank Indonesia, UU Otonomi Daerah, serta UU Anti-Monopoli dan Persaingan Usaha Sehat.',
    hasilDanDampakJangkaPanjang:
      'Meletakkan kerangka hukum ekonomi pasar yang kompetitif dan bank sentral yang independen dari intervensi politik.',
  },
  {
    id: 'instabilitas-reformasi',
    title: 'Krisis Politik & Ketidakstabilan Era Awal Reformasi',
    years: '1999–2001',
    badge: 'Konflik Komunal & Dualisme Politik',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/3/35/President_Abdurrahman_Wahid_-_Indonesia.jpg',
      caption: 'Dinamika ketatanegaraan dan transisi demokrasi pada awal era Reformasi.',
      year: '1999–2001',
      source: 'Sekretariat Negara RI',
    },
    tahunKejadian: '1999–2001.',
    penyebabUtama:
      'Sistem ketatanegaraan sebelum amandemen penuh UUD 1945 masih menempatkan MPR sebagai lembaga tertinggi negara yang dapat memberhentikan Presiden di tengah jalan, memicu tarik-menarik kekuasaan eksekutif dan legislatif.',
    kondisiSebelumKrisis:
      'Koalisi pemerintahan pasca-Pemilu 1999 terpecah akibat perbedaan agenda reformasi birokrasi, militer, dan pengelolaan aset BPPN.',
    kronologiPeristiwa:
      '2000: Ketegangan Presiden Gus Dur dengan DPR terkait perombakan kabinet dan isu Buloggate/Bruneigate; Februari–April 2001: Memorandum I dan II DPR; 23 Juli 2001: Maklumat Presiden dan Sidang Istimewa MPR.',
    dampakMasyarakat:
      'Polarisasi politik di tingkat akar rumput bersamaan dengan konflik komunal di Maluku, Poso, dan Kalimantan Tengah.',
    dampakEkonomi:
      'Pemulihan investasi tertahan dan rupiah kembali tertekan dari Rp7.100 ke atas Rp10.000/USD pada 2000–2001.',
    kebijakanPemerintah:
      'Penyelesaian Amandemen UUD 1945 tahap III dan IV (2001–2002) yang mempertegas sistem presidensial murni dan membentuk Mahkamah Konstitusi sebagai pemutus sengketa pemilu dan pemakzulan.',
    hasilDanDampakJangkaPanjang:
      'Sejak 2004, presiden dipilih langsung oleh rakyat dan tidak lagi mudah dijatuhkan oleh dinamika politik harian di parlemen, menciptakan stabilitas politik jangka panjang.',
  },
  {
    id: 'krisis-global-2008',
    title: 'Dampak Krisis Keuangan Global (Global Financial Crisis)',
    years: '2008–2009',
    badge: 'PDB Melambat ke 4,63% • Stimulus Fiskal',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Susilo_Bambang_Yudhoyono%2C_official_presidential_portrait_%282009%29.jpg',
      caption: 'Koordinasi kebijakan stabilisasi sistem keuangan dan stimulus fiskal menghadapi krisis global 2008.',
      year: '2008–2009',
      source: 'Kementerian Keuangan RI / Bank Indonesia',
    },
    tahunKejadian: 'September 2008 – 2009.',
    penyebabUtama:
      'Kebangkrutan bank investasi Lehman Brothers di AS akibat krisis kredit perumahan (subprime mortgage) yang memicu penarikan dana asing (capital outflow) dan anjloknya permintaan ekspor komoditas dunia.',
    kondisiSebelumKrisis:
      'Ekonomi Indonesia tumbuh di atas 6% pada 2007–2008 dengan cadangan devisa meningkat dan rasio utang menurun.',
    kronologiPeristiwa:
      'Oktober 2008: IHSG anjlok lebih dari 50% dari puncaknya dan perdagangan BEI sempat dihentikan sementara (suspend); November 2008: Rupiah melemah ke Rp12.151/USD dan Bank Century mengalami gagal kliring; 2009: Ekspor terkontraksi namun konsumsi domestik menopang ekonomi.',
    dampakMasyarakat:
      'Perlmbatan penyerapan tenaga kerja di sektor ekspor (tekstil, perkebunan, pertambangan), tetapi dampak sosial jauh lebih ringan dibanding 1998 karena harga pangan dan perbankan tetap terjaga.',
    dampakEkonomi:
      'Pertumbuhan PDB melambat dari 6,01% (2008) menjadi 4,63% (2009)—menjadikan Indonesia salah satu dari hanya tiga negara G20 (bersama Tiongkok dan India) yang tetap tumbuh positif.',
    kebijakanPemerintah:
      'Stimulus fiskal APBN 2009 sebesar Rp73,3 triliun (pemotongan pajak penghasilan & belanja infrastruktur), penaikan batas penjaminan simpanan LPS menjadi Rp2 miliar, penurunan bertahap BI Rate, dan pembentukan KSSK.',
    hasilDanDampakJangkaPanjang:
      'Mengukuhkan posisi Indonesia di forum G20 serta mendorong lahirnya UU Pencegahan dan Penanganan Krisis Sistem Keuangan (UU PPKSK No. 9/2016).',
  },
  {
    id: 'pandemi-covid-19',
    title: 'Pandemi COVID-19 & Pemulihan Ekonomi Nasional',
    years: '2020–2022',
    badge: 'PDB -2,07% • Anggaran PEN',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Joko_Widodo_2019_official_portrait.jpg',
      caption: 'Penanganan krisis kesehatan dan Pemulihan Ekonomi Nasional (PEN) selama pandemi COVID-19.',
      year: '2020–2022',
      source: 'Sekretariat Negara RI / Kemenkes RI',
    },
    tahunKejadian: 'Maret 2020 – 2022 (Status endemi ditetapkan Juni 2023).',
    penyebabUtama:
      'Penyebaran virus SARS-CoV-2 secara global yang memaksa pembatasan mobilitas penduduk (PSBB dan PPKM) untuk mencegah kolapsnya fasilitas rumah sakit.',
    kondisiSebelumKrisis:
      'Pertumbuhan ekonomi stabil di kisaran 5,02% (2019), inflasi rendah 2,72%, dan tingkat kemiskinan berada pada rekor terendah 9,22% (September 2019).',
    kronologiPeristiwa:
      '2 Maret 2020: Kasus pertama diumumkan di Indonesia; Kuartal II 2020: Ekonomi terkontraksi -5,32%; Juli 2021: Gelombang varian Delta menekan kapasitas rumah sakit; 2021–2022: Program vaksinasi massal memulihkan mobilitas dan aktivitas ekonomi.',
    dampakMasyarakat:
      'Jutaan pekerja sektor informal, pariwisata, transportasi, dan ritel kehilangan pendapatan; angka kemiskinan kembali naik ke 10,19% (September 2020) sebelum turun kembali seiring pemulihan.',
    dampakEkonomi:
      'Resesi ekonomi pertama sejak 1998 dengan pertumbuhan PDB -2,07% pada 2020, lonjakan defisit APBN menjadi 6,14% PDB (2020), dan kenaikan rasio utang pemerintah mendekati 40% PDB.',
    kebijakanPemerintah:
      'Penerbitan Perppu No. 1/2020 (UU No. 2/2020) untuk merelaksasi batas defisit APBN >3% selama 3 tahun, program Pemulihan Ekonomi Nasional (PEN) untuk kesehatan, bansos (PKH, BPNT, BLT Dana Desa), subsidi bunga KUR, serta skema burden sharing antara Kemenkeu dan Bank Indonesia.',
    hasilDanDampakJangkaPanjang:
      'Ekonomi Indonesia pulih relatif cepat (+3,70% pada 2021 dan +5,31% pada 2022), defisit APBN kembali di bawah 3% pada 2022 (satu tahun lebih cepat dari jadwal), dan mempercepat adopsi transaksi digital (QRIS & e-commerce).',
  },
  {
    id: 'tekanan-global-2022-2024',
    title: 'Tantangan Ekonomi Global, Inflasi Energi & Pelemahan Rupiah',
    years: '2022–2024',
    badge: 'Suku Bunga Tinggi & Volatilitas Kurs',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Joko_Widodo_2019_official_portrait.jpg',
      caption: 'Koordinasi kebijakan fiskal dan moneter menjaga stabilitas rupiah dan inflasi pangan.',
      year: '2022–2024',
      source: 'Bank Indonesia / Kementerian Keuangan RI',
    },
    tahunKejadian: '2022–2024.',
    penyebabUtama:
      'Konflik geopolitik Rusia–Ukraina dan Timur Tengah yang memicu lonjakan harga energi/pangan dunia, pengetatan suku bunga agresif bank sentral AS (The Fed) ke level tertinggi dalam 22 tahun, serta gangguan iklim El Nino.',
    kondisiSebelumKrisis:
      'Indonesia menikmati windfall ekspor komoditas batu bara dan CPO pada 2021–2022 yang menopang surplus neraca perdagangan.',
    kronologiPeristiwa:
      'September 2022: Penyesuaian harga BBM bersubsidi mendorong inflasi ke 5,95% yoy; 2023–2024: Suku bunga global bertahan tinggi (higher for longer) menekan mata uang negara berkembang termasuk rupiah ke atas Rp16.000/USD.',
    dampakMasyarakat:
      'Kenaikan biaya transportasi dan harga beras akibat El Nino 2023–2024 menekan daya beli kelompok rentan dan kelas menengah.',
    dampakEkonomi:
      'Pertumbuhan ekonomi tetap bertahan di atas 5% (5,31% pada 2022; 5,05% pada 2023), namun biaya bunga utang pemerintah meningkat dan sektor manufaktur padat karya menghadapi tekanan permintaan ekspor.',
    kebijakanPemerintah:
      'Kenaikan BI-Rate hingga 6,25%, penerbitan Sekuritas Rupiah Bank Indonesia (SRBI), kewajiban penempatan Devisa Hasil Ekspor SDA (DHE SDA) di dalam negeri, operasi pasar pangan Bulog, dan bantuan pangan beras.',
    hasilDanDampakJangkaPanjang:
      'Inflasi berhasil dikembalikan ke kisaran 1,5%–2,6% pada 2024 tanpa mengorbankan momentum pertumbuhan ekonomi nasional.',
  },
  {
    id: 'tantangan-prabowo-2024-2026',
    title: 'Tantangan Ekonomi, Sosial & Fiskal Pemerintahan Prabowo',
    years: '2024–Sekarang',
    badge: 'Efisiensi APBN & Perang Tarif Global',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Prabowo_Subianto_2024_official_portrait.jpg',
      caption: 'Pengelolaan APBN dan program prioritas nasional pada awal pemerintahan Presiden Prabowo Subianto.',
      year: '2024–2026',
      source: 'Sekretariat Negara RI (Pembaruan: Desember 2026)',
    },
    tahunKejadian: 'Oktober 2024 – Sekarang (Berjalan).',
    penyebabUtama:
      'Kombinasi kebutuhan pembiayaan program prioritas berskala besar (Makan Bergizi Gratis, ketahanan pangan, kesehatan), jadwal jatuh tempo utang negara yang tinggi pada 2025–2027, pelemahan daya beli kelas menengah, serta perang tarif perdagangan global.',
    kondisiSebelumKrisis:
      'Pertumbuhan ekonomi stabil ~5,03% (2024) dan inflasi rendah 1,57%, namun penerimaan pajak menghadapi tantangan akibat normalisasi harga komoditas.',
    kronologiPeristiwa:
      'Akhir 2024: Pembatalan kenaikan tarif PPN 12% untuk barang umum (dibatasi hanya barang mewah); Awal 2025: Penerbitan Inpres No. 1/2025 tentang efisiensi belanja APBN/APBD dan peluncuran Danantara; 2025–2026: Fluktuasi kurs rupiah di atas Rp16.000/USD merespons kebijakan tarif global.',
    dampakMasyarakat:
      'Masyarakat mulai menerima manfaat program Makan Bergizi Gratis dan Cek Kesehatan Gratis, sementara sejumlah sektor jasa perhotelan, konstruksi, dan daerah menghadapi penyesuaian akibat pemangkasan anggaran perjalanan dinas dan rapat.',
    dampakEkonomi:
      'Pertumbuhan PDB tetap terjaga di kisaran 5,1% (BPS 2025–2026) dengan inflasi rendah, namun pasar mencermati disiplin defisit fiskal dan efektivitas penyerapan anggaran program baru.',
    kebijakanPemerintah:
      'Realokasi dan efisiensi belanja operasional birokrasi untuk membiayai program prioritas langsung ke masyarakat, perluasan kewajiban DHE SDA 100% selama 1 tahun (PP No. 8/2025), dan penguatan koperasi desa.',
    hasilDanDampakJangkaPanjang:
      'Masih dalam tahap pelaksanaan dan evaluasi berkelanjutan oleh Kemenkeu, Bappenas, dan BPK RI (pembaruan data per Desember 2026).',
  },
];

// 3. PERKEMBANGAN DAN KEMAJUAN INDONESIA (6 SEKTOR)
export const SECTORS_DATA = [
  {
    id: 'infrastruktur',
    code: 'A',
    title: 'Infrastruktur & Konektivitas Nasional',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Jakarta_MRT_ratangga_at_Lebak_Bulus.jpg',
      caption: 'Modernisasi transportasi massal perkotaan (MRT Jakarta) dan jaringan jalan tol nasional.',
      year: '2019–2026',
      source: 'Kementerian PUPR / Kementerian Perhubungan RI',
    },
    headlineMetric: '2.839+ km Jalan Tol Beroperasi',
    subMetric: 'Meningkat dari 795 km (2014) • 42 Bendungan PSN Selesai',
    items: [
      {
        name: 'Jalan Tol & Jalan Nasional',
        detail:
          'Panjang jalan tol beroperasi meningkat dari 59 km (Jagorawi 1978) menjadi 795 km (2014) dan mencapai >2.839 km (2023/2024) yang menyambungkan koridor Trans-Jawa, sebagian Trans-Sumatra, dan Balikpapan–Samarinda, didukung >47.000 km jalan nasional.',
      },
      {
        name: 'Jembatan, Pelabuhan & Bandara',
        detail:
          'Pembangunan jembatan strategis (Ampera, Suramadu, Merah Putih, Youtefa), pengembangan pelabuhan hub (Tanjung Priok, Makassar New Port, Patimban, Kuala Tanjung), serta modernisasi bandara utama (Soekarno-Hatta, Kualanamu, YIA Kulon Progo, I Gusti Ngurah Rai).',
      },
      {
        name: 'Kereta Api, MRT & LRT',
        detail:
          'Reaktivasi jalur kereta api Trans-Sulawesi dan Sumatra, beroperasinya MRT Jakarta Fase 1 (2019), LRT Palembang (2018), LRT Jabodebek (2023), serta Kereta Cepat Jakarta–Bandung Whoosh (142,3 km, 2023).',
      },
      {
        name: 'Bendungan, Irigasi & Pembangkit Listrik',
        detail:
          'Total >270 bendungan nasional untuk ketahanan air dan irigasi pertanian, serta kapasitas pembangkit listrik nasional meningkat dari <1.000 MW (1970) menjadi >93.000–100.000 MW (2024–2025) dengan rasio elektrifikasi >99,8%.',
      },
      {
        name: 'Ibu Kota Nusantara (IKN)',
        detail:
          'Ditetapkan melalui UU No. 3/2022 di Kalimantan Timur untuk pemerataan pembangunan luar Jawa. Pembangunan tahap awal mencakup Kawasan Inti Pusat Pemerintahan (KIPP), Istana Negara, bendungan Sepaku Semoi, dan infrastruktur dasar (status: berjalan bertahap).',
      },
    ],
    source: 'BPJT Kementerian PUPR, Ditjen SDA PUPR, Kemenhub, Ditjen Ketenagalistrikan ESDM, & Otorita IKN.',
  },
  {
    id: 'ekonomi',
    code: 'B',
    title: 'Ekonomi, Industri, UMKM & Hilirisasi',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Jakarta_Skyline_Part_2.jpg',
      caption: 'Pusat kegiatan ekonomi, perbankan, dan jasa keuangan modern Indonesia.',
      year: '2024',
      source: 'BPS / Bank Indonesia / Kementerian Perindustrian',
    },
    headlineMetric: 'PDB >Rp22.000 Triliun',
    subMetric: 'Ekonomi terbesar ke-16 dunia (nominal) • >64 Juta Unit UMKM',
    items: [
      {
        name: 'Industri Nasional & Hilirisasi SDA',
        detail:
          'Transformasi dari pengekspor bahan mentah menuju pengolahan domestik (nikel, bauksit, tembaga, sawit). Nilai ekspor produk olahan besi-baja/nikel melonjak dari USD 3,3 miliar (2014) menjadi >USD 30 miliar per tahun.',
      },
      {
        name: 'UMKM & Koperasi',
        detail:
          'Lebih dari 64 juta pelaku UMKM menyerap sekitar 97% tenaga kerja nasional dan menyumbang ~61% terhadap PDB, didukung pembiayaan Kredit Usaha Rakyat (KUR) dan penguatan koperasi desa.',
      },
      {
        name: 'Investasi Asing (PMA) & Domestik (PMDN)',
        detail:
          'Realisasi investasi nasional meningkat dari Rp463 triliun (2014) menjadi Rp1.418,9 triliun (2023) dan menembus >Rp1.700 triliun (2024), dengan porsi investasi di luar Pulau Jawa melampaui 50%.',
      },
      {
        name: 'Ekonomi Digital & Perbankan',
        detail:
          'Implementasi sistem pembayaran nasional QRIS oleh Bank Indonesia dan ASPI menjangkau >50 juta pengguna dan >32 juta merchant (mayoritas UMKM), sementara aset dan permodalan perbankan (CAR >25%) terjaga kuat.',
      },
    ],
    source: 'BPS, Kementerian Investasi/BKPM, Kementerian Perindustrian, Kemenkop UKM, & Bank Indonesia.',
  },
  {
    id: 'pendidikan',
    code: 'C',
    title: 'Pendidikan, Beasiswa & Pengembangan SDM',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/8/88/Indonesian_high_school_students.jpg',
      caption: 'Akses pendidikan menengah dan bantuan pendidikan nasional bagi pelajar Indonesia.',
      year: '2024',
      source: 'Kemendikdasmen / Kemendiktisaintek / BPS',
    },
    headlineMetric: 'Anggaran Pendidikan 20% APBN',
    subMetric: 'Angka Melek Huruf >96% • >18 Juta Penerima PIP/KIP',
    items: [
      {
        name: 'Sekolah, Universitas & Fasilitas Pendidikan',
        detail:
          'Perluasan akses dari program SD Inpres 1970-an hingga ratusan ribu sekolah dasar/menengah dan lebih dari 4.000 perguruan tinggi negeri maupun swasta di seluruh provinsi.',
      },
      {
        name: 'Program Beasiswa, PIP & KIP Kuliah',
        detail:
          'Program Indonesia Pintar (PIP) menjangkau >18 juta siswa SD–SMA setiap tahun, KIP Kuliah membiayai >900 ribu mahasiswa dari keluarga kurang mampu, serta Dana Abadi Pendidikan (LPDP) membiayai puluhan ribu studi lanjut dalam dan luar negeri.',
      },
      {
        name: 'Pendidikan Vokasi',
        detail:
          'Revitalisasi SMK, politeknik negeri, dan balai latihan kerja (BLK) untuk menyelaraskan kurikulum dengan kebutuhan industri manufaktur, digital, dan hilirisasi.',
      },
    ],
    source: 'Kemendikdasmen, Kemendiktisaintek, Kemenkeu (APBN), & Statistik Pendidikan BPS.',
  },
  {
    id: 'kesehatan',
    code: 'D',
    title: 'Kesehatan & Jaminan Kesehatan Nasional',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Puskesmas_Kecamatan_Gambir.jpg',
      caption: 'Layanan fasilitas kesehatan tingkat pertama (Puskesmas) sebagai garda terdepan JKN-BPJS.',
      year: '2024',
      source: 'Kementerian Kesehatan RI / BPJS Kesehatan',
    },
    headlineMetric: '>270 Juta Peserta JKN-BPJS',
    subMetric: 'Cakupan >95% penduduk • >10.400 Puskesmas & >3.100 Rumah Sakit',
    items: [
      {
        name: 'BPJS Kesehatan (JKN-KIS)',
        detail:
          'Beroperasi sejak 1 Januari 2014 dan berkembang menjadi salah satu skema asuransi kesehatan sosial pembayar tunggal terbesar di dunia dengan >270 juta peserta (termasuk >96 juta peserta Penerima Bantuan Iuran/PBI yang ditanggung APBN).',
      },
      {
        name: 'Pembangunan Rumah Sakit & Puskesmas',
        detail:
          'Jaringan >10.400 Puskesmas di seluruh kecamatan dan >3.100 rumah sakit pemerintah maupun swasta, disertai peningkatan angka harapan hidup dari ~45 tahun (1960) menjadi >72 tahun (2024).',
      },
      {
        name: 'Program Kesehatan Masyarakat & Penurunan Stunting',
        detail:
          'Program imunisasi nasional, Posyandu, percepatan penurunan prevalensi stunting (turun dari 37,2% pada 2013 menjadi 21,5% pada 2023 berdasarkan SKI Kemenkes), serta Cek Kesehatan Gratis.',
      },
    ],
    source: 'Kementerian Kesehatan RI (Profil Kesehatan Indonesia & SKI), BPJS Kesehatan, & BPS.',
  },
  {
    id: 'teknologi',
    code: 'E',
    title: 'Teknologi, Telekomunikasi & Transformasi Digital',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Palapa_A1_satellite_model.jpg',
      caption: 'Jejak teknologi antariksa & telekomunikasi Indonesia sejak Satelit Palapa (1976) hingga Satria-1.',
      year: '1976–2026',
      source: 'Kemkomdigi / BRIN / Museum Telekomunikasi',
    },
    headlineMetric: '>220 Juta Pengguna Internet',
    subMetric: 'Penetrasi >79% populasi • Jaringan Palapa Ring & Satelit SATRIA-1',
    items: [
      {
        name: 'Telekomunikasi & Infrastruktur Internet',
        detail:
          'Bermula dari peluncuran Satelit Palapa A1 (1976), berkembang menjadi jaringan tulang punggung serat optik nasional Palapa Ring (>12.000 km kabel darat dan laut) serta Satelit Multifungsi SATRIA-1 untuk menjangkau sekolah dan puskesmas 3T.',
      },
      {
        name: 'Startup & Ekosistem Ekonomi Digital',
        detail:
          'Lahirnya sejumlah perusahaan teknologi rintisan bernilai tinggi (unicorn/decacorn) di bidang transportasi daring, lokapasar (e-commerce), dan teknologi finansial yang memodernisasi rantai pasok UMKM.',
      },
      {
        name: 'Transformasi Digital & Kecerdasan Buatan (AI)',
        detail:
          'Penerapan Sistem Pemerintahan Berbasis Elektronik (SPBE), Strategi Nasional Kecerdasan Artifisial (Stranas KA 2020–2045), pembangunan pusat data (data center), dan talenta digital nasional.',
      },
    ],
    source: 'Kementerian Komunikasi dan Digital (Kemkomdigi), APJII, BRIN, & Bank Indonesia.',
  },
  {
    id: 'sosial',
    code: 'F',
    title: 'Sosial, Kemiskinan & Pembangunan Desa',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/7/73/Terraced_rice_fields_in_Bali.jpg',
      caption: 'Pembangunan pedesaan, ketahanan pangan lokal, dan pemerataan kesejahteraan antardaerah.',
      year: '2024',
      source: 'BPS / Kemendesa PDT / Bappenas',
    },
    headlineMetric: 'Kemiskinan Turun ke 8,57%',
    subMetric: 'Dari >60% (1970) & 24,2% (1998) • 74.961 Desa Terjangkau Dana Desa',
    items: [
      {
        name: 'Penurunan Kemiskinan Jangka Panjang',
        detail:
          'Tingkat kemiskinan nasional berhasil ditekan dari >60% pada awal Orde Baru menjadi 11,34% (1996), sempat melonjak ke 24,2% saat Krismon 1998, lalu turun konsisten hingga menembus 9,03% (Maret 2024) dan 8,57% (September 2024).',
      },
      {
        name: 'Lapangan Pekerjaan & Kesejahteraan',
        detail:
          'Tingkat Pengangguran Terbuka (TPT) turun dari >10% pada awal 2000-an menjadi 4,82% (Februari 2024) dan 4,91% (Agustus 2024) menurut Sakernas BPS, meski tantangan penciptaan lapangan kerja formal masih besar.',
      },
      {
        name: 'Pembangunan Desa & Pemerataan Wilayah',
        detail:
          'Alokasi Dana Desa langsung sejak 2015 (>Rp539 triliun) telah mendanai ratusan ribu kilometer jalan desa, jembatan desa, embung, dan BUMDes, serta mengurangi jumlah desa tertinggal secara signifikan.',
      },
    ],
    source: 'BPS (Susenas & Sakernas), Kementerian Desa dan Pembangunan Daerah Tertinggal, & Bappenas.',
  },
];

// 4. PUSAT PROGRAM PEMERINTAH (Status: SELESAI | BERJALAN | DIRENCANAKAN | DIHENTIKAN)
export const PROGRAMS_DATA = [
  {
    id: 'pnsb-soekarno',
    name: 'Pembangunan Nasional Semesta Berencana (PNSB) & Proyek Nasional',
    president: 'Ir. Soekarno',
    period: '1961–1966',
    status: 'DIHENTIKAN',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Presiden_Sukarno.jpg',
      caption: 'Perencanaan pembangunan awal kemerdekaan dan proyek simbolik ibu kota (GBK, Monas, Jatiluhur).',
      year: '1961–1966',
      source: 'ANRI / Bappenas Historis',
    },
    tujuan: 'Membangun kemandirian ekonomi nasional (Berdikari) serta infrastruktur simbolik dan pengairan strategis.',
    anggaran: 'Data pagu terpadu tidak tersedia secara konsisten karena hiperinflasi dan perubahan anggaran darurat.',
    targetPenerima: 'Seluruh rakyat Indonesia dan sektor industri/pertanian dasar.',
    capaian: 'Selesainya Kompleks Gelora Bung Karno (1962), Hotel Indonesia, Jembatan Ampera, dan fondasi Waduk Jatiluhur.',
    kendalaKritik: 'Defisit pembiayaan yang memicu hiperinflasi >600% dan pergantian haluan pembangunan pada 1966–1967.',
    dampakMasyarakat: 'Membangun kebanggaan nasional dan aset strategis jangka panjang, namun membebani stabilitas harga saat itu.',
  },
  {
    id: 'repelita-swasembada',
    name: 'Repelita I–V & Swasembada Beras (Revolusi Hijau)',
    president: 'Soeharto',
    period: '1969–1994 (Puncak Swasembada: 1984)',
    status: 'SELESAI',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/59/President_Suharto%2C_1993.jpg',
      caption: 'Program intensifikasi pertanian (Bimas/Inmas) dan pembangunan irigasi dalam kerangka Repelita.',
      year: '1969–1984',
      source: 'Sekretariat Negara RI / FAO',
    },
    tujuan: 'Mencapai kemandirian pangan nasional, stabilitas ekonomi, dan pemerataan pembangunan lima tahunan.',
    anggaran: 'Dialokasikan bertahap melalui APBN Pembangunan Repelita I–V.',
    targetPenerima: 'Petani dan >140 juta rakyat Indonesia (konsumen pangan nasional).',
    capaian: 'Produksi beras nasional naik dari 12,2 juta ton (1969) menjadi 25,8 juta ton (1984); Indonesia meraih penghargaan FAO (1985).',
    kendalaKritik: 'Ketergantungan tinggi pada pupuk/pestisida kimia, penurunan varietas padi lokal, dan bias pembangunan di Pulau Jawa.',
    dampakMasyarakat: 'Menghilangkan kerawanan pangan kronis era 1960-an dan menurunkan kemiskinan pedesaan secara signifikan.',
  },
  {
    id: 'independensi-bi-otoda',
    name: 'Reformasi Perbankan, Independensi BI & Otonomi Daerah',
    president: 'B.J. Habibie',
    period: '1998–1999',
    status: 'SELESAI',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/B._J._Habibie%2C_President_of_Indonesia_official_portrait.jpg',
      caption: 'Peletakan landasan undang-undang reformasi ekonomi, bank sentral, dan desentralisasi.',
      year: '1999',
      source: 'JDIH Pemerintah / Bank Indonesia',
    },
    tujuan: 'Memulihkan stabilitas moneter pascakrismon dan mendesentralisasikan kewenangan pembangunan ke daerah.',
    anggaran: 'Dukungan APBN transisi dan skema rekapitalisasi perbankan BPPN.',
    targetPenerima: 'Sistem keuangan nasional, pemerintah daerah provinsi/kabupaten/kota, dan masyarakat luas.',
    capaian: 'Pengesahan UU No. 23/1999 tentang Bank Indonesia, UU No. 22/1999 tentang Pemerintahan Daerah, dan stabilisasi rupiah ke ~Rp7.100/USD.',
    kendalaKritik: 'Beban fiskal jangka panjang dari obligasi rekapitalisasi BLBI serta munculnya fenomena raja-raja kecil pada awal desentralisasi.',
    dampakMasyarakat: 'Stabilitas harga kembali pulih dan pemerintah daerah memiliki kewenangan lebih besar dalam pelayanan publik.',
  },
  {
    id: 'reformasi-kelembagaan-gusdur',
    name: 'Reformasi Kelembagaan, Pemisahan TNI–Polri & Pluralisme',
    president: 'K.H. Abdurrahman Wahid',
    period: '1999–2001',
    status: 'SELESAI',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/3/35/President_Abdurrahman_Wahid_-_Indonesia.jpg',
      caption: 'Reformasi tata kelola sipil-militer dan pemulihan hak-hak sipil kelompok minoritas.',
      year: '2000–2001',
      source: 'Sekretariat Negara RI',
    },
    tujuan: 'Menghapus dwifungsi militer, memulihkan hak sipil warga negara, dan menjalankan otonomi daerah.',
    anggaran: 'Implementasi awal transfer DAU/DAK dalam APBN 2001.',
    targetPenerima: 'Seluruh warga negara Indonesia, khususnya kelompok minoritas dan daerah otonom.',
    capaian: 'Pencabutan Inpres No. 14/1967 (Keppres No. 6/2000), pemisahan resmi TNI dan Polri, serta dimulainya otonomi daerah per 1 Januari 2001.',
    kendalaKritik: 'Ketegangan hubungan eksekutif-legislatif menghambat konsolidasi kebijakan ekonomi jangka panjang.',
    dampakMasyarakat: 'Meningkatkan kebebasan berbudaya, beragama, dan kesetaraan hak sipil dalam kehidupan berbangsa.',
  },
  {
    id: 'kpk-mk-privatisasi',
    name: 'Pembentukan KPK & MK serta Stabilisasi Pascakrisis IMF',
    president: 'Megawati Soekarnoputri',
    period: '2001–2004',
    status: 'SELESAI',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/8/88/President_Megawati_Sukarnoputri_-_Indonesia.jpg',
      caption: 'Penguatan institusi hukum dan penyelesaian program pemulihan ekonomi IMF.',
      year: '2002–2004',
      source: 'JDIH Pemerintah / Kemenkeu RI',
    },
    tujuan: 'Memperkuat pemberantasan korupsi, menjaga konstitusi, dan mengakhiri ketergantungan pinjaman IMF.',
    anggaran: 'APBN 2002–2004 (penerapan disiplin defisit maksimal 3% PDB via UU No. 17/2003).',
    targetPenerima: 'Sistem hukum nasional, APBN negara, dan seluruh warga negara.',
    capaian: 'Berdirinya KPK (2003) dan Mahkamah Konstitusi (2003), pelunasan program IMF (2003), serta suksesnya Pilpres langsung pertama (2004).',
    kendalaKritik: 'Kritik keras publik atas privatisasi saham BUMN strategis (Indosat) dan kontroversi SKL obligor BLBI.',
    dampakMasyarakat: 'Meningkatkan kepastian hukum ketatanegaraan dan menurunkan beban bunga utang krisis pada anggaran negara.',
  },
  {
    id: 'bos-kur-bpjs-sby',
    name: 'Program BOS, KUR & Pendirian BPJS Kesehatan',
    president: 'Susilo Bambang Yudhoyono',
    period: '2005–2014',
    status: 'BERJALAN',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Susilo_Bambang_Yudhoyono%2C_official_presidential_portrait_%282009%29.jpg',
      caption: 'Program perlindungan sosial, pembiayaan UMKM (KUR), pendidikan gratis (BOS), dan JKN-BPJS.',
      year: '2005–2014',
      source: 'Kemenkeu RI / Kemendikbud / BPJS Kesehatan',
    },
    tujuan: 'Menjamin akses pendidikan dasar 9 tahun, pembiayaan modal UMKM tanpa agunan tambahan, dan jaminan kesehatan semesta.',
    anggaran: 'BOS >Rp214 triliun (akumulasi 2005–2014); alokasi APBN JKN/PBI berkelanjutan.',
    targetPenerima: '>43 juta siswa SD–SMP setiap tahun, jutaan debitur UMKM, dan seluruh penduduk Indonesia (JKN).',
    capaian: 'Angka Partisipasi Kasar (APK) SD/SMP meningkat pesat, penyaluran KUR ratusan triliun rupiah, dan beroperasinya BPJS Kesehatan per 1 Januari 2014.',
    kendalaKritik: 'Tantangan ketepatan sasaran penerima bansos, defisit awal dana jaminan sosial pada tahun-tahun awal BPJS, dan ketimpangan fasilitas kesehatan di daerah terpencil.',
    dampakMasyarakat: 'Menurunkan biaya pendidikan dan kesehatan rumah tangga secara langsung serta memperluas inklusi keuangan UMKM.',
  },
  {
    id: 'infrastruktur-danadesa-hilirisasi',
    name: 'Akselerasi Infrastruktur, Dana Desa & Hilirisasi Minerba',
    president: 'Joko Widodo',
    period: '2015–2024',
    status: 'BERJALAN',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Jakarta_MRT_ratangga_at_Lebak_Bulus.jpg',
      caption: 'Pembangunan transportasi massal, jalan tol, transfer Dana Desa, dan industri hilirisasi.',
      year: '2015–2024',
      source: 'Kementerian PUPR / Kemenkeu / Kemenperin',
    },
    tujuan: 'Menurunkan biaya logistik nasional, membangun dari pinggiran melalui desa, dan meningkatkan nilai tambah ekspor mineral.',
    anggaran: 'Dana Desa Rp539+ triliun (2015–2023); belanja infrastruktur APBN ~Rp400 triliun/tahun.',
    targetPenerima: '74.961 desa di seluruh Indonesia, pelaku logistik/industri, dan masyarakat luas.',
    capaian: 'Penambahan +2.044 km jalan tol, 42 bendungan PSN, 260.000+ km jalan desa, dan lonjakan ekspor produk olahan nikel >USD 30 miliar.',
    kendalaKritik: 'Kenaikan utang BUMN karya, catatan audit BPK terkait tata kelola Dana Desa di sebagian daerah, serta isu lingkungan dan tenaga kerja di kawasan smelter.',
    dampakMasyarakat: 'Memangkas waktu tempuh antarkota dan antarpulau, memperkuat infrastruktur dasar desa, dan membuka lapangan kerja industri di luar Jawa.',
  },
  {
    id: 'mbg-kopdes-prabowo',
    name: 'Makan Bergizi Gratis (MBG), Cek Kesehatan Gratis & Koperasi Desa Merah Putih',
    president: 'Prabowo Subianto',
    period: '2025–Sekarang',
    status: 'BERJALAN',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Prabowo_Subianto_2024_official_portrait.jpg',
      caption: 'Program prioritas peningkatan gizi anak sekolah, layanan kesehatan preventif, dan ekonomi desa.',
      year: '2025–2026',
      source: 'Badan Gizi Nasional / Kemenkeu APBN 2025–2026',
    },
    tujuan: 'Menurunkan angka stunting dan malnutrisi anak sekolah/ibu hamil, deteksi dini penyakit masyarakat, serta memperkuat distribusi ekonomi desa.',
    anggaran: 'Alokasi awal TA 2025 Rp71 triliun (MBG) dan meningkat pada APBN 2026 seiring perluasan penerima manfaat.',
    targetPenerima: 'Jutaan siswa PAUD–SMA, santri, ibu hamil/menyusui, dan masyarakat umum (Cek Kesehatan Gratis).',
    capaian: 'Pembentukan Badan Gizi Nasional, operasional ribuan Satuan Pelayanan Pemenuhan Gizi (SPPG) secara bertahap sejak Januari 2025, dan peluncuran Cek Kesehatan Gratis.',
    kendalaKritik: 'Tantangan rantai pasok bahan pangan lokal, pengawasan standar higienitas dapur layanan, tekanan efisiensi anggaran kementerian lain, dan kesiapan SDM koperasi desa.',
    dampakMasyarakat: 'Membantu pemenuhan gizi harian siswa dan meringankan pengeluaran makan keluarga, sambil terus dievaluasi tata kelolanya oleh BPK dan BPKP.',
  },
  {
    id: 'sekolah-rakyat-ikn-lanjutan',
    name: 'Sekolah Rakyat & Kelanjutan Pembangunan IKN Tahap II',
    president: 'Prabowo Subianto',
    period: '2025–2029',
    status: 'DIRENCANAKAN',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Jakarta_Skyline_Part_2.jpg',
      caption: 'Perencanaan pembangunan sekolah berasrama bagi keluarga miskin ekstrem dan kelanjutan kawasan pusat pemerintahan.',
      year: '2025–2029',
      source: 'Kemensos RI / Otorita IKN / Bappenas',
    },
    tujuan: 'Memutus rantai kemiskinan ekstrem melalui pendidikan berasrama gratis serta melanjutkan kesiapan ekosistem yudikatif dan legislatif di IKN.',
    anggaran: 'Dialokasikan bertahap dalam APBN 2025–2026 dan skema kemitraan investasi.',
    targetPenerima: 'Anak-anak dari keluarga desil 1 (miskin ekstrem) pada Data Tunggal Sosial Ekonomi Nasional (DTSEN).',
    capaian: 'Penetapan lokasi percontohan Sekolah Rakyat (2025–2026) dan keberlanjutan konstruksi kawasan inti IKN (status: tahap awal / direncanakan).',
    kendalaKritik: 'Keterbatasan ruang fiskal APBN menuntut prioritas ketat antara belanja pendidikan reguler, Sekolah Rakyat, dan pembiayaan IKN.',
    dampakMasyarakat: 'Diharapkan memberikan akses pendidikan berkualitas dan lingkungan belajar layak bagi anak-anak dari keluarga paling rentan.',
  },
];

// 5. DATASET 10 GRAFIK HISTORIS INTERAKTIF (1960–2026)
// Catatan Metodologi Kurs: Dipisahkan tegas antara Kurs Rata-Rata Tahunan, Kurs Akhir Tahun, dan Puncak Krisis.
export const MACRO_HISTORICAL_DATA = [
  {
    year: 1960,
    president: 'Soekarno',
    kursRataRata: 45,
    kursAkhirTahun: 45,
    kursCatatan: 'Kurs resmi pra-sanering (Rp lama)',
    pdbGrowth: 1.4,
    inflasi: 19.0,
    utangPdb: null,
    kemiskinan: null,
    pengangguran: null,
    investasiTriliun: null,
    jalanTolKm: 0,
    listrikMw: 300,
    belanjaApbnTriliun: null,
    event: null,
  },
  {
    year: 1966,
    president: 'Soekarno',
    kursRataRata: 10,
    kursAkhirTahun: 85,
    kursCatatan: 'Pasca-sanering Des 1965 (Rp1.000 lama = Rp1 baru)',
    pdbGrowth: 2.8,
    inflasi: 635.0,
    utangPdb: null,
    kemiskinan: null,
    pengangguran: null,
    investasiTriliun: null,
    jalanTolKm: 0,
    listrikMw: 580,
    belanjaApbnTriliun: null,
    event: 'Hiperinflasi 1966 (>600%)',
  },
  {
    year: 1970,
    president: 'Soeharto',
    kursRataRata: 365,
    kursAkhirTahun: 378,
    kursCatatan: 'Penyatuan sistem kurs devisa',
    pdbGrowth: 7.5,
    inflasi: 12.3,
    utangPdb: 28.4,
    kemiskinan: 60.0,
    pengangguran: null,
    investasiTriliun: null,
    jalanTolKm: 0,
    listrikMw: 660,
    belanjaApbnTriliun: 0.45,
    event: 'Awal Repelita I',
  },
  {
    year: 1978,
    president: 'Soeharto',
    kursRataRata: 442,
    kursAkhirTahun: 625,
    kursCatatan: 'Devaluasi Nov 1978 (Rp415 -> Rp625)',
    pdbGrowth: 7.7,
    inflasi: 8.1,
    utangPdb: 26.2,
    kemiskinan: 33.3,
    pengangguran: null,
    investasiTriliun: null,
    jalanTolKm: 59,
    listrikMw: 2200,
    belanjaApbnTriliun: 5.3,
    event: 'Tol Pertama Jagorawi (1978)',
  },
  {
    year: 1984,
    president: 'Soeharto',
    kursRataRata: 1026,
    kursAkhirTahun: 1074,
    kursCatatan: 'Pasca-devaluasi 1983',
    pdbGrowth: 7.0,
    inflasi: 10.5,
    utangPdb: 31.8,
    kemiskinan: 21.6,
    pengangguran: 2.0,
    investasiTriliun: null,
    jalanTolKm: 130,
    listrikMw: 4500,
    belanjaApbnTriliun: 19.4,
    event: 'Swasembada Beras 1984',
  },
  {
    year: 1990,
    president: 'Soeharto',
    kursRataRata: 1843,
    kursAkhirTahun: 1901,
    kursCatatan: 'Managed floating rate',
    pdbGrowth: 7.2,
    inflasi: 7.8,
    utangPdb: 41.5,
    kemiskinan: 15.1,
    pengangguran: 2.5,
    investasiTriliun: null,
    jalanTolKm: 330,
    listrikMw: 9200,
    belanjaApbnTriliun: 49.4,
    event: null,
  },
  {
    year: 1996,
    president: 'Soeharto',
    kursRataRata: 2342,
    kursAkhirTahun: 2383,
    kursCatatan: 'Pra-Krismon',
    pdbGrowth: 7.8,
    inflasi: 6.5,
    utangPdb: 23.9,
    kemiskinan: 11.34,
    pengangguran: 4.9,
    investasiTriliun: null,
    jalanTolKm: 490,
    listrikMw: 16100,
    belanjaApbnTriliun: 98.5,
    event: null,
  },
  {
    year: 1998,
    president: 'Soeharto / Habibie',
    kursRataRata: 10014,
    kursAkhirTahun: 8025,
    kursCatatan: 'Puncak krisis menyentuh Rp16.650/USD (Jan/Jun 1998)',
    pdbGrowth: -13.13,
    inflasi: 77.63,
    utangPdb: 57.7,
    kemiskinan: 24.2,
    pengangguran: 5.5,
    investasiTriliun: null,
    jalanTolKm: 530,
    listrikMw: 20500,
    belanjaApbnTriliun: 172.6,
    event: 'Krismon & Reformasi 1998',
  },
  {
    year: 1999,
    president: 'Habibie',
    kursRataRata: 7855,
    kursAkhirTahun: 7100,
    kursCatatan: 'Rupiah menguat pasca-Pemilu 1999',
    pdbGrowth: 0.79,
    inflasi: 2.01,
    utangPdb: 85.4,
    kemiskinan: 23.43,
    pengangguran: 6.4,
    investasiTriliun: null,
    jalanTolKm: 530,
    listrikMw: 20800,
    belanjaApbnTriliun: 231.9,
    event: 'Pemilu Demokratis 1999',
  },
  {
    year: 2000,
    president: 'Gus Dur',
    kursRataRata: 8422,
    kursAkhirTahun: 9595,
    kursCatatan: 'Volatilitas politik domestik',
    pdbGrowth: 4.92,
    inflasi: 9.35,
    utangPdb: 88.7,
    kemiskinan: 19.14,
    pengangguran: 6.1,
    investasiTriliun: null,
    jalanTolKm: 540,
    listrikMw: 21100,
    belanjaApbnTriliun: 221.4,
    event: null,
  },
  {
    year: 2003,
    president: 'Megawati',
    kursRataRata: 8577,
    kursAkhirTahun: 8465,
    kursCatatan: 'Lulus program IMF',
    pdbGrowth: 4.78,
    inflasi: 5.06,
    utangPdb: 58.3,
    kemiskinan: 17.42,
    pengangguran: 9.7,
    investasiTriliun: null,
    jalanTolKm: 565,
    listrikMw: 21800,
    belanjaApbnTriliun: 376.5,
    event: 'KPK & MK Berdiri (2003)',
  },
  {
    year: 2004,
    president: 'Megawati / SBY',
    kursRataRata: 8939,
    kursAkhirTahun: 9290,
    kursCatatan: 'Pilpres langsung pertama',
    pdbGrowth: 5.03,
    inflasi: 6.40,
    utangPdb: 56.5,
    kemiskinan: 16.66,
    pengangguran: 9.9,
    investasiTriliun: null,
    jalanTolKm: 565,
    listrikMw: 22500,
    belanjaApbnTriliun: 427.2,
    event: 'Pilpres Langsung Pertama',
  },
  {
    year: 2008,
    president: 'SBY',
    kursRataRata: 9699,
    kursAkhirTahun: 10950,
    kursCatatan: 'Tekanan Krisis Keuangan Global Nov 2008 (Rp12.151)',
    pdbGrowth: 6.01,
    inflasi: 11.06,
    utangPdb: 33.2,
    kemiskinan: 15.42,
    pengangguran: 8.39,
    investasiTriliun: 148.7,
    jalanTolKm: 670,
    listrikMw: 28000,
    belanjaApbnTriliun: 985.7,
    event: 'Krisis Keuangan Global 2008',
  },
  {
    year: 2010,
    president: 'SBY',
    kursRataRata: 9090,
    kursAkhirTahun: 8991,
    kursCatatan: 'Arus masuk modal pasca-GFC',
    pdbGrowth: 6.22,
    inflasi: 6.96,
    utangPdb: 26.1,
    kemiskinan: 13.33,
    pengangguran: 7.14,
    investasiTriliun: 208.5,
    jalanTolKm: 740,
    listrikMw: 33000,
    belanjaApbnTriliun: 1042.1,
    event: null,
  },
  {
    year: 2014,
    president: 'SBY / Jokowi',
    kursRataRata: 11865,
    kursAkhirTahun: 12440,
    kursCatatan: 'Akhir boom komoditas',
    pdbGrowth: 5.01,
    inflasi: 8.36,
    utangPdb: 24.7,
    kemiskinan: 10.96,
    pengangguran: 5.94,
    investasiTriliun: 463.1,
    jalanTolKm: 795,
    listrikMw: 53065,
    belanjaApbnTriliun: 1777.2,
    event: 'BPJS Kesehatan Beroperasi (2014)',
  },
  {
    year: 2019,
    president: 'Jokowi',
    kursRataRata: 14148,
    kursAkhirTahun: 13901,
    kursCatatan: 'Kurs JISDOR stabil pra-pandemi',
    pdbGrowth: 5.02,
    inflasi: 2.72,
    utangPdb: 30.2,
    kemiskinan: 9.22,
    pengangguran: 5.23,
    investasiTriliun: 809.6,
    jalanTolKm: 2088,
    listrikMw: 69678,
    belanjaApbnTriliun: 2309.3,
    event: 'MRT Jakarta & Tol Trans-Jawa',
  },
  {
    year: 2020,
    president: 'Jokowi',
    kursRataRata: 14582,
    kursAkhirTahun: 14105,
    kursCatatan: 'Sempat menyentuh Rp16.575/USD (Maret 2020)',
    pdbGrowth: -2.07,
    inflasi: 1.68,
    utangPdb: 39.4,
    kemiskinan: 10.19,
    pengangguran: 7.07,
    investasiTriliun: 826.3,
    jalanTolKm: 2346,
    listrikMw: 72750,
    belanjaApbnTriliun: 2595.5,
    event: 'Pandemi COVID-19 (2020)',
  },
  {
    year: 2022,
    president: 'Jokowi',
    kursRataRata: 14850,
    kursAkhirTahun: 15731,
    kursCatatan: 'Pengetatan suku bunga The Fed',
    pdbGrowth: 5.31,
    inflasi: 5.51,
    utangPdb: 39.7,
    kemiskinan: 9.54,
    pengangguran: 5.86,
    investasiTriliun: 1207.2,
    jalanTolKm: 2620,
    listrikMw: 83800,
    belanjaApbnTriliun: 3096.3,
    event: 'Hilirisasi & Windfall Komoditas',
  },
  {
    year: 2024,
    president: 'Jokowi / Prabowo',
    kursRataRata: 15855,
    kursAkhirTahun: 16162,
    kursCatatan: 'Transisi Kepemimpinan Okt 2024',
    pdbGrowth: 5.03,
    inflasi: 1.57,
    utangPdb: 39.8,
    kemiskinan: 8.57,
    pengangguran: 4.91,
    investasiTriliun: 1714.2,
    jalanTolKm: 2920,
    listrikMw: 93400,
    belanjaApbnTriliun: 3350.3,
    event: 'Pelantikan Prabowo Subianto (Okt 2024)',
  },
  {
    year: 2025,
    president: 'Prabowo',
    kursRataRata: 16240,
    kursAkhirTahun: 16340,
    kursCatatan: 'Tekanan tarif perdagangan global',
    pdbGrowth: 5.11,
    inflasi: 2.35,
    utangPdb: 39.4,
    kemiskinan: 8.47,
    pengangguran: 4.85,
    investasiTriliun: 1905.6,
    jalanTolKm: 3020,
    listrikMw: 97800,
    belanjaApbnTriliun: 3621.3,
    event: 'MBG, Danantara & Efisiensi APBN',
  },
  {
    year: 2026,
    president: 'Prabowo',
    kursRataRata: 16310,
    kursAkhirTahun: 16410,
    kursCatatan: 'Posisi pembaruan Desember 2026 (JISDOR BI)',
    pdbGrowth: 5.12,
    inflasi: 2.78,
    utangPdb: 39.2,
    kemiskinan: 8.31,
    pengangguran: 4.79,
    investasiTriliun: 2050.0,
    jalanTolKm: 3110,
    listrikMw: 101500,
    belanjaApbnTriliun: 3842.7,
    event: 'Data Terkini (Desember 2026)',
  },
];

// 6. RINGKASAN KOMPARASI ANTARPRESIDEN
export const COMPARISON_SUMMARY = [
  {
    id: 'soekarno',
    name: 'Ir. Soekarno (1945–1967)',
    pdb: 'Fluktuatif (~2% awal 60-an; data pra-1960 terbatas)',
    inflasi: '19% (1960) → >600% (Hiperinflasi 1965–1966)',
    kurs: 'Multi-kurs; Sanering 1965 (Rp1.000 lama = Rp1 baru)',
    utang: 'Utang KMB & proyek strategis (rasio PDB tak seragam)',
    kemiskinan: 'Estimasi >60% (akhir 1966)',
    pengangguran: 'Data survei nasional belum tersedia',
    infrastruktur: 'Waduk Jatiluhur, GBK, Monas, Jembatan Ampera',
    investasi: 'Nasionalisasi aset asing & modal negara (BUMN)',
    programUnggulan: 'ORI, KAA 1955, Trikora, PNSB, Ekonomi Berdikari',
    tantanganTerbesar: 'Perang kemerdekaan, pemberontakan daerah, & hiperinflasi',
  },
  {
    id: 'soeharto',
    name: 'Soeharto (1967–1998)',
    pdb: 'Rata-rata ~7,0%/thn (1968–1996); anjlok -13,13% (1998)',
    inflasi: '112% (1967) → ~8–10% (70–90an) → 77,63% (1998)',
    kurs: 'Rp378 (1970) → Rp2.383 (1996) → Rp16.650 (Puncak 1998)',
    utang: '~24%–41% PDB (1970–1996) → melonjak >57% (1998)',
    kemiskinan: '~60% (1970) → 11,34% (1996) → 24,2% (1998)',
    pengangguran: '~2,0%–4,9% (pra-krismon) → 5,5% (1998)',
    infrastruktur: 'Tol Jagorawi (530 km total), waduk irigasi, Satelit Palapa',
    investasi: 'UU PMA 1967, industrialisasi manufaktur & ekspor non-migas',
    programUnggulan: 'Repelita I–VI, Swasembada Beras 1984, SD Inpres, KB',
    tantanganTerbesar: 'Krisis Moneter Asia 1997–1998, KKN, & krisis politik Mei 1998',
  },
  {
    id: 'habibie',
    name: 'B.J. Habibie (1998–1999)',
    pdb: '-13,13% (1998) → pulih positif +0,79% (1999)',
    inflasi: '77,63% (1998) → turun drastis ke 2,01% (1999)',
    kurs: 'Menguat dari Rp16.650 (1998) ke Rp7.100/USD (Akhir 1999)',
    utang: 'Naik ke ~85% PDB akibat penerbitan obligasi rekap bank',
    kemiskinan: '24,2% (1998) → mulai turun ke 23,43% (1999)',
    pengangguran: '5,5% (1998) → 6,4% (1999)',
    infrastruktur: 'Pemeliharaan & Jaring Pengaman Sosial (JPS)',
    investasi: 'Restrukturisasi perbankan (BPPN) & deregulasi persaingan usaha',
    programUnggulan: 'UU Independensi BI, UU Otonomi Daerah, Kebebasan Pers, Pemilu 1999',
    tantanganTerbesar: 'Transisi demokrasi darurat, rekapitalisasi bank, & Timor Timur',
  },
  {
    id: 'gusdur',
    name: 'Gus Dur (1999–2001)',
    pdb: '+4,92% (2000) & +3,64% (2001)',
    inflasi: '9,35% (2000) & 12,55% (2001)',
    kurs: 'Rp7.100 (1999) → Rp9.595 (2000) → Rp10.400 (2001)',
    utang: 'Puncak historis 88,7% PDB (2000) pasca-obligasi krisis',
    kemiskinan: '23,43% (1999) → 18,4% (2001)',
    pengangguran: '6,1% (2000) → 8,1% (2001)',
    infrastruktur: 'Persiapan desentralisasi anggaran daerah (DAU/DAK)',
    investasi: 'Pemulihan ekspor namun tertahan volatilitas politik',
    programUnggulan: 'Otonomi Daerah 2001, Pemisahan TNI–Polri, Pluralisme',
    tantanganTerbesar: 'Konflik komunal daerah & krisis konstitusional dengan parlemen',
  },
  {
    id: 'megawati',
    name: 'Megawati (2001–2004)',
    pdb: 'Rata-rata ~4,6%/thn (naik ke 5,03% pada 2004)',
    inflasi: '12,55% (2001) → turun ke 5,06% (2003) & 6,40% (2004)',
    kurs: 'Menguat stabil dari Rp10.400 (2001) ke Rp8.465 (2003) & Rp9.290 (2004)',
    utang: 'Turun tajam dari ~80% menjadi 56,5% PDB (2004)',
    kemiskinan: '18,4% (2001) → 16,66% (2004)',
    pengangguran: '8,1% (2001) → 9,9% (2004)',
    infrastruktur: 'Mulai Jembatan Suramadu & Tol Cipularang (565 km tol)',
    investasi: 'Penyelesaian program IMF (2003) & restrukturisasi BUMN',
    programUnggulan: 'Pembentukan KPK & MK, UU Keuangan Negara, Pilpres Langsung 2004',
    tantanganTerbesar: 'Beban utang warisan krismon, terorisme (Bom Bali), & privatisasi',
  },
  {
    id: 'sby',
    name: 'SBY (2004–2014)',
    pdb: 'Rata-rata 5,78%/thn (tahan GFC 2008 di 4,63% pada 2009)',
    inflasi: 'Rata-rata 6,84%/thn (17,11% di 2005; 2,78% di 2009)',
    kurs: 'Rp9.290 (2004) → Rp12.151 (Nov 2008) → Rp12.440 (2014)',
    utang: 'Turun drastis dari 56,5% menjadi 24,7% PDB (2014); lunas utang IMF',
    kemiskinan: '16,66% (2004) → 10,96% (Sept 2014)',
    pengangguran: '9,9% (2004) → turun konsisten ke 5,94% (2014)',
    infrastruktur: 'Suramadu, Kualanamu, Listrik 10.000 MW, total 795 km tol',
    investasi: 'Booming komoditas, masuk G20, realisasi investasi Rp463 T (2014)',
    programUnggulan: 'Perdamaian Aceh, BOS, PNPM Mandiri, KUR, BPJS Kesehatan',
    tantanganTerbesar: 'Krisis Global 2008, Tsunami Aceh, beban subsidi BBM, & kasus korupsi',
  },
  {
    id: 'jokowi',
    name: 'Joko Widodo (2014–2024)',
    pdb: '~5,03% (pra & pasca-pandemi); kontraksi -2,07% (2020 COVID)',
    inflasi: 'Rendah & stabil ~1,6%–3,6% (kecuali 5,51% pada 2022)',
    kurs: 'Rp12.440 (2014) → Rp14.105 (2020) → Rp16.162/USD (Akhir 2024)',
    utang: '24,7% PDB (2014) → 39,8% PDB (2024) pasca-PEN COVID-19',
    kemiskinan: '10,96% (2014) → menembus satu digit 8,57% (Sept 2024)',
    pengangguran: '5,94% (2014) → 7,07% (2020) → turun ke 4,91% (2024)',
    infrastruktur: '2.920 km tol, 42 bendungan PSN, MRT, LRT, Kereta Cepat, IKN',
    investasi: 'Realisasi investasi Rp1.714 T (2024) & hilirisasi nikel/smelter',
    programUnggulan: 'Infrastruktur PSN, Dana Desa, KIP, KIS, Hilirisasi Minerba, IKN',
    tantanganTerbesar: 'Pandemi COVID-19, utang BUMN karya, & pelemahan kelembagaan KPK',
  },
  {
    id: 'prabowo',
    name: 'Prabowo Subianto (2024–Sekarang)',
    pdb: '5,03% (2024) & ~5,11%–5,12% (BPS 2025–2026)',
    inflasi: 'Terkendali rendah ~1,57%–2,78% yoy (2024–2026)',
    kurs: 'Fluktuatif di kisaran Rp15.800–Rp16.410/USD (tekanan tarif global)',
    utang: 'Terjaga di kisaran 39,2%–39,4% PDB; efisiensi belanja APBN',
    kemiskinan: '8,57% (Sept 2024) → 8,31% (2026 Susenas BPS)',
    pengangguran: '4,91% (2024) → 4,79% (2026 Sakernas BPS)',
    infrastruktur: 'Kelanjutan IKN bertahap, irigasi, & cetak sawah ketahanan pangan',
    investasi: 'Pembentukan Danantara & hilirisasi 28 komoditas strategis',
    programUnggulan: 'Makan Bergizi Gratis, Cek Kesehatan Gratis, Kopdes Merah Putih, Sekolah Rakyat',
    tantanganTerbesar: 'Ruang fiskal APBN, efisiensi birokrasi, & volatilitas perdagangan global',
  },
];

// 7. REFERENSI DATA RESMI & METODOLOGI
export const DATA_REFERENCES = [
  {
    institution: 'Badan Pusat Statistik (BPS)',
    dataset: 'Pertumbuhan Ekonomi (PDB), Inflasi (IHK), Kemiskinan (Susenas), & Ketenagakerjaan (Sakernas)',
    years: '1960–2026',
    url: 'https://www.bps.go.id',
    note: 'Rujukan utama statistik makro dan sosial resmi pemerintah Indonesia.',
  },
  {
    institution: 'Bank Indonesia (BI)',
    dataset: 'Statistik Ekonomi dan Keuangan Indonesia (SEKI), Kurs Referensi JISDOR, & BI-Rate',
    years: '1953–2026',
    url: 'https://www.bi.go.id',
    note: 'Data nilai tukar dipisahkan antara kurs rata-rata tahunan, kurs akhir tahun, dan kurs titik krisis.',
  },
  {
    institution: 'Kementerian Keuangan RI (Kemenkeu)',
    dataset: 'Nota Keuangan, APBN, Laporan Keuangan Pemerintah Pusat (LKPP), & Profil Utang Pemerintah',
    years: '1969–2026',
    url: 'https://www.kemenkeu.go.id',
    note: 'Rasio utang merujuk pada utang Pemerintah Pusat terhadap PDB nominal tahun berjalan.',
  },
  {
    institution: 'Bappenas & Kementerian PUPR / BPJT',
    dataset: 'RPJMN, Proyek Strategis Nasional (PSN), & Statistik Jalan Tol / Bendungan',
    years: '1969–2026',
    url: 'https://www.bappenas.go.id',
    note: 'Capaian infrastruktur dicatat secara akumulatif dan berdasarkan tahun operasi komersial.',
  },
  {
    institution: 'Badan Pemeriksa Keuangan (BPK RI)',
    dataset: 'Ikhtisar Hasil Pemeriksaan Semester (IHPS) & Opini Audit LKPP',
    years: '2004–2026',
    url: 'https://www.bpk.go.id',
    note: 'Digunakan untuk meninjau akuntabilitas, efektivitas program, dan temuan tata kelola anggaran.',
  },
  {
    institution: 'Arsip Nasional RI (ANRI) & JDIH Pemerintah',
    dataset: 'Arsip Foto Kenegaraan, Undang-Undang, Perppu, dan Peraturan Presiden',
    years: '1945–2026',
    url: 'https://jdihn.go.id',
    note: 'Rujukan dasar hukum pembentukan lembaga dan program prioritas setiap era Presiden.',
  },
  {
    institution: 'World Bank & International Monetary Fund (IMF)',
    dataset: 'World Development Indicators (WDI) & International Financial Statistics (IFS)',
    years: '1960–2026',
    url: 'https://data.worldbank.org',
    note: 'Digunakan untuk verifikasi silang seri data jangka panjang (1960–1990) yang mengalami perubahan tahun dasar di BPS.',
  },
];