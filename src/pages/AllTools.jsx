import { Link } from "react-router-dom";
import { productivityTools } from "../features/productivity/index.js";
import { documentTools } from "../features/documents/index.js";

// Daftar semua tools yang sudah tersedia. Kelompok baru ditambah tiap tahap.
export default function AllTools() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-extrabold">All Tools</h1>
      <h2 className="font-bold text-slate-500">Productivity</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {productivityTools.map((t) => (
          <Link key={t.id} to={`/productivity?tool=${t.id}`} className="flex items-center gap-3 rounded-xl p-4 border border-slate-200 dark:border-white/10 hover:border-biru">
            <t.icon size={20} className="text-biru" /><div><div className="font-semibold">{t.name}</div><div className="text-xs text-slate-500">{t.desc}</div></div>
          </Link>
        ))}
      </div>
      <h2 className="font-bold text-slate-500">Document Tools</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {documentTools.map((t) => (
          <Link key={t.id} to={`/documents?tool=${t.id}`} className="flex items-center gap-3 rounded-xl p-4 border border-slate-200 dark:border-white/10 hover:border-biru">
            <t.icon size={20} className="text-biru" /><div><div className="font-semibold">{t.name}</div><div className="text-xs text-slate-500">{t.desc}</div></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
