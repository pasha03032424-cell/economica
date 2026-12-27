import { useCallback, useEffect, useState } from "react";
import { Search, RefreshCw, PenLine, ChevronLeft, ChevronRight, Database } from "lucide-react";
import StatsPanel from "./StatsPanel.jsx";
import ReviewForm from "./ReviewForm.jsx";
import ReviewItem from "./ReviewItem.jsx";
import { configError, getStats, listReviews } from "../../services/reviews.js";
import { inp, btn, btn2, panel } from "../productivity/ui.js";

const PAGE_SIZE = 5;
const start = { search: "", rating: null, sort: "terbaru", page: 1 };

// Memuat data dari server; permintaan lama dibatalkan agar hasil tidak tertukar.
function useRemote(loader) {
  const [state, setState] = useState({ data: null, error: "", loading: !configError });
  useEffect(() => {
    if (configError) return;
    const ctrl = new AbortController();
    setState((s) => ({ ...s, error: "", loading: true }));
    loader(ctrl.signal)
      .then((data) => !ctrl.signal.aborted && setState({ data, error: "", loading: false }))
      .catch((e) => !ctrl.signal.aborted && setState({ data: null, error: e.message, loading: false }));
    return () => ctrl.abort();
  }, [loader]);
  return state;
}

export default function ReviewCenter() {
  const [days, setDays] = useState(30);
  const [query, setQuery] = useState(start);
  const [text, setText] = useState("");
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setQuery((q) => (q.search === text.trim() ? q : { ...q, search: text.trim(), page: 1 })), 350);
    return () => clearTimeout(t);
  }, [text]);

  const loadStats = useCallback((signal) => getStats(days, signal), [days, version]);
  const loadList = useCallback((signal) => listReviews({ ...query, pageSize: PAGE_SIZE }, signal), [query, version]);
  const stats = useRemote(loadStats);
  const list = useRemote(loadList);

  const reload = () => setVersion((v) => v + 1);
  const filter = (patch) => setQuery((q) => ({ ...q, page: 1, ...patch }));
  const onSent = () => { setText(""); setQuery(start); reload(); };

  const total = list.data?.total ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const filtered = Boolean(query.search) || query.rating !== null;
  useEffect(() => { if (list.data && query.page > pages) setQuery((q) => ({ ...q, page: pages })); }, [list.data, pages, query.page]);

  return (
    <div className="rv space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">Review Center</h1>
          <p className="text-slate-500 mt-1 max-w-xl">Beri penilaian untuk ECONOMICA tanpa akun. Nama Anda tidak diminta dan tidak ditampilkan.</p>
        </div>
        <div className="flex gap-2">
          <button className={`${btn2} inline-flex items-center gap-2`} onClick={reload} disabled={Boolean(configError)}><RefreshCw size={15} />Muat ulang</button>
          <a href="#tulis-ulasan" className={`${btn} !bg-merah inline-flex items-center gap-2`}><PenLine size={15} />Tulis ulasan</a>
        </div>
      </div>

      {configError ? (
        <div className={`${panel} flex gap-3 !border-amber-500/50`} role="alert">
          <Database className="shrink-0 text-amber-500" />
          <div className="text-sm">
            <p className="font-bold">{configError === "secret" ? "Kunci rahasia terdeteksi" : "Database belum terhubung"}</p>
            <p className="text-slate-500">{configError === "secret"
              ? "VITE_SUPABASE_ANON_KEY berisi kunci rahasia (service_role/secret). Ganti dengan anon/publishable key, lalu buat ulang kunci rahasia tersebut di Supabase."
              : "Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY, jalankan migration 004, lalu build ulang. Ulasan belum bisa dikirim atau ditampilkan."}</p>
          </div>
        </div>
      ) : (
        <StatsPanel stats={stats.data} days={days} onDays={setDays} rating={query.rating} onRating={(rating) => filter({ rating })}
          loading={stats.loading} error={stats.error} onRetry={reload} />
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem] items-start">
        <div className="lg:order-2 lg:sticky lg:top-20"><ReviewForm disabled={Boolean(configError)} onSent={onSent} /></div>

        <section className="space-y-3 min-w-0" aria-label="Daftar ulasan">
          <h2 className="font-bold text-lg">Ulasan pengunjung</h2>
          <div className="flex flex-wrap gap-2">
            <label className="flex-1 min-w-48 flex items-center gap-2 rounded-lg border border-slate-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 focus-within:ring-2 focus-within:ring-biru">
              <Search size={16} className="text-slate-400" />
              <input className="flex-1 min-w-0 bg-transparent py-2 outline-none text-sm" value={text} maxLength={80} onChange={(e) => setText(e.target.value)} placeholder="Cari judul atau isi ulasan" aria-label="Cari ulasan" />
            </label>
            <select className={`${inp} !w-auto text-sm dark:!bg-navy-2`} value={query.rating ?? ""} onChange={(e) => filter({ rating: e.target.value ? Number(e.target.value) : null })} aria-label="Filter rating">
              <option value="">Semua rating</option>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} bintang</option>)}
            </select>
            <select className={`${inp} !w-auto text-sm dark:!bg-navy-2`} value={query.sort} onChange={(e) => filter({ sort: e.target.value })} aria-label="Urutkan">
              <option value="terbaru">Terbaru</option>
              <option value="terlama">Terlama</option>
            </select>
          </div>

          {configError ? <p className={`${panel} text-sm text-slate-500`}>Daftar ulasan tampil setelah database terhubung.</p>
            : list.error ? <div className={`${panel} space-y-2`} role="alert"><p className="text-sm text-rose-600">{list.error}</p><button className={btn2} onClick={reload}>Coba lagi</button></div>
            : !list.data ? <p className={`${panel} text-slate-500`} role="status">Memuat ulasan…</p>
            : total === 0 ? (
              <div className={`${panel} text-center text-sm text-slate-500 space-y-2`}>
                <p>{filtered ? "Tidak ada ulasan yang cocok dengan pencarian atau filter ini." : "Belum ada ulasan. Tulis yang pertama lewat formulir."}</p>
                {filtered && <button className={btn2} onClick={() => { setText(""); setQuery(start); }}>Hapus filter</button>}
              </div>
            ) : (
              <div className={`space-y-3 ${list.loading ? "opacity-60" : ""}`} aria-busy={list.loading}>
                <p className="text-sm text-slate-500" aria-live="polite">{total.toLocaleString("id-ID")} ulasan{filtered ? " cocok" : ""} (semua periode)</p>
                {list.data.items.map((r) => <ReviewItem key={r.id} review={r} />)}
                {pages > 1 && (
                  <nav className="flex items-center justify-between gap-2" aria-label="Halaman ulasan">
                    <button className={`${btn2} inline-flex items-center gap-1`} disabled={query.page <= 1 || list.loading} onClick={() => setQuery((q) => ({ ...q, page: q.page - 1 }))}><ChevronLeft size={15} />Sebelumnya</button>
                    <span className="text-sm text-slate-500">Halaman {query.page} dari {pages}</span>
                    <button className={`${btn2} inline-flex items-center gap-1`} disabled={query.page >= pages || list.loading} onClick={() => setQuery((q) => ({ ...q, page: q.page + 1 }))}>Berikutnya<ChevronRight size={15} /></button>
                  </nav>
                )}
              </div>
            )}
        </section>
      </div>
    </div>
  );
}
