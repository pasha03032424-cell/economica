import { useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage.js";
import { inp, btn, btn2, panel, uid } from "./ui.js";

const empty = { text: "", cat: "Kuliah", pri: "Sedang", due: "" };
const priColor = { Tinggi: "text-merah", Sedang: "text-amber-500", Rendah: "text-emerald-500" };

export default function Todo() {
  const [items, setItems] = useLocalStorage("pg-todos", []);
  const [f, setF] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("semua");
  const [err, setErr] = useState("");

  const submit = () => {
    if (!f.text.trim()) return setErr("Tulis nama tugas terlebih dahulu.");
    setErr("");
    setItems(editId ? items.map((t) => (t.id === editId ? { ...t, ...f } : t)) : [{ id: uid(), done: false, ...f }, ...items]);
    setF(empty); setEditId(null);
  };
  const shown = items.filter((t) => (status === "semua" || (status === "selesai") === t.done) && `${t.text} ${t.cat}`.toLowerCase().includes(q.toLowerCase()));
  const done = items.filter((t) => t.done).length;
  const today = new Date().toLocaleDateString("sv-SE");

  return (
    <div className={`${panel} space-y-3`}>
      <div className="grid sm:grid-cols-5 gap-2">
        <input className={`${inp} sm:col-span-2`} placeholder="Tugas baru" value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} onKeyDown={(e) => e.key === "Enter" && submit()} />
        <select className={inp} value={f.cat} onChange={(e) => setF({ ...f, cat: e.target.value })}>{["Kuliah", "Pribadi", "Kerja", "Lainnya"].map((c) => <option key={c}>{c}</option>)}</select>
        <select className={inp} value={f.pri} onChange={(e) => setF({ ...f, pri: e.target.value })}>{["Rendah", "Sedang", "Tinggi"].map((c) => <option key={c}>{c}</option>)}</select>
        <input className={inp} type="date" value={f.due} onChange={(e) => setF({ ...f, due: e.target.value })} aria-label="Deadline" />
      </div>
      {err && <p className="text-sm text-rose-600">{err}</p>}
      <div className="flex gap-2"><button className={btn} onClick={submit}>{editId ? "Simpan perubahan" : "Tambah tugas"}</button>
        {editId && <button className={btn2} onClick={() => { setF(empty); setEditId(null); }}>Batal</button>}</div>
      <div className="flex flex-wrap gap-2 items-center">
        <input className={`${inp} max-w-xs`} placeholder="Cari tugas" value={q} onChange={(e) => setQ(e.target.value)} />
        {["semua", "aktif", "selesai"].map((s) => <button key={s} onClick={() => setStatus(s)} className={`px-3 py-1 rounded-lg text-sm capitalize ${s === status ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>{s}</button>)}
        <span className="text-sm text-slate-500 ml-auto">{done} selesai · {items.length - done} belum selesai</span>
      </div>
      <ul className="space-y-2">
        {shown.length === 0 && <li className="text-sm text-slate-500">Tidak ada tugas.</li>}
        {shown.map((t) => (
          <li key={t.id} className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-3">
            <input type="checkbox" checked={t.done} onChange={() => setItems(items.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} aria-label="Selesai" />
            <div className="flex-1 min-w-0"><div className={t.done ? "line-through text-slate-500" : "font-semibold"}>{t.text}</div>
              <div className="text-xs text-slate-500">{t.cat} · <span className={priColor[t.pri]}>{t.pri}</span>{t.due && <span className={!t.done && t.due < today ? "text-merah" : ""}> · tenggat {t.due}</span>}</div></div>
            <button className={btn2} onClick={() => { setF({ text: t.text, cat: t.cat, pri: t.pri, due: t.due }); setEditId(t.id); }}>Edit</button>
            <button className={btn2} onClick={() => setItems(items.filter((x) => x.id !== t.id))}>Hapus</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
