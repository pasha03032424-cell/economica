import { useEffect, useState } from "react";
import { ThumbsUp, Flag, UserRound } from "lucide-react";
import Stars from "./Stars.jsx";
import { toggleVote, reportReview } from "../../services/reviews.js";
import { inp, btn, btn2, panel } from "../productivity/ui.js";

const REASONS = ["Spam atau iklan", "Kata kasar atau ujaran kebencian", "Memuat data pribadi", "Lainnya"];
const KEY = "pg-review-reported";
const readReported = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; } };

export default function ReviewItem({ review }) {
  const [vote, setVote] = useState({ voted: review.voted, helpful_count: review.helpful_count });
  // samakan lagi dengan server setiap kali daftar dimuat ulang
  useEffect(() => { setVote({ voted: review.voted, helpful_count: review.helpful_count }); }, [review]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState(REASONS[0]);
  const [detail, setDetail] = useState("");
  const [reported, setReported] = useState(() => readReported().includes(review.id));

  const run = async (fn) => {
    if (busy) return;
    setBusy(true); setError("");
    try { await fn(); } catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  const like = () => run(async () => setVote(await toggleVote(review.id)));
  const report = () => run(async () => {
    await reportReview(review.id, detail.trim() ? `${reason}: ${detail.trim()}` : reason);
    try { localStorage.setItem(KEY, JSON.stringify([...readReported(), review.id].slice(-500))); } catch { /* diblokir */ }
    setReported(true); setOpen(false);
  });

  return (
    <article className={`${panel} !p-4 sm:!p-5 space-y-2`}>
      <header className="flex items-center gap-3">
        <span className="grid place-items-center w-9 h-9 shrink-0 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500"><UserRound size={18} /></span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold">Pengguna Anonim</p>
          <time className="text-xs text-slate-500" dateTime={review.created_at}>{new Date(review.created_at).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}</time>
        </div>
        <Stars value={review.rating} className="text-merah" />
      </header>
      <h3 className="font-bold break-words">{review.title}</h3>
      <p className="text-sm whitespace-pre-wrap break-words">{review.body}</p>
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button onClick={like} disabled={busy} aria-pressed={vote.voted} className={`${btn2} inline-flex items-center gap-1.5 ${vote.voted ? "!bg-biru text-white" : ""}`}>
          <ThumbsUp size={14} fill={vote.voted ? "currentColor" : "none"} />Membantu <span className="tabular-nums">{vote.helpful_count}</span>
        </button>
        <button onClick={() => setOpen(!open)} disabled={reported} aria-expanded={open} className="ml-auto inline-flex items-center gap-1 text-xs text-slate-500 hover:text-merah disabled:hover:text-slate-500">
          <Flag size={13} />{reported ? "Sudah dilaporkan" : "Laporkan"}
        </button>
      </div>
      {open && !reported && (
        <div className="space-y-2 border-t border-slate-200 dark:border-white/10 pt-3">
          <select className={`${inp} dark:!bg-navy-2`} value={reason} onChange={(e) => setReason(e.target.value)} aria-label="Alasan laporan">{REASONS.map((r) => <option key={r}>{r}</option>)}</select>
          <input className={inp} maxLength={200} value={detail} onChange={(e) => setDetail(e.target.value)} placeholder="Keterangan (opsional)" aria-label="Keterangan laporan" />
          <div className="flex gap-2"><button className={btn} onClick={report} disabled={busy}>Kirim laporan</button><button className={btn2} onClick={() => setOpen(false)}>Batal</button></div>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-rose-600">{error}</p>}
    </article>
  );
}
