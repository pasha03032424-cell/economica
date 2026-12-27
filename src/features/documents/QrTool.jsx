import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { download } from "./helpers.js";
import { trackDoc } from "../../services/analytics.js";
import { inp, btn, panel } from "../productivity/ui.js";

const TYPES = ["Teks", "URL", "Telepon", "Kontak"];

// Menyusun isi QR sesuai jenis input
function buildData(type, v) {
  if (type === "Teks") return v.text || "";
  if (type === "URL") { const u = (v.url || "").trim(); return !u ? "" : /^https?:\/\//i.test(u) ? u : `https://${u}`; }
  if (type === "Telepon") return v.tel?.trim() ? `tel:${v.tel.trim()}` : "";
  if (!v.name?.trim()) return "";
  return ["BEGIN:VCARD", "VERSION:3.0", `FN:${v.name}`, v.cphone && `TEL:${v.cphone}`, v.email && `EMAIL:${v.email}`, "END:VCARD"].filter(Boolean).join("\n");
}

export default function QrTool() {
  const canvas = useRef(null);
  const [type, setType] = useState("Teks");
  const [v, setV] = useState({});
  const [size, setSize] = useState(300);
  const [fg, setFg] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const [error, setError] = useState("");
  const data = buildData(type, v);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  useEffect(() => {
    if (!data || !canvas.current) { setError(""); return; }
    QRCode.toCanvas(canvas.current, data, { width: size, margin: 2, color: { dark: fg, light: bg } })
      .then(() => setError("")).catch(() => setError("Isi terlalu panjang untuk QR Code."));
  }, [data, size, fg, bg]);

  return (
    <div className={`${panel} grid md:grid-cols-2 gap-4`}>
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">{TYPES.map((t) => <button key={t} onClick={() => setType(t)} className={`px-3 py-1 rounded-lg text-sm ${t === type ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>{t}</button>)}</div>
        {type === "Teks" && <textarea className={inp} rows={3} placeholder="Teks apa saja" value={v.text || ""} onChange={set("text")} />}
        {type === "URL" && <input className={inp} placeholder="contoh.com" value={v.url || ""} onChange={set("url")} />}
        {type === "Telepon" && <input className={inp} type="tel" placeholder="+62812…" value={v.tel || ""} onChange={set("tel")} />}
        {type === "Kontak" && <><input className={inp} placeholder="Nama" value={v.name || ""} onChange={set("name")} /><input className={inp} placeholder="Telepon" value={v.cphone || ""} onChange={set("cphone")} /><input className={inp} type="email" placeholder="Email" value={v.email || ""} onChange={set("email")} /></>}
        <div className="grid grid-cols-3 gap-2 text-xs text-slate-500">
          <label>Ukuran<select className={inp} value={size} onChange={(e) => setSize(Number(e.target.value))}>{[200, 300, 400, 600].map((s) => <option key={s} value={s}>{s}px</option>)}</select></label>
          <label>Warna QR<input className={`${inp} h-10 p-1`} type="color" value={fg} onChange={(e) => setFg(e.target.value)} /></label>
          <label>Latar<input className={`${inp} h-10 p-1`} type="color" value={bg} onChange={(e) => setBg(e.target.value)} /></label>
        </div>
        <p className="text-xs text-slate-500">Gunakan warna QR yang jauh lebih gelap dari latar agar mudah dipindai.</p>
      </div>
      <div className="text-center space-y-2">
        {data ? <canvas ref={canvas} className="mx-auto max-w-full h-auto rounded-lg" /> : <p className="text-slate-500 py-10">Isi data untuk membuat QR Code.</p>}
        {error && <p className="text-sm text-rose-600" role="alert">{error}</p>}
        {data && !error && <button className={btn} onClick={() => { download(canvas.current.toDataURL("image/png"), "qrcode.png"); trackDoc(); }}>Unduh PNG</button>}
      </div>
    </div>
  );
}
