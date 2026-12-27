import { useState } from "react";
import { Star, Send, UserRound } from "lucide-react";
import { submitReview } from "../../services/reviews.js";
import { trackActivity } from "../../services/analytics.js";
import { inp, btn, panel } from "../productivity/ui.js";

const LABELS = ["", "Sangat buruk", "Buruk", "Cukup", "Bagus", "Sangat bagus"];
const empty = { rating: 0, title: "", body: "", website: "" };
const len = (s) => [...s.trim()].length;

export default function ReviewForm({ disabled, onSent }) {
  const [form, setForm] = useState(empty);
  const [hover, setHover] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const set = (patch) => { setForm((f) => ({ ...f, ...patch })); setMsg(null); };

  const submit = async (e) => {
    e.preventDefault();
    if (busy || disabled || form.website) return; // website = jebakan bot
    const error = !form.rating ? "Pilih rating 1 sampai 5 bintang."
      : len(form.title) < 3 ? "Judul minimal 3 karakter."
      : len(form.body) < 10 ? "Isi ulasan minimal 10 karakter." : null;
    if (error) return setMsg({ error: true, text: error });
    setBusy(true);
    try {
      const res = await submitReview({ rating: form.rating, title: form.title.trim(), body: form.body.trim() });
      trackActivity("Mengirim ulasan anonim");
      setForm(empty);
      setMsg({ text: res.status === "approved" ? "Ulasan terkirim. Terima kasih!" : "Ulasan terkirim dan menunggu persetujuan moderator." });
      onSent();
    } catch (err) {
      setMsg({ error: true, text: err.message });
    } finally { setBusy(false); }
  };

  const shown = hover || form.rating;
  return (
    <form id="tulis-ulasan" onSubmit={submit} className={`${panel} space-y-3 shadow-sm scroll-mt-20`} noValidate>
      <h2 className="font-bold text-lg">Tulis ulasan</h2>
      <p className="flex items-center gap-2 text-sm text-slate-500"><UserRound size={16} />Dikirim sebagai <b>Pengguna Anonim</b></p>

      <fieldset>
        <legend className="text-sm font-semibold mb-1">Rating</legend>
        <div className="flex items-center" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} onMouseEnter={() => setHover(n)} className="p-1 cursor-pointer rounded-lg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-biru">
              <input type="radio" name="rating" value={n} checked={form.rating === n} onChange={() => set({ rating: n })} className="sr-only" />
              <Star size={28} fill={n <= shown ? "currentColor" : "none"} className={n <= shown ? "text-merah" : "text-slate-400"} />
              <span className="sr-only">{n} bintang</span>
            </label>
          ))}
          <span className="ml-2 text-sm text-slate-500">{LABELS[shown]}</span>
        </div>
      </fieldset>

      <label className="block text-sm font-semibold">Judul
        <input className={`${inp} mt-1 font-normal`} maxLength={80} value={form.title} onChange={(e) => set({ title: e.target.value })} placeholder="Ringkas pengalaman Anda" />
      </label>
      <label className="block text-sm font-semibold">Isi ulasan
        <textarea className={`${inp} mt-1 font-normal`} rows={5} maxLength={1000} value={form.body} onChange={(e) => set({ body: e.target.value })} placeholder="Apa yang membantu? Apa yang perlu diperbaiki?" />
        <span className="flex justify-between gap-2 text-xs font-normal text-slate-500"><span>Jangan tulis nama atau data pribadi.</span><span className="tabular-nums">{form.body.length}/1000</span></span>
      </label>
      <input type="text" name="website" value={form.website} onChange={(e) => set({ website: e.target.value })} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {msg && <p role={msg.error ? "alert" : "status"} className={`text-sm ${msg.error ? "text-rose-600" : "text-emerald-600 dark:text-emerald-400"}`}>{msg.text}</p>}
      <button type="submit" disabled={busy || disabled} className={`${btn} !bg-merah w-full inline-flex justify-center items-center gap-2 !py-2.5`}>
        <Send size={16} />{busy ? "Mengirim…" : "Kirim Ulasan"}
      </button>
    </form>
  );
}
