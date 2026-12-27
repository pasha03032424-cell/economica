import { useState } from "react";
import { Bookmark } from "lucide-react";
import useLocalStorage from "../../hooks/useLocalStorage.js";
import { inp, panel } from "../productivity/ui.js";
import { materials, CATEGORIES } from "./data.js";

// Daftar materi dengan pencarian, filter kategori, dan bookmark (tersimpan di LocalStorage)
export default function Materi() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Semua");
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(null);
  const [bm, setBm] = useLocalStorage("pg-edu-bookmarks", []);
  const toggle = (id) => setBm(bm.includes(id) ? bm.filter((x) => x !== id) : [...bm, id]);
  const list = materials.filter(([id, c, t, b]) => (cat === "Semua" || c === cat) && (!saved || bm.includes(id)) && `${t} ${b}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 items-center">
        <input className={`${inp} max-w-xs`} placeholder="Cari materi" value={q} onChange={(e) => setQ(e.target.value)} />
        {["Semua", ...CATEGORIES].map((c) => <button key={c} onClick={() => setCat(c)} className={`px-3 py-1 rounded-lg text-sm ${c === cat ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>{c}</button>)}
        <button onClick={() => setSaved(!saved)} className={`px-3 py-1 rounded-lg text-sm ${saved ? "bg-merah text-white" : "bg-slate-100 dark:bg-white/10"}`}>Tersimpan ({bm.length})</button>
      </div>
      {list.length === 0 && <p className="text-slate-500">{saved ? "Belum ada materi yang disimpan." : "Materi tidak ditemukan."}</p>}
      {list.map(([id, c, t, b]) => (
        <article key={id} className={panel}>
          <div className="flex items-start gap-3">
            <button className="flex-1 text-left" onClick={() => setOpen(open === id ? null : id)} aria-expanded={open === id}>
              <span className="text-xs text-biru">{c}</span><h3 className="font-bold">{t}</h3></button>
            <button onClick={() => toggle(id)} aria-label={bm.includes(id) ? "Hapus bookmark" : "Simpan materi"}><Bookmark size={18} className={bm.includes(id) ? "fill-merah text-merah" : "text-slate-400"} /></button>
          </div>
          {open === id && <p className="mt-2 text-sm leading-relaxed">{b}</p>}
        </article>
      ))}
    </div>
  );
}
