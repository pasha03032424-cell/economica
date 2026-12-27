import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { searchPages } from "../utils/navigation.js";

// Pencarian global dengan autocomplete. Enter = buka hasil pertama.
export default function GlobalSearch({ big = false }) {
  const [query, setQuery] = useState("");
  const [focus, setFocus] = useState(false);
  const navigate = useNavigate();
  const results = searchPages(query);
  const [active, setActive] = useState(0);

  const go = (path) => { setQuery(""); navigate(path); };

  return (
    <div className="relative w-full">
      <label className={`flex items-center gap-2 focus-within:ring-2 focus-within:ring-biru rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 ${big ? "py-3" : "py-2"}`}>
        <Search size={18} className="text-slate-400" />
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          onFocus={() => setFocus(true)}
          onBlur={() => setTimeout(() => setFocus(false), 150)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setQuery("");
            if (!results.length) return;
            if (e.key === "Enter") go(results[active].path);
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setActive((active + (e.key === "ArrowDown" ? 1 : results.length - 1)) % results.length);
            }
          }}
          placeholder="Cari tools, materi, atau halaman…"
          className="flex-1 min-w-0 bg-transparent outline-none text-sm"
          aria-label="Pencarian global"
        />
      </label>
      {focus && query.trim() && (
        <ul className="absolute z-30 mt-2 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-2 shadow-xl overflow-hidden">
          {results.length === 0 && <li className="px-4 py-3 text-sm text-slate-500">Tidak ada hasil untuk "{query}". Coba kata lain, misalnya "pdf".</li>}
          {results.map((p, i) => (
            <li key={p.path}>
              <button onClick={() => go(p.path)} onMouseDown={(e) => e.preventDefault()} className={`w-full text-left flex items-center gap-3 px-4 py-2 hover:bg-slate-100 dark:hover:bg-white/10 ${i === active ? "bg-slate-100 dark:bg-white/10" : ""}`}>
                <p.icon size={16} className="text-biru" />
                <span className="text-sm font-semibold">{p.name}</span>
                <span className="text-xs text-slate-500 truncate">{p.desc}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
