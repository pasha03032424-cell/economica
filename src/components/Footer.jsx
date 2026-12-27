import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/10 px-4 py-6 text-sm text-slate-500">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-3 justify-between">
        <p>© 2026 ECONOMICA. Dibuat oleh Pasha Al Farizi Harahap, TRPL 1A Politeknik Negeri Medan.</p>
        <nav className="flex gap-4"><Link to="/about" className="hover:underline">Tentang</Link><Link to="/contact" className="hover:underline">Kontak</Link></nav>
      </div>
    </footer>
  );
}
