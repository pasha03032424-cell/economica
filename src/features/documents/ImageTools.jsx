import { useState } from "react";
import Dropzone from "./Dropzone.jsx";
import { sizeText, download, baseName } from "./helpers.js";
import { trackDoc } from "../../services/analytics.js";
import { inp, btn, panel } from "../productivity/ui.js";

const FORMATS = { "image/jpeg": ["JPG", "jpg"], "image/png": ["PNG", "png"], "image/webp": ["WebP", "webp"] };

// Konversi, kompres, dan ubah ukuran gambar memakai Canvas API (lokal di browser)
export default function ImageTools() {
  const [file, setFile] = useState(null);
  const [src, setSrc] = useState("");
  const [dim, setDim] = useState({ w: 0, h: 0 });
  const [fmt, setFmt] = useState("image/jpeg");
  const [quality, setQuality] = useState(0.8);
  const [width, setWidth] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const pick = ([f]) => {
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => { setFile(f); setSrc(url); setDim({ w: img.width, h: img.height }); setWidth(String(img.width)); setResult(null); setError(""); };
    img.onerror = () => setError("Gambar tidak bisa dibuka. File mungkin rusak.");
    img.src = url;
  };

  const run = () => {
    const w = Math.round(Number(width));
    if (!w || w < 1 || w > 8000) return setError("Lebar harus antara 1 dan 8000 piksel.");
    setBusy(true); setError("");
    const img = new Image();
    img.onload = () => {
      const h = Math.round((img.height * w) / img.width); // rasio dipertahankan
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const ctx = c.getContext("2d");
      if (fmt === "image/jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h); } // JPG tidak punya transparansi
      ctx.drawImage(img, 0, 0, w, h);
      c.toBlob((b) => {
        setBusy(false);
        if (!b) return setError("Gagal membuat gambar. Coba ukuran lebih kecil.");
        setResult({ url: URL.createObjectURL(b), size: b.size, w, h }); trackDoc();
      }, fmt, quality);
    };
    img.src = src;
  };

  return (
    <div className={`${panel} space-y-3`}>
      <Dropzone accept={[".jpg", ".jpeg", ".png", ".webp"]} onFiles={pick} />
      {file && (
        <>
          <p className="text-sm">{file.name} · {sizeText(file.size)} · {dim.w}×{dim.h}px</p>
          <div className="grid sm:grid-cols-3 gap-3">
            <label className="text-xs text-slate-500">Format keluaran
              <select className={inp} value={fmt} onChange={(e) => setFmt(e.target.value)}>{Object.entries(FORMATS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select></label>
            <label className="text-xs text-slate-500">Lebar (px), tinggi mengikuti
              <input className={inp} type="number" min="1" max="8000" value={width} onChange={(e) => setWidth(e.target.value)} /></label>
            <label className="text-xs text-slate-500">Kualitas {Math.round(quality * 100)}% {fmt === "image/png" && "(PNG tanpa kehilangan, tidak dipakai)"}
              <input type="range" min="0.1" max="1" step="0.05" value={quality} disabled={fmt === "image/png"} onChange={(e) => setQuality(Number(e.target.value))} className="w-full" /></label>
          </div>
          <button className={btn} disabled={busy} onClick={run}>{busy ? "Memproses…" : "Proses gambar"}</button>
          <div className="grid sm:grid-cols-2 gap-3">
            <figure><img src={src} alt="Asli" className="max-h-56 mx-auto rounded-lg" /><figcaption className="text-xs text-center text-slate-500">Asli · {sizeText(file.size)}</figcaption></figure>
            {result && <figure><img src={result.url} alt="Hasil" className="max-h-56 mx-auto rounded-lg" />
              <figcaption className="text-xs text-center text-slate-500">Hasil · {sizeText(result.size)} · {result.w}×{result.h}px ({result.size < file.size ? "−" : "+"}{Math.abs(Math.round((1 - result.size / file.size) * 100))}%)</figcaption>
              <button className={`${btn} block mx-auto mt-2`} onClick={() => download(result.url, `${baseName(file.name)}-hasil.${FORMATS[fmt][1]}`)}>Unduh</button></figure>}
          </div>
        </>
      )}
      {error && <p className="text-sm text-rose-600" role="alert">{error}</p>}
    </div>
  );
}
