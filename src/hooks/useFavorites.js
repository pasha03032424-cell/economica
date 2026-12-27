import { useSyncExternalStore } from "react";

// Tool favorit disimpan di perangkat ini (LocalStorage) berupa daftar path. Tidak ada data pribadi.
const KEY = "pg-favorites";
const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; } };
let cache = read();
const subs = new Set();

export function toggleFavorite(path) {
  cache = cache.includes(path) ? cache.filter((p) => p !== path) : [...cache, path];
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* penyimpanan diblokir */ }
  subs.forEach((f) => f());
}
export default function useFavorites() {
  const favs = useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => cache);
  return [favs, toggleFavorite];
}
