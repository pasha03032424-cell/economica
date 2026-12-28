// src/pages/SejarahIndonesia.jsx
import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  AlertTriangle,
  TrendingUp,
  CheckCircle2,
  BarChart3,
  Scale,
  Database,
  Calendar,
  ExternalLink,
  Info,
  ShieldCheck,
  Building2,
  Landmark,
  FileText,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import {
  HERO_INFO,
  PRESIDENTS_DATA,
  CRISES_DATA,
  SECTORS_DATA,
  PROGRAMS_DATA,
  MACRO_HISTORICAL_DATA,
  COMPARISON_SUMMARY,
  DATA_REFERENCES,
} from '../data/sejarahIndonesiaData';

// Komponen Gambar Dokumentasi dengan Fallback Otomatis (tidak pernah broken image)
function DocumentaryImage({ image, heightClass = 'h-48' }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-slate-900 border border-slate-200`}>
      {!imgError && image?.url ? (
        <img
          src={image.url}
          alt={image.caption || 'Dokumentasi Sejarah Indonesia'}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-slate-800 via-emerald-950 to-slate-900 text-white">
          <div className="flex items-center justify-between text-xs text-emerald-300 font-medium">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10">
              <Landmark className="w-3.5 h-3.5" /> ARSIP DOKUMENTASI
            </span>
            <span>{image?.year}</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-white line-clamp-2">{image?.caption}</p>
            <p className="text-xs text-slate-300 mt-1">{image?.source}</p>
          </div>
        </div>
      )}

      {/* Label Tahun & Sumber di Pojok Bawah Gambar */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-3 flex items-end justify-between gap-2">
        <span className="text-[11px] font-medium text-white/95 line-clamp-1">
          {image?.source}
        </span>
        <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-600/90 text-white">
          {image?.year}
        </span>
      </div>
    </div>
  );
}

// Badge Status Program Pemerintah
function ProgramStatusBadge({ status }) {
  const styles = {
    SELESAI: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    BERJALAN: 'bg-blue-100 text-blue-800 border-blue-300',
    DIRENCANAKAN: 'bg-amber-100 text-amber-800 border-amber-300',
    DIHENTIKAN: 'bg-rose-100 text-rose-800 border-rose-300',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${
        styles[status] || 'bg-slate-100 text-slate-700 border-slate-300'
      }`}
    >
      {status}
    </span>
  );
}

export default function SejarahIndonesia() {
  // State navigasi bergaya Quiz & Games Hub:
  // 'hub' | 'president' | 'crises' | 'sectors' | 'programs' | 'charts' | 'compare' | 'references'
  const [activeView, setActiveView] = useState('hub');
  const [selectedPresidentIndex, setSelectedPresidentIndex] = useState(0);

  // State Filter Grafik & Komparasi
  const [startYear, setStartYear] = useState(1960);
  const [endYear, setEndYear] = useState(2026);
  const [kursType, setKursType] = useState('kursRataRata'); // 'kursRataRata' | 'kursAkhirTahun'
  const [programFilter, setProgramFilter] = useState('SEMUA');
  const [compareIds, setCompareIds] = useState(['sby', 'jokowi', 'prabowo']);

  const currentPresident = PRESIDENTS_DATA[selectedPresidentIndex];

  const openPresidentDetail = (idx) => {
    setSelectedPresidentIndex(idx);
    setActiveView('president');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchModuleView = (viewName) => {
    setActiveView(viewName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter data grafik historis berdasarkan rentang tahun
  const filteredMacroData = useMemo(() => {
    return MACRO_HISTORICAL_DATA.filter(
      (item) => item.year >= Number(startYear) && item.year <= Number(endYear)
    );
  }, [startYear, endYear]);

  // Filter program pemerintah berdasarkan status
  const filteredPrograms = useMemo(() => {
    if (programFilter === 'SEMUA') return PROGRAMS_DATA;
    return PROGRAMS_DATA.filter((p) => p.status === programFilter);
  }, [programFilter]);

  // Toggle pilihan presiden pada fitur Bandingkan Era Pemerintahan
  const toggleComparePresident = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 2 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const comparedPresidents = useMemo(() => {
    return COMPARISON_SUMMARY.filter((p) => compareIds.includes(p.id));
  }, [compareIds]);

  const yearOptions = MACRO_HISTORICAL_DATA.map((d) => d.year);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* HERO SECTION */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-6 sm:p-8 shadow-lg border border-emerald-800/40">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-3xl space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Ensiklopedia Sejarah, Ekonomi & Pembangunan Nasional • Pembaruan {HERO_INFO.lastUpdated}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                {HERO_INFO.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {HERO_INFO.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-3 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-emerald-300">8</div>
                <div className="text-[11px] text-slate-300">Era Presiden</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-3 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-amber-300">10</div>
                <div className="text-[11px] text-slate-300">Grafik Historis</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-3 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-sky-300">BPS & BI</div>
                <div className="text-[11px] text-slate-300">Data Terverifikasi</div>
              </div>
            </div>
          </div>
        </div>

        {/* BAR NAVIGASI CEPAT 8 BAGIAN */}
        <div className="flex flex-wrap items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm">
          {[
            { id: 'hub', label: '1. Beranda Sejarah' },
            { id: 'president', label: '2. Timeline Presiden' },
            { id: 'crises', label: '3. Krisis Indonesia' },
            { id: 'sectors', label: '4. Perkembangan Indonesia' },
            { id: 'programs', label: '5. Program Pemerintah' },
            { id: 'charts', label: '6. Statistik dan Grafik' },
            { id: 'compare', label: '7. Perbandingan Pemerintahan' },
            { id: 'references', label: '8. Referensi Data' },
          ].map((nav) => (
            <button
              key={nav.id}
              onClick={() => switchModuleView(nav.id)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeView === nav.id
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {nav.label}
            </button>
          ))}
        </div>

        {/* ===================================================================== */}
        {/* TAMPILAN 1: HUB KARTU PILIHAN (GAYA QUIZ & GAMES)                     */}
        {/* ===================================================================== */}
        {activeView === 'hub' && (
          <div className="space-y-8">
            {/* Grid 8 Kartu Presiden (Setiap Kartu Punya Foto Dokumentasi) */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Pilih Babak Pemerintahan Presiden RI (1945–Sekarang)
                  </h2>
                  <p className="text-sm text-slate-600">
                    Klik salah satu kartu presiden untuk membuka bedah 14 aspek (A–N), foto dokumentasi, dan grafik ekonomi khusus era tersebut.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {PRESIDENTS_DATA.map((pres, index) => (
                  <div
                    key={pres.id}
                    onClick={() => openPresidentDetail(index)}
                    className="group cursor-pointer bg-white rounded-2xl border border-slate-200 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="p-3 pb-0">
                        <DocumentaryImage image={pres.image} heightClass="h-44" />
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                            {pres.babak}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {pres.period}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                          {pres.name}
                        </h3>
                        <p className="text-xs font-medium text-slate-500">{pres.eraTitle}</p>
                        <ul className="space-y-1 pt-1">
                          {pres.highlights.slice(0, 2).map((item, i) => (
                            <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                              <span className="text-emerald-600 font-bold">•</span>
                              <span className="line-clamp-2">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-2">
                      <div className="w-full py-2 px-3 rounded-xl bg-slate-50 group-hover:bg-emerald-700 text-slate-700 group-hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 border border-slate-200 group-hover:border-emerald-700 transition-colors">
                        Lihat Detail & Grafik Era <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Grid 4 Modul Pusat Data & Visualisasi (Setiap Modul Bergambar) */}
            <section className="space-y-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Pusat Eksplorasi Data, Krisis & Perbandingan Era
                </h2>
                <p className="text-sm text-slate-600">
                  Telusuri kronologi krisis nasional, kemajuan lintas sektor, status realisasi program kerja, hingga 10 grafik historis interaktif.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    view: 'crises',
                    title: 'Pusat Data Krisis Indonesia',
                    desc: 'Bedah 9 peristiwa krisis (1966, 1998, 2008, COVID-19, hingga tekanan fiskal terbaru) lengkap dengan kronologi & dampak.',
                    badge: '9 Peristiwa Krisis',
                    accent: 'border-rose-200 hover:border-rose-500 bg-rose-50/30',
                    btnText: 'Buka Analisis Krisis',
                    image: CRISES_DATA[1].image,
                  },
                  {
                    view: 'sectors',
                    title: 'Indonesia yang Terus Berkembang',
                    desc: 'Capaian fisik & data terukur di 6 sektor: Infrastruktur & IKN, Ekonomi, Pendidikan, Kesehatan, Teknologi, dan Sosial.',
                    badge: '6 Sektor Pembangunan',
                    accent: 'border-sky-200 hover:border-sky-500 bg-sky-50/30',
                    btnText: 'Buka Kemajuan Sektor',
                    image: SECTORS_DATA[0].image,
                  },
                  {
                    view: 'programs',
                    title: 'Pusat Program Pemerintah',
                    desc: 'Audit transparan status program dari Repelita, BOS, Dana Desa, hingga Makan Bergizi Gratis (Selesai vs Berjalan vs Direncanakan).',
                    badge: 'Audit Status Program',
                    accent: 'border-amber-200 hover:border-amber-500 bg-amber-50/30',
                    btnText: 'Buka Pusat Program',
                    image: PROGRAMS_DATA[5].image,
                  },
                  {
                    view: 'charts',
                    title: '10 Grafik Historis & Bandingkan Era',
                    desc: 'Dashboard interaktif Kurs Rupiah, PDB, Inflasi, Utang/PDB, Kemiskinan, APBN, serta komparasi antarpresiden.',
                    badge: '10 Grafik + Komparasi',
                    accent: 'border-emerald-200 hover:border-emerald-500 bg-emerald-50/30',
                    btnText: 'Buka Dashboard Grafik',
                    image: SECTORS_DATA[1].image,
                  },
                ].map((mod) => (
                  <div
                    key={mod.view}
                    onClick={() => switchModuleView(mod.view)}
                    className={`cursor-pointer rounded-2xl border p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between bg-white ${mod.accent}`}
                  >
                    <div className="space-y-3">
                      <DocumentaryImage image={mod.image} heightClass="h-32" />
                      <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
                        {mod.badge}
                      </span>
                      <h3 className="text-base font-bold text-slate-900">{mod.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{mod.desc}</p>
                    </div>
                    <div className="pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                        {mod.btnText} <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAMPILAN 2: DETAIL TERSTRUKTUR PER PRESIDEN (14 POIN A–N + GRAFIK ERA) */}
        {/* ===================================================================== */}
        {activeView === 'president' && currentPresident && (
          <div className="space-y-6">
            {/* Top Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <button
                onClick={() => switchModuleView('hub')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Kembali ke Pilihan Babak
              </button>

              <div className="flex items-center gap-2">
                <button
                  disabled={selectedPresidentIndex === 0}
                  onClick={() => setSelectedPresidentIndex((i) => Math.max(0, i - 1))}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold disabled:opacity-40 hover:bg-slate-50"
                >
                  ← Babak Sebelumnya
                </button>
                <span className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-bold">
                  {currentPresident.babak} dari 8
                </span>
                <button
                  disabled={selectedPresidentIndex === PRESIDENTS_DATA.length - 1}
                  onClick={() =>
                    setSelectedPresidentIndex((i) => Math.min(PRESIDENTS_DATA.length - 1, i + 1))
                  }
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold disabled:opacity-40 hover:bg-slate-50"
                >
                  Babak Berikutnya →
                </button>
              </div>
            </div>

            {/* Header Profil Presiden & Foto Dokumentasi */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 space-y-3">
                <DocumentaryImage image={currentPresident.image} heightClass="h-64" />
                <p className="text-xs text-slate-500 italic">{currentPresident.image.caption}</p>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      {currentPresident.babak} • Masa Bakti {currentPresident.period}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                      Wakil Presiden: {currentPresident.vicePresidents}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {currentPresident.name}
                  </h2>
                  <p className="text-sm font-semibold text-emerald-700 mt-0.5">
                    {currentPresident.eraTitle}
                  </p>
                </div>

                {/* 4 Kartu Ringkasan Makro Era */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[11px] font-bold uppercase text-slate-500">
                      Pertumbuhan Ekonomi (PDB)
                    </div>
                    <div className="text-sm font-bold text-slate-900 mt-1">
                      {currentPresident.quickStats.pdbAvg}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[11px] font-bold uppercase text-slate-500">
                      Dinamika Inflasi
                    </div>
                    <div className="text-sm font-bold text-slate-900 mt-1">
                      {currentPresident.quickStats.inflationPeak}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[11px] font-bold uppercase text-slate-500">
                      Nilai Tukar Rupiah (Rp/USD)
                    </div>
                    <div className="text-sm font-bold text-slate-900 mt-1">
                      {currentPresident.quickStats.kursSummary}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[11px] font-bold uppercase text-slate-500">
                      Indikator Kemiskinan
                    </div>
                    <div className="text-sm font-bold text-slate-900 mt-1">
                      {currentPresident.quickStats.povertyNote}
                    </div>
                  </div>
                </div>

                {/* Grafik Khusus Era Presiden Terpilih */}
                <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/30 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-emerald-700" />
                      Grafik Pertumbuhan PDB (%) & Inflasi (%) Era {currentPresident.name}
                    </h3>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-amber-100 text-amber-900">
                      Pin Peristiwa: {currentPresident.chartMeta.eventPin.label}
                    </span>
                  </div>

                  <div className="h-56 w-full bg-white p-2 rounded-lg border border-slate-200">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={currentPresident.eraChart}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: 12 }} />
                        <ReferenceLine
                          x={currentPresident.chartMeta.eventPin.year}
                          stroke="#dc2626"
                          strokeDasharray="4 4"
                        />
                        <Bar
                          dataKey="pdb"
                          name="Pertumbuhan PDB (%)"
                          fill="#047857"
                          radius={[4, 4, 0, 0]}
                        />
                        <Line
                          type="monotone"
                          dataKey="inflasi"
                          name="Inflasi Tahunan (%)"
                          stroke="#d97706"
                          strokeWidth={2.5}
                          dot={{ r: 4 }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Sumber Data: {currentPresident.chartMeta.source}
                  </p>
                </div>
              </div>
            </div>

            {/* 14 POIN EVALUASI TERSTRUKTUR (A–N) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { code: 'A', title: 'Kondisi Indonesia Ketika Awal Pemerintahan', text: currentPresident.sections.A_awal, tone: 'border-slate-200' },
                { code: 'B', title: 'Kondisi Ekonomi dan Keuangan Negara', text: currentPresident.sections.B_ekonomi, tone: 'border-emerald-200' },
                { code: 'C', title: 'Kondisi Nilai Tukar Rupiah terhadap Dolar AS', text: currentPresident.sections.C_kurs, tone: 'border-slate-200' },
                { code: 'D', title: 'Tingkat Inflasi dan Daya Beli Masyarakat', text: currentPresident.sections.D_inflasi, tone: 'border-slate-200' },
                { code: 'E', title: 'Utang Negara dan Kondisi APBN', text: currentPresident.sections.E_utangApbn, tone: 'border-slate-200' },
                { code: 'F', title: 'Pembangunan Infrastruktur', text: currentPresident.sections.F_infrastruktur, tone: 'border-sky-200' },
                { code: 'G', title: 'Perkembangan Pendidikan dan Kesehatan', text: currentPresident.sections.G_pendidikanKesehatan, tone: 'border-sky-200' },
                { code: 'H', title: 'Perkembangan Teknologi dan Industri', text: currentPresident.sections.H_teknologiIndustri, tone: 'border-sky-200' },
                { code: 'I', title: 'Program-Program Unggulan Pemerintah', text: currentPresident.sections.I_programUnggulan, tone: 'border-amber-200' },
                { code: 'J', title: 'Program yang Berhasil Direalisasikan', text: currentPresident.sections.J_programBerhasil, tone: 'border-emerald-300 bg-emerald-50/20' },
                { code: 'K', title: 'Permasalahan, Kontroversi Kebijakan & Kegagalan Terdokumentasi', text: currentPresident.sections.K_kontroversiKegagalan, tone: 'border-rose-300 bg-rose-50/25' },
                { code: 'L', title: 'Krisis Nasional yang Terjadi', text: currentPresident.sections.L_krisisNasional, tone: 'border-rose-200' },
                { code: 'M', title: 'Dampak Kebijakan terhadap Masyarakat', text: currentPresident.sections.M_dampakMasyarakat, tone: 'border-slate-200' },
                { code: 'N', title: 'Kondisi Indonesia Ketika Pemerintahan Berakhir', text: currentPresident.sections.N_kondisiAkhir, tone: 'border-slate-300 bg-slate-50/60' },
              ].map((block) => (
                <div
                  key={block.code}
                  className={`bg-white rounded-xl border p-5 shadow-sm space-y-2 ${block.tone}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                      {block.code}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">{block.title}</h3>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{block.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAMPILAN 3: PUSAT DATA KRISIS INDONESIA                               */}
        {/* ===================================================================== */}
        {activeView === 'crises' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Krisis dan Tantangan Indonesia (1965–Sekarang)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Dokumentasi kronologis penyebab, dampak ekonomi-sosial, kebijakan penanganan, dan pelajaran jangka panjang.
                </p>
              </div>
              <button
                onClick={() => switchModuleView('hub')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800"
              >
                <ArrowLeft className="w-4 h-4" /> Kembali
              </button>
            </div>

            <div className="space-y-6">
              {CRISES_DATA.map((crisis) => (
                <div
                  key={crisis.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                  <div className="lg:col-span-4 space-y-3">
                    <DocumentaryImage image={crisis.image} heightClass="h-52" />
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                      <div className="text-xs font-bold text-rose-800">{crisis.badge}</div>
                      <div className="text-xs text-rose-700 mt-1">
                        <strong>Tahun Kejadian:</strong> {crisis.tahunKejadian}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    <h3 className="text-xl font-extrabold text-slate-900">{crisis.title}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <strong className="text-slate-900 block mb-1">1. Penyebab Utama:</strong>
                        <p className="text-slate-700">{crisis.penyebabUtama}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <strong className="text-slate-900 block mb-1">2. Kondisi Sebelum Krisis:</strong>
                        <p className="text-slate-700">{crisis.kondisiSebelumKrisis}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-200 md:col-span-2">
                        <strong className="text-slate-900 block mb-1">3. Kronologi Peristiwa:</strong>
                        <p className="text-slate-700">{crisis.kronologiPeristiwa}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-rose-50/40 border border-rose-200">
                        <strong className="text-rose-900 block mb-1">4. Dampak terhadap Masyarakat:</strong>
                        <p className="text-slate-700">{crisis.dampakMasyarakat}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-rose-50/40 border border-rose-200">
                        <strong className="text-rose-900 block mb-1">5. Dampak terhadap Ekonomi:</strong>
                        <p className="text-slate-700">{crisis.dampakEkonomi}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-emerald-50/40 border border-emerald-200">
                        <strong className="text-emerald-900 block mb-1">6. Kebijakan Penanganan Pemerintah:</strong>
                        <p className="text-slate-700">{crisis.kebijakanPemerintah}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-sky-50/40 border border-sky-200">
                        <strong className="text-sky-900 block mb-1">7. Hasil & Dampak Jangka Panjang:</strong>
                        <p className="text-slate-700">{crisis.hasilDanDampakJangkaPanjang}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAMPILAN 4: INDONESIA YANG TERUS BERKEMBANG (6 SEKTOR)                */}
        {/* ===================================================================== */}
        {activeView === 'sectors' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Indonesia yang Terus Berkembang (Lintas 6 Sektor Utama)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Perkembangan fisik, ekonomi, pendidikan, kesehatan, teknologi, dan kesejahteraan sosial berbasis data instansi resmi.
                </p>
              </div>
              <button
                onClick={() => switchModuleView('hub')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800"
              >
                <ArrowLeft className="w-4 h-4" /> Kembali
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {SECTORS_DATA.map((sector) => (
                <div
                  key={sector.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <DocumentaryImage image={sector.image} heightClass="h-48" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-extrabold text-emerald-700 uppercase">
                          Sektor {sector.code}
                        </span>
                        <h3 className="text-lg font-extrabold text-slate-900">{sector.title}</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-extrabold text-emerald-700">
                          {sector.headlineMetric}
                        </div>
                        <div className="text-[11px] text-slate-500">{sector.subMetric}</div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {sector.items.map((sub, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1"
                        >
                          <div className="text-xs font-bold text-slate-900">{sub.name}</div>
                          <p className="text-xs text-slate-700 leading-relaxed">{sub.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                    <strong>Sumber Data:</strong> {sector.source}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAMPILAN 5: PUSAT PROGRAM PEMERINTAH                                  */}
        {/* ===================================================================== */}
        {activeView === 'programs' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Pusat Program Pemerintah (Soekarno s/d Prabowo)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Memisahkan secara tegas program yang <strong>Selesai</strong>, <strong>Berjalan</strong>, <strong>Direncanakan</strong>, dan <strong>Dihentikan</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {['SEMUA', 'SELESAI', 'BERJALAN', 'DIRENCANAKAN', 'DIHENTIKAN'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setProgramFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                      programFilter === st
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {st}
                  </button>
                ))}
                <button
                  onClick={() => switchModuleView('hub')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Kembali
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredPrograms.map((prog) => (
                <div
                  key={prog.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                    <div className="sm:col-span-5">
                      <DocumentaryImage image={prog.image} heightClass="h-40" />
                    </div>
                    <div className="sm:col-span-7 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-emerald-700">{prog.president}</span>
                        <ProgramStatusBadge status={prog.status} />
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                        {prog.name}
                      </h3>
                      <div className="text-xs text-slate-500">
                        <strong>Periode Pelaksanaan:</strong> {prog.period}
                      </div>
                      <div className="text-xs text-slate-700">
                        <strong>Tujuan:</strong> {prog.tujuan}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <strong className="text-slate-900 block">Anggaran:</strong>
                      <span className="text-slate-700">{prog.anggaran}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <strong className="text-slate-900 block">Target Penerima Manfaat:</strong>
                      <span className="text-slate-700">{prog.targetPenerima}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-50/40 border border-emerald-200 sm:col-span-2">
                      <strong className="text-emerald-900 block">Capaian yang Dapat Diverifikasi:</strong>
                      <span className="text-slate-700">{prog.capaian}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-rose-50/40 border border-rose-200">
                      <strong className="text-rose-900 block">Kendala & Kritik:</strong>
                      <span className="text-slate-700">{prog.kendalaKritik}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-sky-50/40 border border-sky-200">
                      <strong className="text-sky-900 block">Dampak terhadap Masyarakat:</strong>
                      <span className="text-slate-700">{prog.dampakMasyarakat}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAMPILAN 6: DASHBOARD 10 GRAFIK HISTORIS INTERAKTIF                   */}
        {/* ===================================================================== */}
        {activeView === 'charts' && (
          <div className="space-y-6">
            {/* Filter Rentang Tahun & Jenis Kurs */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Dashboard 10 Grafik & Visualisasi Data Historis Indonesia
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Arahkan kursor atau klik titik grafik untuk melihat angka terverifikasi, catatan peristiwa krisis, dan sumber lembaga.
                  </p>
                </div>
                <button
                  onClick={() => switchModuleView('hub')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800"
                >
                  <ArrowLeft className="w-4 h-4" /> Kembali
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs">
                  <Calendar className="w-4 h-4 text-emerald-700" />
                  <span className="font-bold text-slate-700">Rentang Tahun:</span>
                  <select
                    value={startYear}
                    onChange={(e) => setStartYear(Number(e.target.value))}
                    className="border border-slate-300 rounded-lg px-2.5 py-1.5 font-semibold bg-white"
                  >
                    {yearOptions
                      .filter((y) => y <= endYear)
                      .map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                  </select>
                  <span>s/d</span>
                  <select
                    value={endYear}
                    onChange={(e) => setEndYear(Number(e.target.value))}
                    className="border border-slate-300 rounded-lg px-2.5 py-1.5 font-semibold bg-white"
                  >
                    {yearOptions
                      .filter((y) => y >= startYear)
                      .map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                  </select>
                </div>

                {/* Pemisahan Tegas Kurs Rata-Rata Tahunan vs Kurs Akhir Tahun */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-slate-700">Metodologi Kurs Rp/USD:</span>
                  <button
                    onClick={() => setKursType('kursRataRata')}
                    className={`px-3 py-1.5 rounded-lg font-bold border ${
                      kursType === 'kursRataRata'
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    Kurs Rata-Rata Tahunan
                  </button>
                  <button
                    onClick={() => setKursType('kursAkhirTahun')}
                    className={`px-3 py-1.5 rounded-lg font-bold border ${
                      kursType === 'kursAkhirTahun'
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    Kurs Akhir Tahun
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                <span>
                  <strong>Catatan Metodologi Data:</strong> Angka kurs rata-rata tahunan, kurs akhir tahun, dan kurs puncak tanggal tertentu (seperti puncak Krismon Rp16.650/USD pada 1998 atau Rp16.575/USD pada Maret 2020) dipisahkan secara tegas. Apabila data historis tahun awal belum tersedia secara seragam (mis. pra-1970), grafik menampilkannya sebagai celah kosong tanpa rekayasa angka.
                </span>
              </div>
            </div>

            {/* GRAFIK 1: PERJALANAN NILAI TUKAR RUPIAH TERHADAP DOLAR AS */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    1. Perjalanan Nilai Tukar Rupiah terhadap Dolar AS (Rp / 1 USD)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Menampilkan{' '}
                    <strong>
                      {kursType === 'kursRataRata' ? 'Kurs Rata-Rata Tahunan' : 'Kurs Akhir Tahun'}
                    </strong>{' '}
                    beserta penanda peristiwa Krisis 1998, Krisis Global 2008, dan Pandemi COVID-19 2020.
                  </p>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                  Sumber: Bank Indonesia (SEKI / JISDOR)
                </span>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={filteredMacroData}>
                    <defs>
                      <linearGradient id="kursGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#047857" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#047857" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip
                      formatter={(value) => [`Rp ${Number(value).toLocaleString('id-ID')} / USD`]}
                      labelFormatter={(label, payload) => {
                        const row = payload?.[0]?.payload;
                        return `Tahun ${label} (${row?.president || ''})${
                          row?.kursCatatan ? ` — ${row.kursCatatan}` : ''
                        }`;
                      }}
                    />
                    <ReferenceLine x={1998} stroke="#dc2626" strokeDasharray="3 3" label={{ value: 'Krismon 1998', fontSize: 10, fill: '#dc2626' }} />
                    <ReferenceLine x={2008} stroke="#d97706" strokeDasharray="3 3" label={{ value: 'GFC 2008', fontSize: 10, fill: '#d97706' }} />
                    <ReferenceLine x={2020} stroke="#2563eb" strokeDasharray="3 3" label={{ value: 'COVID-19', fontSize: 10, fill: '#2563eb' }} />
                    <Area
                      type="monotone"
                      dataKey={kursType}
                      name={kursType === 'kursRataRata' ? 'Kurs Rata-Rata Tahunan (Rp)' : 'Kurs Akhir Tahun (Rp)'}
                      stroke="#047857"
                      strokeWidth={2.5}
                      fill="url(#kursGrad)"
                      dot={{ r: 3.5 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* GRID GRAFIK 2 s/d 9 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* GRAFIK 2: PERTUMBUHAN EKONOMI (PDB) */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  2. Grafik Pertumbuhan Ekonomi Indonesia (PDB Tahunan %)
                </h3>
                <p className="text-[11px] text-slate-500">Sumber: BPS & World Bank WDI</p>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={filteredMacroData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v) => [`${v}%`, 'Pertumbuhan PDB']} />
                      <ReferenceLine y={0} stroke="#64748b" />
                      <Bar dataKey="pdbGrowth" name="Pertumbuhan PDB (%)" fill="#059669" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* GRAFIK 3: INFLASI TAHUNAN */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  3. Grafik Inflasi Tahunan Indonesia (IHK %)
                </h3>
                <p className="text-[11px] text-slate-500">Sumber: BPS & Bank Indonesia (Catatan: Puncak 1966 mencapai 635%)</p>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={filteredMacroData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v) => [`${v}%`, 'Inflasi Tahunan']} />
                      <Line type="monotone" dataKey="inflasi" name="Inflasi (%)" stroke="#d97706" strokeWidth={2.5} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* GRAFIK 4: UTANG PEMERINTAH TERHADAP PDB */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  4. Grafik Rasio Utang Pemerintah terhadap PDB (%)
                </h3>
                <p className="text-[11px] text-slate-500">Sumber: Kementerian Keuangan RI & IMF (Data seragam mulai 1970; batas UU: 60%)</p>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={filteredMacroData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v) => (v !== null ? [`${v}% PDB`, 'Rasio Utang'] : ['Data belum tersedia'])} />
                      <ReferenceLine y={60} stroke="#dc2626" strokeDasharray="3 3" label={{ value: 'Batas UU 60%', fontSize: 10, fill: '#dc2626' }} />
                      <Area type="monotone" dataKey="utangPdb" name="Utang / PDB (%)" stroke="#4f46e5" fill="#e0e7ff" strokeWidth={2} connectNulls={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* GRAFIK 5: KEMISKINAN INDONESIA */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  5. Grafik Tingkat Kemiskinan Nasional (% Penduduk)
                </h3>
                <p className="text-[11px] text-slate-500">Sumber: Susenas BPS (Mulai tersedia tahun 1970)</p>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={filteredMacroData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v) => (v !== null ? [`${v}%`, 'Tingkat Kemiskinan'] : ['Data belum tersedia'])} />
                      <Line type="monotone" dataKey="kemiskinan" name="Kemiskinan (%)" stroke="#0284c7" strokeWidth={2.5} dot={{ r: 3 }} connectNulls={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* GRAFIK 6: PENGANGGURAN TERBUKA */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  6. Grafik Tingkat Pengangguran Terbuka / TPT (%)
                </h3>
                <p className="text-[11px] text-slate-500">Sumber: Sakernas BPS (Data seragam tersedia mulai 1984)</p>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={filteredMacroData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v) => (v !== null ? [`${v}%`, 'Pengangguran TPT'] : ['Data belum tersedia'])} />
                      <Bar dataKey="pengangguran" name="Pengangguran TPT (%)" fill="#e11d48" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* GRAFIK 7: REALISASI INVESTASI (PMA & PMDN) */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  7. Grafik Realisasi Investasi PMA & PMDN (Triliun Rp)
                </h3>
                <p className="text-[11px] text-slate-500">Sumber: Kementerian Investasi / BKPM (Seri rupiah terpadu 2008–2026)</p>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={filteredMacroData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v) => (v !== null ? [`Rp ${v} Triliun`, 'Realisasi Investasi'] : ['Data rupiah terpadu belum tersedia'])} />
                      <Area type="monotone" dataKey="investasiTriliun" name="Investasi (Triliun Rp)" stroke="#0d9488" fill="#ccfbf1" strokeWidth={2} connectNulls={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* GRAFIK 8: PEMBANGUNAN INFRASTRUKTUR (JALAN TOL & LISTRIK) */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  8. Grafik Pembangunan Infrastruktur (Jalan Tol km & Listrik MW)
                </h3>
                <p className="text-[11px] text-slate-500">Sumber: BPJT Kementerian PUPR & Ditjen Ketenagalistrikan ESDM</p>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={filteredMacroData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                      <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
                      <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Bar yAxisId="left" dataKey="jalanTolKm" name="Jalan Tol Beroperasi (km)" fill="#1d4ed8" radius={[4, 4, 0, 0]} />
                      <Line yAxisId="right" type="monotone" dataKey="listrikMw" name="Kapasitas Listrik (MW)" stroke="#f59e0b" strokeWidth={2.5} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* GRAFIK 9: BELANJA PEMERINTAH DALAM APBN */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  9. Grafik Realisasi / Pagu Belanja Pemerintah APBN (Triliun Rp)
                </h3>
                <p className="text-[11px] text-slate-500">Sumber: Kementerian Keuangan RI (LKPP & UU APBN)</p>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={filteredMacroData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v) => (v !== null ? [`Rp ${v} Triliun`, 'Belanja APBN'] : ['Data belum tersedia'])} />
                      <Bar dataKey="belanjaApbnTriliun" name="Belanja APBN (Triliun Rp)" fill="#0f172a" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* GRAFIK 10: PERBANDINGAN INDIKATOR ANTARPRESIDEN */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    10. Grafik Perbandingan Indikator Akhir Periode Antarpresiden (PDB, Kemiskinan & Utang/PDB)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Membandingkan posisi indikator makro utama pada akhir masing-masing era pemerintahan (1998–2026).
                  </p>
                </div>
                <button
                  onClick={() => switchModuleView('compare')}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800"
                >
                  Buka Tabel Komparasi Lengkap →
                </button>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { era: 'Soeharto (1996 Pra-Krisis)', pdb: 7.8, kemiskinan: 11.34, utangPdb: 23.9 },
                      { era: 'Habibie (1999)', pdb: 0.79, kemiskinan: 23.43, utangPdb: 85.4 },
                      { era: 'Gus Dur (2000)', pdb: 4.92, kemiskinan: 19.14, utangPdb: 88.7 },
                      { era: 'Megawati (2004)', pdb: 5.03, kemiskinan: 16.66, utangPdb: 56.5 },
                      { era: 'SBY (2014)', pdb: 5.01, kemiskinan: 10.96, utangPdb: 24.7 },
                      { era: 'Jokowi (2024)', pdb: 5.03, kemiskinan: 8.57, utangPdb: 39.8 },
                      { era: 'Prabowo (2026 Berjalan)', pdb: 5.12, kemiskinan: 8.31, utangPdb: 39.2 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="era" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="pdb" name="Pertumbuhan PDB (%)" fill="#059669" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="kemiskinan" name="Kemiskinan (%)" fill="#0284c7" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="utangPdb" name="Utang / PDB (%)" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAMPILAN 7: PERBANDINGAN ANTARPEMERINTAHAN                            */}
        {/* ===================================================================== */}
        {activeView === 'compare' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Bandingkan Era Pemerintahan (Pilih 2 atau Lebih Presiden)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Klik tombol nama presiden di bawah untuk menambah atau mengurangi kolom perbandingan.
                </p>
              </div>
              <button
                onClick={() => switchModuleView('hub')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800"
              >
                <ArrowLeft className="w-4 h-4" /> Kembali
              </button>

              {/* Pemilih Presiden */}
              <div className="w-full flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                {COMPARISON_SUMMARY.map((item) => {
                  const active = compareIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleComparePresident(item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                        active
                          ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Catatan Metodologi Kontekstual */}
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Catatan Metodologi & Objektivitas Sejarah:</strong> Setiap pemerintahan menghadapi kondisi ekonomi global, situasi politik, masa jabatan (dari 1,5 tahun hingga 31 tahun), dan titik awal yang berbeda. Hindari menyimpulkan keberhasilan atau kegagalan seorang presiden hanya dari satu indikator tunggal.
              </div>
            </div>

            {/* Tabel Perbandingan Responsif */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs">
                    <th className="p-4 font-bold w-48">Indikator / Aspek</th>
                    {comparedPresidents.map((p) => (
                      <th key={p.id} className="p-4 font-bold">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {[
                    { key: 'pdb', label: 'Pertumbuhan Ekonomi (PDB)' },
                    { key: 'inflasi', label: 'Tingkat Inflasi' },
                    { key: 'kurs', label: 'Nilai Tukar Rupiah (Rp/USD)' },
                    { key: 'utang', label: 'Utang Pemerintah / PDB' },
                    { key: 'kemiskinan', label: 'Tingkat Kemiskinan' },
                    { key: 'pengangguran', label: 'Tingkat Pengangguran' },
                    { key: 'infrastruktur', label: 'Pembangunan Infrastruktur' },
                    { key: 'investasi', label: 'Iklim & Realisasi Investasi' },
                    { key: 'programUnggulan', label: 'Program Unggulan' },
                    { key: 'tantanganTerbesar', label: 'Tantangan Terbesar' },
                  ].map((row) => (
                    <tr key={row.key} className="hover:bg-slate-50">
                      <td className="p-4 font-bold text-slate-900 bg-slate-50/70">{row.label}</td>
                      {comparedPresidents.map((p) => (
                        <td key={p.id} className="p-4 text-slate-700 align-top leading-relaxed">
                          {p[row.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAMPILAN 8: REFERENSI DATA & VALIDITAS INFORMASI                      */}
        {/* ===================================================================== */}
        {activeView === 'references' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Referensi Data, Validitas Sumber & Metodologi Audit
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Seluruh statistik dan fakta sejarah merujuk pada publikasi lembaga negara dan organisasi internasional kredibel.
                </p>
              </div>
              <button
                onClick={() => switchModuleView('hub')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800"
              >
                <ArrowLeft className="w-4 h-4" /> Kembali
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DATA_REFERENCES.map((ref, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-slate-900">
                        {ref.institution}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-700">
                        {ref.years}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700">{ref.dataset}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{ref.note}</p>
                  </div>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline"
                  >
                    Kunjungi Portal Resmi ({ref.url}) <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FOOTER VALIDITAS & SUMBER DATA */}
        <footer className="bg-white rounded-xl border border-slate-200 p-4 text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <strong>Sumber Data Resmi:</strong> Badan Pusat Statistik (BPS), Bank Indonesia (SEKI/JISDOR), Kementerian Keuangan RI, Bappenas, BPK RI, ANRI, JDIH Pemerintah, World Bank, & IMF.
          </div>
          <div className="font-semibold text-emerald-700 shrink-0">
            ✓ Pembaruan Data Terakhir: {HERO_INFO.lastUpdated}
          </div>
        </footer>
      </div>
    </div>
  );
}