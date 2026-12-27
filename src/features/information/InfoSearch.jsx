import { useState } from "react";
import { ExternalLink, ArrowLeft } from "lucide-react";
import useLocalStorage from "../../hooks/useLocalStorage.js";
import { inp, btn, btn2, panel } from "../productivity/ui.js";
import { info, CATEGORIES } from "./data.js";

const fmtDate = (d) => new Date(d).toLocaleDateString("id-ID", { dateStyle: "long" });

export default function InfoSearch() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Semua");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState("terbaru");
  const [openId, setOpenId] = useState(null);
  const [reads, setReads] = useLocalStorage("pg-info-reads", {});

  const open = (id) => { setReads({ ...reads, [id]: (reads[id] || 0) + 1 }); setOpenId(id); };
  const item = info.find((i) => i.id === openId);

  if (item) return (
    <article className={`${panel} space-y-3`}>
      <button className="inline-flex items-center gap-1 text-sm text-biru" onClick={() => setOpenId(null)}><ArrowLeft size={14} />Kembali</button>
      <p className="text-xs text-biru">{item.kategori} · ditambahkan {fmtDate(item.tanggal)}</p>
      <h2 className="text-2xl font-bold">{item.judul}</h2>
      <p>{item.ringkasan}</p><p className="text-slate-600 dark:text-slate-300">{item.isi}</p>
      <a className={`${btn} inline-flex items-center gap-2`} href={item.url} target="_blank" rel="noopener noreferrer">Buka {item.sumber} <ExternalLink size={14} /></a>
      <p className="text-xs text-slate-500">Tanggal di atas adalah tanggal entri ini ditambahkan, bukan tanggal pengumuman. Selalu verifikasi jadwal dan persyaratan di situs sumber.</p>
    </article>
  );

  const list = info
    .filter((i) => (cat === "Semua" || i.kategori === cat) && (!from || i.tanggal >= from) && (!to || i.tanggal <= to) && `${i.judul} ${i.ringkasan} ${i.sumber}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => sort === "terbaru" ? b.tanggal.localeCompare(a.tanggal) : sort === "dibaca" ? (reads[b.id] || 0) - (reads[a.id] || 0) : a.judul.localeCompare(b.judul));

  return (
    <div className="space-y-3">
      <p className="text-sm rounded-xl px-4 py-3 bg-biru/10 text-biru">Berisi panduan dan tautan ke sumber resmi. Pengumuman, jadwal, dan lowongan tidak disalin di sini; cek langsung di situs sumbernya.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2">
        <input className={`${inp} lg:col-span-2`} placeholder="Cari informasi" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className={inp} value={cat} onChange={(e) => setCat(e.target.value)}>{["Semua", ...CATEGORIES].map((c) => <option key={c}>{c}</option>)}</select>
        <select className={inp} value={sort} onChange={(e) => setSort(e.target.value)}><option value="terbaru">Terbaru</option><option value="dibaca">Paling banyak dibaca</option><option value="judul">Judul A–Z</option></select>
        <div className="flex gap-1"><input className={inp} type="date" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Dari tanggal" /><input className={inp} type="date" value={to} onChange={(e) => setTo(e.target.value)} aria-label="Sampai tanggal" /></div>
      </div>
      {(q || cat !== "Semua" || from || to) && <button className={btn2} onClick={() => { setQ(""); setCat("Semua"); setFrom(""); setTo(""); }}>Reset filter</button>}
      <p className="text-sm text-slate-500">{list.length} informasi</p>
      {list.length === 0 && <div className={`${panel} text-center text-slate-500`}>Tidak ada informasi yang cocok. Ubah kata kunci atau filter.</div>}
      <div className="grid sm:grid-cols-2 gap-3">
        {list.map((i) => (
          <button key={i.id} onClick={() => open(i.id)} className="text-left rounded-2xl p-4 border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:border-biru transition">
            <span className="text-xs text-biru">{i.kategori}</span><h3 className="font-bold">{i.judul}</h3><p className="text-sm text-slate-500">{i.ringkasan}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
