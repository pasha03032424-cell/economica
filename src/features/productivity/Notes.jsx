import { useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage.js";
import { inp, btn, btn2, panel, uid } from "./ui.js";

const when = (t) => new Date(t).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });

// Catatan tersimpan otomatis setiap kali diketik (lewat useLocalStorage)
export default function Notes() {
  const [notes, setNotes] = useLocalStorage("pg-notes", []);
  const [sel, setSel] = useState(null);
  const [q, setQ] = useState("");
  const cur = notes.find((n) => n.id === sel);
  const upd = (patch) => setNotes(notes.map((n) => (n.id === sel ? { ...n, ...patch, updated: Date.now() } : n)));
  const list = notes.filter((n) => `${n.title} ${n.body}`.toLowerCase().includes(q.toLowerCase())).sort((a, b) => b.pin - a.pin || b.updated - a.updated);
  const add = () => { const n = { id: uid(), title: "", body: "", pin: false, created: Date.now(), updated: Date.now() }; setNotes([n, ...notes]); setSel(n.id); };

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className={`${panel} space-y-2`}>
        <button className={`${btn} w-full`} onClick={add}>Catatan baru</button>
        <input className={inp} placeholder="Cari catatan" value={q} onChange={(e) => setQ(e.target.value)} />
        <ul className="space-y-1 max-h-96 overflow-y-auto">
          {list.length === 0 && <li className="text-sm text-slate-500">Belum ada catatan.</li>}
          {list.map((n) => (
            <li key={n.id}><button onClick={() => setSel(n.id)} className={`w-full text-left rounded-lg px-3 py-2 ${n.id === sel ? "bg-biru/15" : "hover:bg-slate-100 dark:hover:bg-white/10"}`}>
              <div className="font-semibold truncate">{n.pin && "📌 "}{n.title || "Tanpa judul"}</div>
              <div className="text-xs text-slate-500 truncate">{n.body || "Kosong"}</div></button></li>
          ))}
        </ul>
      </div>
      <div className={`${panel} md:col-span-2 space-y-2`}>
        {!cur ? <p className="text-slate-500">Pilih atau buat catatan.</p> : (<>
          <input className={`${inp} font-bold`} placeholder="Judul" value={cur.title} onChange={(e) => upd({ title: e.target.value })} />
          <textarea className={inp} rows={10} placeholder="Isi catatan" value={cur.body} onChange={(e) => upd({ body: e.target.value })} />
          <div className="flex flex-wrap gap-2 items-center">
            <button className={btn2} onClick={() => upd({ pin: !cur.pin })}>{cur.pin ? "Lepas pin" : "Pin catatan"}</button>
            <button className={btn2} onClick={() => { if (confirm("Hapus catatan ini?")) { setNotes(notes.filter((n) => n.id !== sel)); setSel(null); } }}>Hapus</button>
            <span className="text-xs text-slate-500 ml-auto">Dibuat {when(cur.created)} · diubah {when(cur.updated)} · tersimpan otomatis</span>
          </div></>)}
      </div>
    </div>
  );
}
