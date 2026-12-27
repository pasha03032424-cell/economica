import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Star, History, TrendingUp } from "lucide-react";
import { catalog, categories, byName } from "../utils/catalog.js";
import { pages } from "../utils/navigation.js";
import { getData } from "../services/analytics.js";
import useFavorites from "../hooks/useFavorites.js";
import FavoriteButton from "../components/FavoriteButton.jsx";
import Statistik from "../features/dashboard/Statistik.jsx";

const shortcuts = ["/productivity", "/documents", "/documents?tool=pdf-scanner", "/education", "/quiz", "/ai", "/community"];

function ToolCard({ item }) {
  return (
    <div className="relative">
      <Link to={item.path} className="flex gap-3 h-full rounded-xl p-4 border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:border-biru">
        <span className="grid place-items-center w-9 h-9 shrink-0 rounded-lg bg-merah text-white"><item.icon size={18} /></span>
        <span className="min-w-0 pr-6"><span className="block font-semibold truncate">{item.name}</span><span className="block text-xs text-slate-500 line-clamp-2">{item.desc}</span></span>
      </Link>
      <FavoriteButton path={item.path} name={item.name} className="absolute top-2 right-2" />
    </div>
  );
}
const Section = ({ icon: I, title, empty, items }) => (
  <section className="space-y-3">
    <h2 className="font-bold text-lg flex items-center gap-2"><I size={18} className="text-biru" />{title}</h2>
    {items.length === 0 ? <p className="text-sm text-slate-500">{empty}</p> : <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">{items.map((i) => <ToolCard key={i.path} item={i} />)}</div>}
  </section>
);

export default function Dashboard() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Semua");
  const [favs] = useFavorites();
  const data = getData();

  const recent = useMemo(() => data.recent.map(byName).filter(Boolean).slice(0, 6), [data]);
  const popular = useMemo(() => Object.entries(data.tools).sort((a, b) => b[1] - a[1]).map(([n]) => byName(n)).filter(Boolean).slice(0, 6), [data]);
  const favorites = favs.map((p) => catalog.find((c) => c.path === p)).filter(Boolean);
  const term = q.trim().toLowerCase();
  const filtered = catalog.filter((c) => (cat === "Semua" || c.cat === cat) && (!term || `${c.name} ${c.desc} ${c.cat}`.toLowerCase().includes(term)));
  const searching = Boolean(term) || cat !== "Semua";

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="rounded-2xl bg-navy text-white p-6 sm:p-8 border-b-4 border-cyan-brand">
          <p className="text-sm font-semibold">ECONOMICA · A Multifunctional Digital Platform</p>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-2">Beyond Information. Into Innovation.</h1>
          <p className="mt-3 max-w-2xl text-slate-300" lang="en">ECONOMICA is a multifunctional digital platform that brings technology, economic insights, productivity, education, and digital innovation together in one ecosystem.</p>
        </div>
        <div><h2 className="text-2xl font-extrabold">Dashboard</h2><p className="text-slate-500">Semua tools bisa dipakai langsung tanpa akun. Favorit dan riwayat tersimpan di perangkat ini.</p></div>
        <label className="flex items-center gap-2 max-w-xl rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 focus-within:ring-2 focus-within:ring-biru">
          <Search size={18} className="text-slate-400" />
          <input className="flex-1 min-w-0 bg-transparent py-2.5 outline-none" placeholder="Cari tools, misalnya IPK, PDF, kode" aria-label="Cari tools" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Kategori">
          {["Semua", ...categories].map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`px-3 py-1.5 rounded-lg text-sm ${cat === c ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>{c}</button>)}
        </div>
      </div>

      {searching ? (
        <section className="space-y-3">
          <h2 className="font-bold text-lg">{filtered.length} hasil{cat !== "Semua" ? ` di ${cat}` : ""}</h2>
          {filtered.length === 0 ? <p className="text-sm text-slate-500">Tidak ada tool yang cocok. Coba kata kunci lain atau pilih kategori Semua.</p>
            : <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">{filtered.map((i) => <ToolCard key={i.path} item={i} />)}</div>}
        </section>
      ) : (
        <>
          <section className="space-y-3">
            <h2 className="font-bold text-lg">Pintasan</h2>
            <div className="flex flex-wrap gap-2">{shortcuts.map((p) => { const i = [...pages, ...catalog].find((c) => c.path === p); return i && <Link key={p} to={p} className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm bg-navy text-white hover:bg-biru"><i.icon size={16} />{i.name}</Link>; })}</div>
          </section>
          <Section icon={Star} title="Favorit" items={favorites} empty="Belum ada favorit. Klik ikon bintang pada tool untuk menyimpannya di sini." />
          <Section icon={History} title="Terakhir dipakai" items={recent} empty="Belum ada tools yang dipakai." />
          <Section icon={TrendingUp} title="Paling sering dipakai" items={popular} empty="Muncul setelah Anda memakai beberapa tools." />
          {categories.map((c) => <Section key={c} icon={() => null} title={c} items={catalog.filter((i) => i.cat === c)} empty="" />)}
        </>
      )}
      <Statistik />
    </div>
  );
}
