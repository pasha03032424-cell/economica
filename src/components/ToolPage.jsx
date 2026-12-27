import { useState, useEffect } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { trackTool } from "../services/analytics.js";
import FavoriteButton from "./FavoriteButton.jsx";
import ShareToForum from "./ShareToForum.jsx";

const field = "w-full max-w-sm rounded-lg border border-slate-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-2";

// Halaman daftar tools yang dipakai ulang oleh Productivity dan Documents
export default function ToolPage({ title, tools, forumCat = "Diskusi Umum" }) {
  const [params, setParams] = useSearchParams();
  const base = useLocation().pathname;
  const [q, setQ] = useState("");
  const active = tools.find((t) => t.id === params.get("tool"));
  useEffect(() => { if (active) trackTool(active.name); }, [active]);
  const list = tools.filter((t) => `${t.name} ${t.desc}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 flex-wrap">
        <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-biru"><ArrowLeft size={14} />Dashboard</Link>
        <h1 className="text-3xl font-extrabold">{title}</h1>
        {active && <span className="flex items-center gap-1 text-sm text-slate-500">{active.name}<FavoriteButton path={`${base}?tool=${active.id}`} name={active.name} /></span>}
      </div>
      <div className="flex flex-wrap gap-2">
        {tools.map((t) => (
          <button key={t.id} onClick={() => setParams({ tool: t.id })}
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm ${t.id === active?.id ? "bg-merah text-white" : "bg-slate-100 dark:bg-white/10"}`}>
            <t.icon size={16} />{t.name}</button>
        ))}
      </div>
      {active ? <active.Component /> : (
        <>
          <input className={field} placeholder="Cari tool" value={q} onChange={(e) => setQ(e.target.value)} />
          {list.length === 0 && <p className="text-slate-500">Tool tidak ditemukan.</p>}
          {[...new Set(list.map((t) => t.cat))].map((cat) => (
          <section key={cat ?? "x"} className="space-y-3">{cat && <h2 className="font-bold">{cat}</h2>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {list.filter((t) => t.cat === cat).map((t) => (
              <div key={t.id} className="relative">
                <button onClick={() => setParams({ tool: t.id })} className="w-full h-full text-left rounded-2xl p-5 border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:border-biru transition">
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-merah text-white"><t.icon size={20} /></span>
                  <h3 className="font-bold mt-3 pr-6">{t.name}</h3><p className="text-sm text-slate-500">{t.desc}</p>
                </button>
                <FavoriteButton path={`${base}?tool=${t.id}`} name={t.name} className="absolute top-3 right-3" />
              </div>
            ))}
          </div></section>))}
        </>
      )}
      {active && <ShareToForum title={`Diskusi: ${active.name}`} cat={forumCat} />}
    </div>
  );
}
