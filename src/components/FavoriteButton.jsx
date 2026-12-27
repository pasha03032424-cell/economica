import { Star } from "lucide-react";
import useFavorites from "../hooks/useFavorites.js";

export default function FavoriteButton({ path, name, className = "" }) {
  const [favs, toggle] = useFavorites();
  const on = favs.includes(path);
  return (
    <button type="button" onClick={() => toggle(path)} aria-pressed={on} aria-label={on ? `Hapus ${name} dari favorit` : `Tambahkan ${name} ke favorit`}
      className={`p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 ${on ? "text-amber-500" : "text-slate-400"} ${className}`}>
      <Star size={16} fill={on ? "currentColor" : "none"} />
    </button>
  );
}
