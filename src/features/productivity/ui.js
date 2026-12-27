// Gaya bersama untuk semua tools (agar konsisten dan tidak duplikat)
export const inp = "w-full rounded-lg border border-slate-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-2";
export const btn = "px-3 py-2 rounded-lg bg-biru text-white text-sm font-semibold hover:opacity-90 disabled:opacity-40";
export const btn2 = "px-3 py-2 rounded-lg bg-slate-100 dark:bg-white/10 text-sm hover:bg-slate-200 dark:hover:bg-white/20";
export const panel = "rounded-2xl p-5 border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5";
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export const fmt = (n) => String(parseFloat(Number(n).toPrecision(10)));
export async function copyText(t) { try { await navigator.clipboard.writeText(String(t)); return true; } catch { return false; } }
