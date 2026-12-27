import { useState } from "react";
import Dropzone from "./Dropzone.jsx";
import { sizeText, download, baseName } from "./helpers.js";
import { openPdf, renderToCanvas, toBlob } from "./pdfjs.js";
import { trackDoc } from "../../services/analytics.js";
import { inp, btn, btn2, panel } from "../productivity/ui.js";

const DPI = { 72: 1, 150: 2.08, 300: 4.17 };

export default function PdfToImage() {
  const [file, setFile] = useState(null);
  const [fmt, setFmt] = useState("png");
  const [dpi, setDpi] = useState(150);
  const [quality, setQuality] = useState(0.9);
  const [res, setRes] = useState([]);
  const [prog, setProg] = useState("");
  const [err, setErr] = useState("");
  const busy = Boolean(prog);

  const run = async () => {
    setErr(""); setRes([]);
    try {
      const pdf = await openPdf(file); const out = [];
      for (let n = 1; n <= pdf.numPages; n++) {
        setProg(`Mengubah halaman ${n} dari ${pdf.numPages}…`);
        const c = await renderToCanvas(pdf, n, DPI[dpi]);
        const blob = await toBlob(c, fmt === "png" ? "image/png" : "image/jpeg", quality);
        if (!blob) throw new Error("Halaman terlalu besar. Pilih resolusi lebih rendah.");
        out.push({ n, blob, url: URL.createObjectURL(blob), w: c.width, h: c.height, name: `${baseName(file.name)}-${String(n).padStart(2, "0")}.${fmt}` });
        setRes([...out]);
      }
      trackDoc();
    } catch (e) { setErr(e.message); }
    finally { setProg(""); }
  };
  const zip = async () => {
    const JSZip = (await import("jszip")).default, z = new JSZip();
    res.forEach((r) => z.file(r.name, r.blob));
    download(URL.createObjectURL(await z.generateAsync({ type: "blob" })), `${baseName(file.name)}-gambar.zip`);
  };

  return (
    <div className={`${panel} space-y-3`}>
      <Dropzone accept={[".pdf"]} onFiles={([f]) => { setFile(f); setRes([]); setErr(""); }} />
      {file && (
        <>
          <p className="text-sm">{file.name} · {sizeText(file.size)}</p>
          <div className="grid sm:grid-cols-3 gap-3">
            <label className="text-xs text-slate-500">Format<select className={inp} value={fmt} onChange={(e) => setFmt(e.target.value)}><option value="png">PNG</option><option value="jpg">JPG</option></select></label>
            <label className="text-xs text-slate-500">Resolusi<select className={inp} value={dpi} onChange={(e) => setDpi(Number(e.target.value))}><option value={72}>72 dpi (kecil)</option><option value={150}>150 dpi (standar)</option><option value={300}>300 dpi (tajam)</option></select></label>
            <label className="text-xs text-slate-500">Kualitas JPG {Math.round(quality * 100)}%<input type="range" min="0.3" max="1" step="0.05" value={quality} disabled={fmt === "png"} onChange={(e) => setQuality(Number(e.target.value))} className="w-full" /></label>
          </div>
          <button className={btn} disabled={busy} onClick={run}>{busy ? prog : "Ubah ke gambar"}</button>
        </>
      )}
      {err && <p role="alert" className="text-sm text-rose-600">{err}</p>}
      {res.length > 0 && !busy && <button className={btn} onClick={zip}>Unduh semua (ZIP, {res.length} gambar)</button>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {res.map((r) => (
          <figure key={r.n} className="rounded-xl border border-slate-200 dark:border-white/10 p-2">
            <img src={r.url} alt={`Halaman ${r.n}`} className="w-full max-h-64 object-contain rounded bg-white" />
            <figcaption className="text-xs text-slate-500 mt-1 flex items-center justify-between gap-2"><span>Hal. {r.n} · {r.w}×{r.h}px · {sizeText(r.blob.size)}</span>
              <button className={btn2} onClick={() => download(r.url, r.name)}>Unduh</button></figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
