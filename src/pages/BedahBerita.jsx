import { useState } from "react";

const SILA_META = [
  { id: 1, short: "Sila 1", title: "Ketuhanan", count: 18, color: "border-amber-400/60 bg-amber-500/10 text-amber-600 dark:text-amber-300", dot: "bg-amber-400" },
  { id: 2, short: "Sila 2", title: "Kemanusiaan", count: 29, color: "border-rose-400/60 bg-rose-500/10 text-rose-600 dark:text-rose-300", dot: "bg-rose-400" },
  { id: 3, short: "Sila 3", title: "Persatuan", count: 14, color: "border-emerald-400/60 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300", dot: "bg-emerald-400" },
  { id: 4, short: "Sila 4", title: "Kerakyatan", count: 32, color: "border-violet-400/60 bg-violet-500/10 text-violet-600 dark:text-violet-300", dot: "bg-violet-400" },
  { id: 5, short: "Sila 5", title: "Keadilan Sosial", count: 35, color: "border-sky-400/60 bg-sky-500/10 text-sky-600 dark:text-sky-300", dot: "bg-sky-400" },
];

const KASUS_PELANGGARAN = [
  {
    id: "tambang",
    silaIds: [5, 2],
    kategori: "Investigasi Ekonomi & SDA",
    judul: "Skandal Mafia Tambang & Korupsi Tata Niaga Sumber Daya Alam",
    skor: 89,
    tagSila: ["Melanggar Sila ke-5 (Keadilan Sosial)", "Melanggar Sila ke-2 (Kemanusiaan)"],
    ringkasan: "Eksploitasi kekayaan alam secara ilegal merugikan negara ratusan triliun rupiah dan mewariskan kerusakan ekologis bagi warga sekitar tambang.",
    analisisKritis: "Pasal 33 ayat (3) UUD 1945 menegaskan bumi dan air dikuasai negara untuk sebesar-besar kemakmuran rakyat. Praktik kartel SDA membalikkan prinsip Sila ke-5 menjadi kapitalisme kroni: keuntungan diprivatisasi segelintir elite, sementara kerugian lingkungan disosialisasikan ke rakyat kecil.",
    indikator: [
      { label: "Ketimpangan Distribusi", val: 92 },
      { label: "Kerusakan Ekologis", val: 85 },
      { label: "Penyalahgunaan Wewenang", val: 88 },
    ],
  },
  {
    id: "ibadah",
    silaIds: [1, 3],
    kategori: "Kebebasan Beragama",
    judul: "Konflik & Hambatan Izin Pendirian Rumah Ibadah Kelompok Minoritas",
    skor: 84,
    tagSila: ["Melanggar Sila ke-1 (Ketuhanan)", "Melanggar Sila ke-3 (Persatuan)"],
    ringkasan: "Penolakan dan penyegelan rumah ibadah atas dasar tekanan mayoritas lokal meskipun syarat administratif telah ditempuh.",
    analisisKritis: "Sila ke-1 menjamin kemerdekaan tiap penduduk untuk beribadat menurut keyakinannya (Pasal 29 UUD 1945). Ketika aturan teknis dipakai sebagai instrumen veto mayoritas terhadap minoritas, negara gagal hadir dan keretakan kohesi sosial (Sila ke-3) tidak terhindarkan.",
    indikator: [
      { label: "Diskriminasi Hak Dasar", val: 88 },
      { label: "Potensi Polarisasi Sosial", val: 82 },
      { label: "Lemahnya Proteksi Negara", val: 80 },
    ],
  },
  {
    id: "pinjol",
    silaIds: [2, 5],
    kategori: "Sosial & Ekonomi Digital",
    judul: "Jerat Pinjol Ilegal, Judi Online & Eksploitasi Pekerja Rentan",
    skor: 81,
    tagSila: ["Melanggar Sila ke-2 (Kemanusiaan)", "Melanggar Sila ke-5 (Keadilan Sosial)"],
    ringkasan: "Bunga mencekik dan teror penagihan pinjaman ilegal memicu tekanan psikologis berat hingga tragedi sosial di kalangan masyarakat berpenghasilan rendah.",
    analisisKritis: "Sila ke-2 menuntut penghormatan terhadap martabat manusia yang adil dan beradab. Maraknya jerat rentenir digital menunjukkan absennya inklusi keuangan berbasis kekeluargaan (koperasi) sehingga warga miskin terpaksa bergantung pada ekosistem pemangsa.",
    indikator: [
      { label: "Pelanggaran Martabat Manusia", val: 86 },
      { label: "Kerentanan Ekonomi", val: 83 },
      { label: "Defisit Literasi & Regulasi", val: 75 },
    ],
  },
  {
    id: "kritik",
    silaIds: [4, 2],
    kategori: "Demokrasi & Ruang Sipil",
    judul: "Kriminalisasi Aktivis & Pembungkaman Kritik Lewat Pasal Karet",
    skor: 78,
    tagSila: ["Melanggar Sila ke-4 (Kerakyatan)", "Melanggar Sila ke-2 (Kemanusiaan)"],
    ringkasan: "Warga, jurnalis, atau peneliti yang mengkritik kebijakan publik dilaporkan balik menggunakan pasal pencemaran nama baik.",
    analisisKritis: "Demokrasi Pancasila (Sila ke-4) bertumpu pada hikmat kebijaksanaan dalam permusyawaratan, bukan pembungkaman sepihak. Ketika kritik dibalas ancaman pidana, musyawarah berubah menjadi monolog kekuasaan.",
    indikator: [
      { label: "Penyempitan Ruang Sipil", val: 84 },
      { label: "Ketimpangan Relasi Kuasa", val: 79 },
      { label: "Efek Gentar (Chilling Effect)", val: 74 },
    ],
  },
  {
    id: "agraria",
    silaIds: [5, 2, 3],
    kategori: "Konflik Agraria",
    judul: "Penggusuran Lahan Masyarakat Adat demi Proyek Strategis Nasional",
    skor: 86,
    tagSila: ["Melanggar Sila ke-5 (Keadilan Sosial)", "Melanggar Sila ke-2 (Kemanusiaan)"],
    ringkasan: "Pembangunan infrastruktur berskala besar memicu benturan dengan hak ulayat masyarakat adat yang telah menghuni wilayah secara turun-temurun.",
    analisisKritis: "Pembangunan yang mengejar pertumbuhan angka makro namun mencabut akar penghidupan warga lokal bertentangan dengan keadilan sosial (Sila ke-5). Persatuan nasional (Sila ke-3) tidak boleh dibangun di atas rasa keterasingan warga daerah.",
    indikator: [
      { label: "Perampasan Ruang Hidup", val: 90 },
      { label: "Minimnya Musyawarah Setara", val: 85 },
      { label: "Ketimpangan Manfaat Proyek", val: 82 },
    ],
  },
];

const ZONA_ABU = [
  {
    id: "satire",
    sila: "Paradoks Sila ke-4 (Kerakyatan & Demokrasi)",
    judul: "Kritik Keras, Meme & Satire Pedas terhadap Pejabat Negara",
    opiniSosial: "Secara adab dan tata krama ketimuran sering dianggap tidak sopan, kasar, atau tidak menghormati pemimpin.",
    prinsipPancasila: "Dilindungi penuh oleh Sila ke-4 dan Pasal 28E UUD 1945 sebagai hak warga negara mengawasi jalannya kekuasaan secara demokratis.",
    catatanKritis: "Demokrasi Pancasila menjamin kedaulatan rakyat, bukan kenyamanan pejabat—selama tidak berisi fitnah personal atau ujaran kebencian SARA.",
    votes: { hak: 58, dilema: 26, kurang: 16 },
  },
  {
    id: "flexing",
    sila: "Paradoks Sila ke-2 & Sila ke-5 (Hak Milik vs Empati Sosial)",
    judul: "Pamer Kekayaan (Flexing) dari Hasil Usaha Legal di Media Sosial",
    opiniSosial: "Dinilai nirempati, tidak patut dicontoh, dan memicu kecemburuan sosial di tengah tingginya angka pengangguran.",
    prinsipPancasila: "Hak milik perorangan yang diperoleh secara sah tidak boleh dirampas dan tetap dilindungi hukum dalam kerangka HAM (Sila ke-2).",
    catatanKritis: "Negara tidak berhak melarang gaya hidup legal warganya, namun secara etika sosial Sila ke-5 mendorong kesederhanaan dan tanggung jawab sosial.",
    votes: { hak: 44, dilema: 35, kurang: 21 },
  },
  {
    id: "advokat",
    sila: "Paradoks Sila ke-2 (Kemanusiaan yang Adil dan Beradab)",
    judul: "Advokat Membela Terdakwa Kasus Korupsi atau Kejahatan Berat",
    opiniSosial: "Kerap dicibir publik sebagai tindakan 'membela orang jahat' dan dianggap melukai rasa keadilan korban.",
    prinsipPancasila: "Diwajibkan oleh Sila ke-2 dan asas praduga tak bersalah agar setiap manusia memperoleh proses peradilan yang adil (due process of law).",
    catatanKritis: "Membela hak hukum terdakwa bukan berarti membenarkan kejahatannya, melainkan mencegah negara bertindak sewenang-wenang tanpa bukti sah.",
    votes: { hak: 63, dilema: 24, kurang: 13 },
  },
  {
    id: "mogok",
    sila: "Paradoks Sila ke-2 & Sila ke-5 (Ketertiban vs Hak Pekerja)",
    judul: "Aksi Mogok Kerja & Demonstrasi Buruh yang Menghambat Aktivitas Publik",
    opiniSosial: "Sering dianggap mengganggu ketertiban umum, menimbulkan kemacetan, dan merugikan aktivitas ekonomi harian.",
    prinsipPancasila: "Merupakan instrumen konstitusional yang sah bagi pekerja untuk memperjuangkan upah layak dan martabat kerja sesuai Sila ke-2 & ke-5.",
    catatanKritis: "Ketika saluran perundingan bipartit buntu, demonstrasi adalah mekanisme koreksi agar relasi pengusaha-buruh tetap manusiawi.",
    votes: { hak: 54, dilema: 31, kurang: 15 },
  },
];

const CONTOH_MANDIRI = [
  "Korupsi dana bantuan sosial di tengah bencana banjir",
  "Mahasiswa membuat poster satire mengkritik kebijakan kampus dan pejabat",
  "Penggusuran kampung adat untuk pembangunan kawasan industri",
];

function analisisTeksBerita(teks) {
  const q = teks.toLowerCase();
  if (/satire|kritik|meme|demo|mogok|flexing|pamer|advokat|pengacara/.test(q)) {
    return {
      status: "ZONA ABU-ABU (PARADOKS SILA)",
      warna: "border-amber-400/60 bg-amber-500/10 text-amber-600 dark:text-amber-300",
      silaUtama: "Sila ke-4 (Kerakyatan) & Sila ke-2 (Kemanusiaan)",
      sosial: "Secara norma kesopanan atau etika publik, tindakan ini sering memicu perdebatan dan dianggap kurang pantas dicontoh.",
      pancasila: "Secara konstitusional, Pancasila melindungi hak warga negara untuk bersuara, memiliki harta sah, dan memperoleh pembelaan hukum yang adil.",
      refleksi: "Batas tegasnya ada pada hukum: selama tidak melanggar hak orang lain, fitnah, atau kekerasan, negara wajib melindunginya meski tidak populer.",
    };
  }
  if (/agama|ibadah|intoleran|minoritas|sara|ujaran kebencian/.test(q)) {
    return {
      status: "PELANGGARAN NILAI PANCASILA",
      warna: "border-rose-400/60 bg-rose-500/10 text-rose-600 dark:text-rose-300",
      silaUtama: "Sila ke-1 (Ketuhanan) & Sila ke-3 (Persatuan Indonesia)",
      sosial: "Memicu segregasi kelompok, rasa tidak aman bagi minoritas, dan merusak harmoni bertetangga.",
      pancasila: "Bertentangan langsung dengan jaminan kemerdekaan beragama (Pasal 29 UUD 1945) dan semangat Bhinneka Tunggal Ika.",
      refleksi: "Persatuan nasional mustahil terwujud jika hak dasar salah satu kelompok warga negara dikorbankan demi tekanan mayoritas.",
    };
  }
  return {
    status: "PELANGGARAN / INDIKASI KETIMPANGAN SILA",
    warna: "border-rose-400/60 bg-rose-500/10 text-rose-600 dark:text-rose-300",
    silaUtama: "Sila ke-5 (Keadilan Sosial) & Sila ke-2 (Kemanusiaan)",
    sosial: "Menimbulkan kerugian publik, memperlebar jurang ketimpangan, dan menurunkan kepercayaan masyarakat terhadap keadilan.",
    pancasila: "Mengingkari amanat keadilan sosial bagi seluruh rakyat Indonesia serta prinsip kemanusiaan yang adil dan beradab.",
    refleksi: "Perlu diaudit siapa pihak yang diuntungkan dan siapa kelompok rentan yang menanggung dampak struktural dari peristiwa ini.",
  };
}

export default function BedahBerita() {
  const [tab, setTab] = useState("pelanggaran");
  const [silaFilter, setSilaFilter] = useState(0);
  const [expandedId, setExpandedId] = useState("tambang");
  const [userVotes, setUserVotes] = useState({});
  const [inputBerita, setInputBerita] = useState("");
  const [hasilMandiri, setHasilMandiri] = useState(null);

  const filteredKasus = silaFilter === 0
    ? KASUS_PELANGGARAN
    : KASUS_PELANGGARAN.filter((k) => k.silaIds.includes(silaFilter));

  const jalankanAnalisis = (teks) => {
    const clean = (teks ?? inputBerita).trim();
    if (!clean) return;
    setInputBerita(clean);
    setHasilMandiri(analisisTeksBerita(clean));
  };

  return (
    <div className="space-y-6">
      {/* Header & Statistik Ringkas */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-merah">Fitur Pancasila &bull; Kajian Kritis</p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">Bedah Berita &amp; Paradoks Sila</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Analisis kasus aktual Indonesia: membedah pelanggaran nilai Pancasila vs zona abu-abu yang justru dilindungi sila.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-navy">
            15 Kasus Terkaji
          </span>
          <span className="rounded-xl border border-sky-400/40 bg-sky-500/10 px-3 py-2 text-sky-700 dark:text-sky-300">
            Sila 5 Paling Kritis (42%)
          </span>
          <span className="rounded-xl border border-amber-400/40 bg-amber-500/10 px-3 py-2 text-amber-700 dark:text-amber-300">
            Skor Dilema: 7.4 / 10
          </span>
        </div>
      </div>

      {/* Navigasi 3 Tab */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 dark:border-slate-700 dark:bg-navy">
        {[
          ["pelanggaran", "1. Bedah Pelanggaran Sila"],
          ["abu", "2. Zona Abu-Abu (Gak Patut Tapi Sah)"],
          ["mandiri", "3. Analisis Berita Mandiri"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              tab === key
                ? "bg-merah text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: PELANGGARAN SILA */}
      {tab === "pelanggaran" && (
        <div className="space-y-5">
          {/* Filter 5 Sila */}
          <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            <button
              onClick={() => setSilaFilter(0)}
              className={`rounded-2xl border p-3 text-left transition ${
                silaFilter === 0
                  ? "border-merah bg-merah/10 ring-2 ring-merah/40"
                  : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-navy"
              }`}
            >
              <p className="text-xs font-bold uppercase text-merah">Semua</p>
              <p className="mt-0.5 text-sm font-semibold">Semua Sila</p>
              <p className="text-xs text-slate-500">{KASUS_PELANGGARAN.length} studi kasus</p>
            </button>
            {SILA_META.map((s) => (
              <button
                key={s.id}
                onClick={() => setSilaFilter(silaFilter === s.id ? 0 : s.id)}
                className={`rounded-2xl border p-3 text-left transition ${
                  silaFilter === s.id
                    ? `${s.color} ring-2 ring-current`
                    : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-navy"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${s.dot}`} />
                  <p className="text-xs font-bold uppercase">{s.short}</p>
                </div>
                <p className="mt-0.5 text-sm font-semibold">{s.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{s.count} kasus</p>
              </button>
            ))}
          </div>

          {/* Daftar Kartu Berita */}
          <div className="space-y-4">
            {filteredKasus.map((k) => {
              const open = expandedId === k.id;
              return (
                <article
                  key={k.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition dark:border-slate-700 dark:bg-navy"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-white/10 dark:text-slate-200">
                        {k.kategori}
                      </span>
                      <span className="rounded-lg border border-rose-400/50 bg-rose-500/10 px-2.5 py-1 text-rose-600 dark:text-rose-300">
                        Skor Pelanggaran: {k.skor}%
                      </span>
                    </div>
                    <button
                      onClick={() => setExpandedId(open ? "" : k.id)}
                      className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-white/10"
                    >
                      {open ? "Tutup Bedah Kritis" : "Buka Bedah Kritis"}
                    </button>
                  </div>

                  <h2 className="mt-3 text-lg font-bold">{k.judul}</h2>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {k.tagSila.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-merah/15 px-3 py-1 text-xs font-semibold text-merah dark:bg-rose-500/20 dark:text-rose-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{k.ringkasan}</p>

                  {/* Meteran Dampak Visual */}
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {k.indikator.map((ind) => (
                      <div key={ind.label} className="rounded-xl bg-slate-50 p-3 dark:bg-white/5">
                        <div className="flex justify-between text-xs font-medium">
                          <span>{ind.label}</span>
                          <span className="font-bold text-rose-600 dark:text-rose-400">{ind.val}%</span>
                        </div>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                          <div className="h-full rounded-full bg-merah" style={{ width: `${ind.val}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {open && (
                    <div className="mt-4 rounded-xl border-l-4 border-merah bg-rose-500/5 p-4 text-sm">
                      <p className="font-bold text-merah dark:text-rose-300">Analisis Kritis &amp; Akar Masalah:</p>
                      <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-200">{k.analisisKritis}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: ZONA ABU-ABU */}
      {tab === "abu" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-amber-400/50 bg-amber-500/10 p-4 text-sm text-amber-900 dark:text-amber-200">
            <strong>Apa itu Zona Abu-Abu?</strong> Fenomena yang secara etika sosial atau budaya sering dianggap <em>&ldquo;tidak patut dicontoh&rdquo;</em>, tetapi dalam kerangka negara hukum Pancasila justru dilindungi sebagai hak warga negara.
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {ZONA_ABU.map((z) => {
              const chosen = userVotes[z.id];
              return (
                <article
                  key={z.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-navy"
                >
                  <div>
                    <span className="inline-block rounded-lg border border-amber-400/50 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
                      {z.sila}
                    </span>
                    <h2 className="mt-2.5 text-lg font-bold">{z.judul}</h2>

                    {/* Perbandingan Kontras 2 Kolom */}
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-rose-300/60 bg-rose-500/5 p-3.5 dark:border-rose-500/30">
                        <p className="text-xs font-bold uppercase text-rose-600 dark:text-rose-400">
                          Opini Sosial / Adab
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {z.opiniSosial}
                        </p>
                      </div>
                      <div className="rounded-xl border border-emerald-300/60 bg-emerald-500/5 p-3.5 dark:border-emerald-500/30">
                        <p className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400">
                          Prinsip Pancasila &amp; Hukum
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {z.prinsipPancasila}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs italic text-slate-600 dark:bg-white/5 dark:text-slate-300">
                      &ldquo;{z.catatanKritis}&rdquo;
                    </p>
                  </div>

                  {/* Voting Interaktif */}
                  <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-700">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Sikapmu terhadap kasus ini:
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-2 text-xs font-semibold">
                      {[
                        ["hak", `Sah Dilindungi (${z.votes.hak + (chosen === "hak" ? 1 : 0)}%)`],
                        ["dilema", `Dilema Etika (${z.votes.dilema + (chosen === "dilema" ? 1 : 0)}%)`],
                        ["kurang", `Kurang Pantas (${z.votes.kurang + (chosen === "kurang" ? 1 : 0)}%)`],
                      ].map(([opt, text]) => (
                        <button
                          key={opt}
                          onClick={() => setUserVotes({ ...userVotes, [z.id]: opt })}
                          className={`rounded-xl border px-2.5 py-2 text-center transition ${
                            chosen === opt
                              ? "border-merah bg-merah text-white"
                              : "border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-white/10"
                          }`}
                        >
                          {text}
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: ANALISIS BERITA MANDIRI */}
      {tab === "mandiri" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-navy">
          <h2 className="text-lg font-bold">Uji Berita Mandiri</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Tempel judul atau cuplikan berita dari media untuk memetakan keterkaitan sila, sudut pandang sosial, dan analisis konstitusionalnya.
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {CONTOH_MANDIRI.map((c) => (
              <button
                key={c}
                onClick={() => jalankanAnalisis(c)}
                className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-white/10"
              >
                Contoh: {c}
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            value={inputBerita}
            onChange={(e) => setInputBerita(e.target.value)}
            placeholder="Ketik atau tempel judul berita di sini (contoh: Korupsi bansos, konflik izin rumah ibadah, atau satire mahasiswa ke pejabat)..."
            className="mt-3 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm outline-none focus:border-biru dark:border-slate-700 dark:bg-[#0d1628]"
          />

          <button
            onClick={() => jalankanAnalisis()}
            className="mt-3 rounded-xl bg-merah px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
          >
            Analisis Keterkaitan Sila
          </button>

          {hasilMandiri && (
            <div className="mt-5 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-white/5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${hasilMandiri.warna}`}>
                  {hasilMandiri.status}
                </span>
                <span className="text-sm font-bold">{hasilMandiri.silaUtama}</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-white p-3.5 dark:bg-navy">
                  <p className="text-xs font-bold uppercase text-slate-500">Kacamata Etika Sosial</p>
                  <p className="mt-1 text-sm">{hasilMandiri.sosial}</p>
                </div>
                <div className="rounded-xl bg-white p-3.5 dark:bg-navy">
                  <p className="text-xs font-bold uppercase text-biru">Kacamata Prinsip Pancasila</p>
                  <p className="mt-1 text-sm">{hasilMandiri.pancasila}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                <strong>Catatan Kritis:</strong> {hasilMandiri.refleksi}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}