// Akses Review Center ke Supabase lewat REST (RPC). Tanpa dependency tambahan.
// Hanya kunci publik (anon / publishable) yang boleh ada di frontend.
const BASE = (import.meta.env.VITE_SUPABASE_URL || "").trim().replace(/\/+$/, "");
const KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY || "").trim();

function isSecretKey(k) {
  if (k.startsWith("sb_secret_")) return true;
  try { return JSON.parse(atob(k.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).role === "service_role"; }
  catch { return false; }
}
export const configError = !BASE || !KEY ? "missing" : isSecretKey(KEY) ? "secret" : null;

async function rpc(name, args, signal) {
  if (configError) throw new Error("Review Center belum dikonfigurasi.");
  const headers = { apikey: KEY, "Content-Type": "application/json" };
  if (KEY.startsWith("eyJ")) headers.Authorization = `Bearer ${KEY}`; // kunci anon lama berbentuk JWT
  let res;
  try {
    res = await fetch(`${BASE}/rest/v1/rpc/${name}`, { method: "POST", headers, body: JSON.stringify(args), signal });
  } catch (e) {
    if (e.name === "AbortError") throw e;
    throw new Error("Tidak bisa terhubung ke server. Periksa koneksi internet.");
  }
  const data = await res.json().catch(() => null);
  // P0001 = pesan validasi yang sengaja dibuat di database
  if (!res.ok) throw new Error(data?.code === "P0001" ? data.message : `Server menolak permintaan (${res.status}). Pastikan migration 004 sudah dijalankan.`);
  return data;
}

// ID acak per browser, bukan identitas. Dipakai untuk batas spam dan status "suka".
let memoryId;
export function deviceId() {
  if (memoryId) return memoryId;
  try { memoryId = localStorage.getItem("pg-review-device"); } catch { /* diblokir */ }
  if (!memoryId) {
    memoryId = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
    try { localStorage.setItem("pg-review-device", memoryId); } catch { /* diblokir */ }
  }
  return memoryId;
}

export const getStats = (days, signal) => rpc("review_stats", { p_days: days, p_tz: Intl.DateTimeFormat().resolvedOptions().timeZone }, signal);
export const listReviews = ({ search, rating, sort, page, pageSize }, signal) =>
  rpc("list_reviews", { p_search: search, p_rating: rating, p_sort: sort, p_page: page, p_page_size: pageSize, p_device: deviceId() }, signal);
export const submitReview = ({ rating, title, body }) => rpc("submit_review", { p_rating: rating, p_title: title, p_body: body, p_device: deviceId() });
export const toggleVote = (id) => rpc("toggle_review_vote", { p_review: id, p_device: deviceId() });
export const reportReview = (id, reason) => rpc("report_review", { p_review: id, p_reason: reason });
