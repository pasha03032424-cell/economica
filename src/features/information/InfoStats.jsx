import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import useLocalStorage from "../../hooks/useLocalStorage.js";
import { panel } from "../productivity/ui.js";
import { info, CATEGORIES } from "./data.js";

// Statistik dari data lokal. "Dibaca" = jumlah dibuka di perangkat ini.
export default function InfoStats() {
  const [reads] = useLocalStorage("pg-info-reads", {});
  const perCat = CATEGORIES.map((c) => ({ name: c, jumlah: info.filter((i) => i.kategori === c).length, dibaca: info.filter((i) => i.kategori === c).reduce((a, i) => a + (reads[i.id] || 0), 0) }));
  const latest = [...info].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 3);
  const top = info.filter((i) => reads[i.id]).sort((a, b) => reads[b.id] - reads[a.id]).slice(0, 3);
  const tip = { contentStyle: { background: "#111f47", border: 0, borderRadius: 8, color: "#fff" } };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className={panel}><div className="text-sm text-slate-500">Total informasi</div><b className="text-3xl">{info.length}</b></div>
        <div className={panel}><div className="text-sm text-slate-500">Jumlah kategori</div><b className="text-3xl">{CATEGORIES.length}</b></div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className={panel}><h3 className="font-bold mb-2">Informasi terbaru ditambahkan</h3>{latest.map((i) => <p key={i.id} className="text-sm">{i.judul}</p>)}</div>
        <div className={panel}><h3 className="font-bold mb-2">Paling banyak dibaca (perangkat ini)</h3>
          {top.length === 0 ? <p className="text-sm text-slate-500">Belum ada yang dibuka. Buka beberapa informasi di Pusat Informasi.</p> : top.map((i) => <p key={i.id} className="text-sm">{i.judul} · {reads[i.id]}x</p>)}</div>
      </div>
      <div className={panel}><h3 className="font-bold mb-2">Informasi per kategori</h3>
        <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={perCat}>
          <CartesianGrid strokeDasharray="3 3" stroke="#64748b33" /><XAxis dataKey="name" stroke="#94a3b8" fontSize={11} interval={0} angle={-20} height={60} textAnchor="end" />
          <YAxis allowDecimals={false} stroke="#94a3b8" fontSize={12} width={28} /><Tooltip {...tip} />
          <Bar dataKey="jumlah" name="Jumlah" fill="#3b82f6" radius={4} /><Bar dataKey="dibaca" name="Dibaca" fill="#e11d48" radius={4} /></BarChart></ResponsiveContainer></div></div>
    </div>
  );
}
