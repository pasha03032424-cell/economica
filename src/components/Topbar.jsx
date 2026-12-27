import { PanelLeft, Menu, Moon, Sun, MessageCircle } from "lucide-react";
import GlobalSearch from "./GlobalSearch.jsx";
import useDarkMode from "../hooks/useDarkMode.js";

export default function Topbar({ onToggleCollapse, onOpenMobile }) {
  const [dark, toggleDark] = useDarkMode();
  const btn = "p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10";
  return (
    <header className="sticky top-0 z-20 h-16 flex items-center gap-2 sm:gap-3 px-3 sm:px-4 border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-navy/80 backdrop-blur">
      <button onClick={onOpenMobile} className={`${btn} md:hidden`} aria-label="Buka menu"><Menu size={20} /></button>
      <button onClick={onToggleCollapse} className={`${btn} hidden md:block`} aria-label="Buka/tutup sidebar"><PanelLeft size={20} /></button>
      <div className="flex-1 min-w-0 max-w-xl"><GlobalSearch /></div>
      <a href="https://wa.me/628153067679" target="_blank" rel="noopener noreferrer" aria-label="Kontak Person via WhatsApp"
        className="ml-auto flex items-center gap-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold p-2 sm:px-3">
        <MessageCircle size={18} /><span className="hidden sm:inline">Kontak Person</span>
      </a>
      <button onClick={toggleDark} className={btn} aria-label="Ganti tema">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
    </header>
  );
}
