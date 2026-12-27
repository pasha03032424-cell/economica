import { Link } from "react-router-dom";
import { Hammer } from "lucide-react";

// Ditampilkan untuk halaman yang belum dibangun. Jujur, tanpa tombol palsu.
export default function StagePage({ page }) {
  return (
    <div className="max-w-xl mx-auto text-center py-16">
      <div className="mx-auto w-14 h-14 grid place-items-center rounded-2xl bg-biru/15 text-biru"><page.icon size={28} /></div>
      <h1 className="text-3xl font-extrabold mt-4">{page.name}</h1>
      <p className="text-slate-500 mt-2">{page.desc}</p>
      <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 px-4 py-2 text-sm">
        <Hammer size={16} /> Halaman ini dibangun pada Tahap {page.stage}
      </p>
      <div className="mt-6"><Link to="/" className="text-biru hover:underline">Kembali ke Dashboard</Link></div>
    </div>
  );
}
