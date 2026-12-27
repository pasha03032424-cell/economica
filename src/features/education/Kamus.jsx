import { useState } from "react";
import { inp, panel } from "../productivity/ui.js";
import { glossary } from "./data.js";

export default function Kamus() {
  const [q, setQ] = useState("");
  const list = glossary.filter(([t, d]) => `${t} ${d}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="space-y-3">
      <input className={`${inp} max-w-xs`} placeholder="Cari istilah" value={q} onChange={(e) => setQ(e.target.value)} />
      <dl className={`${panel} space-y-3`}>
        {list.length === 0 && <p className="text-slate-500">Istilah tidak ditemukan.</p>}
        {list.map(([t, d]) => <div key={t}><dt className="font-bold">{t}</dt><dd className="text-sm text-slate-600 dark:text-slate-300">{d}</dd></div>)}
      </dl>
    </div>
  );
}
