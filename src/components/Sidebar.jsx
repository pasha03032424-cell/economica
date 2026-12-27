import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { pages } from "../utils/navigation.js";
import Logo from "./Logo.jsx";

// Sidebar: lebar penuh saat terbuka, ikon saja saat tertutup.
// Di HP tampil sebagai panel geser (mobileOpen).
export default function Sidebar({ collapsed, mobileOpen, onClose }) {
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);
  const visible = pages;
  const groups = [...new Set(visible.map((p) => p.group))];
  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={onClose} />}
      <aside
        className={`fixed md:sticky top-0 z-40 h-dvh shrink-0 overflow-y-auto bg-navy text-slate-200 border-r border-white/10 transition-all duration-200
        ${collapsed ? "md:w-20" : "md:w-64"} w-64 ${mobileOpen ? "left-0" : "-left-64 max-md:invisible"} md:left-0`}
      >
        <div className="h-16 flex items-center px-5"><Logo small={collapsed} /></div>
        <nav className="px-3 pb-6 space-y-4">
          {groups.map((g) => (
            <div key={g}>
              <p className={`px-3 mb-1 text-xs text-slate-400 ${collapsed ? "md:hidden" : ""}`}>{g}</p>
              {visible.filter((p) => p.group === g).map((p) => (
                <NavLink
                  key={p.path} to={p.path} end onClick={onClose} title={p.name}
                  className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive ? "bg-merah text-white font-semibold" : "hover:bg-white/10"}`}
                >
                  <p.icon size={18} className="shrink-0" />
                  <span className={collapsed ? "md:sr-only" : ""}>{p.name}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
