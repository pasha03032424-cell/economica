// Kartu statistik. value=null berarti belum tersedia (ditampilkan "—" + alasan).
export default function StatCard({ icon: Icon, label, value, note }) {
  return (
    <div className="rounded-2xl p-4 border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 transition">
      <div className="flex items-center gap-2 text-slate-500 text-sm"><Icon size={16} className="text-biru" />{label}</div>
      <div className="text-3xl font-black mt-1">{value ?? "—"}</div>
      <div className="text-xs text-slate-500">{note}</div>
    </div>
  );
}
