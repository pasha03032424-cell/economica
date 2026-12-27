import { useState } from "react";
import { ArrowUp, ArrowDown, X } from "lucide-react";
import Dropzone from "./Dropzone.jsx";
import { sizeText, download } from "./helpers.js";
import { toBlob } from "./pdfjs.js";
import { trackDoc } from "../../services/analytics.js";
import { inp, btn, btn2, panel, uid } from "../productivity/ui.js";

const A4 = [595.28, 841.89];
const load = (url) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error("bad")); i.src = url; });

export default function ImageToPdf() {
  const [items, setItems] = useState([]);
  const [size, setSize] = useState("a4");
  const [orient, setOrient] = useState("portrait");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const add = (files) => setItems((l) => [...l, ...files.map((file) => ({ id: uid(), file, url: URL.createObjectURL(file) }))]);
  const move = (i, d) => setItems((l) => { const a = [...l]; [a[i], a[i + d]] = [a[i + d], a[i]]; return a; });
  const make = async () => {
    setBusy(true); setErr("");
    try {
      const { PDFDocument } = await import("pdf-lib");
      const pdf = await PDFDocument.create();
      for (const it of items) {
        let img;
        try { img = await load(it.url); } catch { throw new Error(`${it.file.name} rusak atau bukan gambar yang valid.`); }
        const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight;
        const jpg = /jpe?g$/i.test(it.file.name);
        const ctx = c.getContext("2d"); if (jpg) { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); }
        ctx.drawImage(img, 0, 0);
        const bytes = new Uint8Array(await (await toBlob(c, jpg ? "image/jpeg" : "image/png", 0.92)).arrayBuffer());
        const emb = jpg ? await pdf.embedJpg(bytes) : await pdf.embedPng(bytes);
        const w = c.width * 0.75, h = c.height * 0.75; // piksel → poin
        if (size === "asli") pdf.addPage([w, h]).drawImage(emb, { x: 0, y: 0, width: w, height: h });
        else {
          const [pw, ph] = orient === "portrait" ? A4 : [A4[1], A4[0]], m = 24, s = Math.min((pw - 2 * m) / w, (ph - 2 * m) / h);
          pdf.addPage([pw, ph]).drawImage(emb, { x: (pw - w * s) / 2, y: (ph - h * s) / 2, width: w * s, height: h * s });
        }
      }
      const blob = new Blob([await pdf.save()], { type: "application/pdf" });
      download(URL.createObjectURL(blob), "gambar.pdf"); trackDoc();
    } catch (e) { setErr(e.message.includes("rusak") ? e.message : "Gagal membuat PDF. Coba kurangi jumlah atau ukuran gambar."); }
    finally { setBusy(false); }
  };

  return (
    <div className={`${panel} space-y-3`}>
      <Dropzone accept={[".jpg", ".jpeg", ".png", ".webp"]} multiple onFiles={add} />
      {items.length > 0 && (
        <>
          <ol className="space-y-2">
            {items.map((it, i) => (
              <li key={it.id} className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-2">
                <span className="w-6 text-center text-sm text-slate-500">{i + 1}</span>
                <img src={it.url} alt="" className="w-14 h-14 object-cover rounded" />
                <span className="flex-1 min-w-0 text-sm"><span className="block truncate">{it.file.name}</span><span className="text-xs text-slate-500">{sizeText(it.file.size)}</span></span>
                <button className={btn2} disabled={i === 0} aria-label="Naikkan" onClick={() => move(i, -1)}><ArrowUp size={16} /></button>
                <button className={btn2} disabled={i === items.length - 1} aria-label="Turunkan" onClick={() => move(i, 1)}><ArrowDown size={16} /></button>
                <button className={btn2} aria-label={`Hapus ${it.file.name}`} onClick={() => setItems(items.filter((x) => x.id !== it.id))}><X size={16} /></button>
              </li>
            ))}
          </ol>
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="text-xs text-slate-500">Ukuran kertas<select className={inp} value={size} onChange={(e) => setSize(e.target.value)}><option value="a4">A4</option><option value="asli">Ukuran asli gambar</option></select></label>
            <label className="text-xs text-slate-500">Orientasi<select className={inp} value={orient} disabled={size === "asli"} onChange={(e) => setOrient(e.target.value)}><option value="portrait">Portrait</option><option value="landscape">Landscape</option></select>
              {size === "asli" && <span>Mengikuti bentuk tiap gambar.</span>}</label>
          </div>
          <button className={btn} disabled={busy} onClick={make}>{busy ? "Membuat PDF…" : `Buat dan unduh PDF (${items.length} gambar)`}</button>
        </>
      )}
      {err && <p role="alert" className="text-sm text-rose-600">{err}</p>}
    </div>
  );
}
