import { ExternalLink } from "lucide-react";
import { officialLinks } from "./data.js";

export default function Sumber() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-500">Tautan di bawah mengarah ke situs resmi pemerintah. Pastikan alamat berakhiran .go.id sebelum memasukkan data pribadi.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {officialLinks.map(([n, u, d]) => (
          <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="rounded-2xl p-4 border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:border-biru transition">
            <div className="flex justify-between font-bold">{n}<ExternalLink size={14} className="text-biru" /></div>
            <p className="text-sm text-slate-500">{d}</p><p className="text-xs text-slate-400 truncate">{u}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
