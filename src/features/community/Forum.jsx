import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Heart, MessageCircle, Trash2, Plus, Send } from "lucide-react";
import useLocalStorage from "../../hooks/useLocalStorage.js";
import { trackActivity } from "../../services/analytics.js";
import { inp, btn, btn2, panel, uid } from "../productivity/ui.js";

export const FORUM_CATEGORIES = ["Diskusi Umum", "Tanya Jawab", "Pancasila & Kewarganegaraan", "Produktivitas", "Informasi Publik", "Aspirasi"];
const MAX_POSTS = 200;

// Waktu relatif, contoh "5 menit lalu"
function ago(t) {
  const s = Math.floor((Date.now() - t) / 1000);
  if (s < 60) return "baru saja";
  const m = Math.floor(s / 60); if (m < 60) return `${m} menit lalu`;
  const h = Math.floor(m / 60); if (h < 24) return `${h} jam lalu`;
  const d = Math.floor(h / 24); return d < 30 ? `${d} hari lalu` : new Date(t).toLocaleDateString("id-ID");
}
const exact = (t) => new Date(t).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
const emptyForm = { title: "", body: "", cat: FORUM_CATEGORIES[0] };

export default function Forum() {
  const [posts, setPosts] = useLocalStorage("pg-forum-posts", []);
  // Profil anonim per perangkat: id acak dipakai untuk menandai "milik sendiri"
  const [me, setMe] = useLocalStorage("pg-forum-profile", { id: uid(), name: "" });
  const [params, setParams] = useSearchParams();
  const [composer, setComposer] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Semua");
  const [sort, setSort] = useState("terbaru");
  const [openC, setOpenC] = useState({});
  const [drafts, setDrafts] = useState({});

  // Terima isi awal dari halaman lain (tombol "Diskusikan di Forum")
  useEffect(() => {
    if (params.get("new")) {
      const c = params.get("cat");
      setForm({ title: params.get("title") || "", body: params.get("body") || "", cat: FORUM_CATEGORIES.includes(c) ? c : FORUM_CATEGORIES[0] });
      setComposer(true); setParams({}, { replace: true });
    }
  }, [params, setParams]);

  const name = me.name.trim() || "Anonim";
  const submit = () => {
    const title = form.title.trim(), body = form.body.trim();
    if (title.length < 3) return setErr("Judul minimal 3 karakter.");
    if (body.length < 5) return setErr("Isi postingan minimal 5 karakter.");
    setPosts([{ id: uid(), authorId: me.id, name, title, body, cat: form.cat, t: Date.now(), likes: [], comments: [] }, ...posts].slice(0, MAX_POSTS));
    trackActivity("Membuat postingan forum");
    setForm(emptyForm); setErr(""); setComposer(false);
  };
  const patch = (id, fn) => setPosts(posts.map((p) => (p.id === id ? fn(p) : p)));
  const like = (id) => patch(id, (p) => ({ ...p, likes: p.likes.includes(me.id) ? p.likes.filter((x) => x !== me.id) : [...p.likes, me.id] }));
  const comment = (id) => {
    const text = (drafts[id] || "").trim();
    if (!text) return;
    patch(id, (p) => ({ ...p, comments: [...p.comments, { id: uid(), authorId: me.id, name, text, t: Date.now() }] }));
    setDrafts({ ...drafts, [id]: "" }); trackActivity("Berkomentar di forum");
  };

  const list = posts
    .filter((p) => (cat === "Semua" || p.cat === cat) && `${p.title} ${p.body} ${p.name}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "populer" ? b.likes.length + b.comments.length - (a.likes.length + a.comments.length) : b.t - a.t));

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 flex-wrap">
        <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-biru"><ArrowLeft size={14} />Dashboard</Link>
        <h1 className="text-3xl font-extrabold flex-1">Community</h1>
        <button className={btn} onClick={() => setComposer(!composer)}><Plus size={16} className="inline mr-1" />Buat postingan</button>
      </div>
      <p className="text-sm rounded-xl px-4 py-3 bg-biru/10 text-biru">Forum lokal: postingan, like, dan komentar hanya tersimpan di browser perangkat ini dan tidak terlihat pengguna lain. Forum bersama butuh database (Tahap 8). Jangan menulis data pribadi.</p>

      {composer && (
        <div className={`${panel} space-y-2 page-enter`}>
          <div className="grid sm:grid-cols-2 gap-2">
            <input className={inp} placeholder="Nama tampilan (opsional)" maxLength={30} value={me.name} onChange={(e) => setMe({ ...me, name: e.target.value })} />
            <select className={inp} value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })}>{FORUM_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          </div>
          <input className={inp} placeholder="Judul" maxLength={120} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <textarea className={inp} rows={5} placeholder="Tulis isi postingan" maxLength={2000} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          {err && <p className="text-sm text-rose-600" role="alert">{err}</p>}
          <div className="flex gap-2"><button className={btn} onClick={submit}>Kirim postingan</button><button className={btn2} onClick={() => { setComposer(false); setErr(""); }}>Batal</button></div>
        </div>
      )}

      <div className="flex flex-wrap gap-2 items-center">
        <input className={`${inp} max-w-xs`} placeholder="Cari postingan" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className={`${inp} w-auto`} value={sort} onChange={(e) => setSort(e.target.value)}><option value="terbaru">Terbaru</option><option value="populer">Terpopuler</option></select>
      </div>
      <div className="flex flex-wrap gap-2">{["Semua", ...FORUM_CATEGORIES].map((c) => <button key={c} onClick={() => setCat(c)} className={`px-3 py-1 rounded-lg text-sm ${c === cat ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>{c}</button>)}</div>

      {list.length === 0 && (
        <div className={`${panel} text-center text-slate-500 space-y-2`}>
          <p>{posts.length === 0 ? "Belum ada postingan. Jadilah yang pertama memulai diskusi." : "Tidak ada postingan yang cocok dengan pencarian atau kategori ini."}</p>
          {posts.length === 0 && <button className={btn} onClick={() => setComposer(true)}>Buat postingan pertama</button>}
        </div>
      )}

      {list.map((p) => (
        <article key={p.id} className={`${panel} space-y-2`}>
          <div className="flex items-start gap-2">
            <div className="flex-1 min-w-0"><span className="text-xs text-biru">{p.cat}</span><h2 className="font-bold text-lg break-words">{p.title}</h2>
              <p className="text-xs text-slate-500">{p.name}{p.authorId === me.id && " (Anda)"} · <time title={exact(p.t)}>{ago(p.t)}</time></p></div>
            {p.authorId === me.id && <button className={btn2} aria-label="Hapus postingan" onClick={() => { if (confirm("Hapus postingan ini?")) setPosts(posts.filter((x) => x.id !== p.id)); }}><Trash2 size={16} /></button>}
          </div>
          <p className="whitespace-pre-wrap break-words text-sm">{p.body}</p>
          <div className="flex gap-4 text-sm">
            <button onClick={() => like(p.id)} className="inline-flex items-center gap-1" aria-pressed={p.likes.includes(me.id)}><Heart size={16} className={p.likes.includes(me.id) ? "fill-merah text-merah" : "text-slate-400"} />{p.likes.length}</button>
            <button onClick={() => setOpenC({ ...openC, [p.id]: !openC[p.id] })} className="inline-flex items-center gap-1 text-slate-500"><MessageCircle size={16} />{p.comments.length} komentar</button>
          </div>
          {openC[p.id] && (
            <div className="space-y-2 border-t border-slate-200 dark:border-white/10 pt-2">
              {p.comments.length === 0 && <p className="text-sm text-slate-500">Belum ada komentar.</p>}
              {p.comments.map((c) => (
                <div key={c.id} className="text-sm flex gap-2"><div className="flex-1"><b>{c.name}{c.authorId === me.id && " (Anda)"}</b> <span className="text-xs text-slate-500" title={exact(c.t)}>{ago(c.t)}</span><p className="whitespace-pre-wrap break-words">{c.text}</p></div>
                  {c.authorId === me.id && <button aria-label="Hapus komentar" className="text-slate-400" onClick={() => patch(p.id, (x) => ({ ...x, comments: x.comments.filter((k) => k.id !== c.id) }))}><Trash2 size={14} /></button>}</div>
              ))}
              <div className="flex gap-2"><input className={inp} maxLength={500} placeholder="Tulis komentar" value={drafts[p.id] || ""} onChange={(e) => setDrafts({ ...drafts, [p.id]: e.target.value })} onKeyDown={(e) => e.key === "Enter" && comment(p.id)} />
                <button className={btn} aria-label="Kirim komentar" disabled={!(drafts[p.id] || "").trim()} onClick={() => comment(p.id)}><Send size={16} /></button></div>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
