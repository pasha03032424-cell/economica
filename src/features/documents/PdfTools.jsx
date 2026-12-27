import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import Dropzone from "./Dropzone.jsx";
import { sizeText, download } from "./helpers.js";
import { trackDoc } from "../../services/analytics.js";
import { inp, btn, btn2, panel, uid } from "../productivity/ui.js";

const MODES = { gabung: "Gabungkan PDF", pisah: "Pisahkan halaman", ambil: "Ambil halaman tertentu" };

// Contoh "1,3,5-7" -> [0,2,4,5,6] (indeks mulai 0)
function parsePages(text, max) {
  const out = [];
  for (const part of text.split(",").map((s) => s.trim()).filter(Boolean)) {
    const m = /^(\d+)(?:-(\d+))?$/.exec(part);
    if (!m) throw new Error(`Format "${part}" salah. Contoh: 1,3,5-7`);
    const a = +m[1], b = +(m[2] ?? m[1]);
    if (a < 1 || b < a || b > max) throw new Error(`Halaman ${part} di luar rentang 1–${max}`);
    for (let p = a; p <= b; p++) out.push(p - 1);
  }
  if (!out.length) throw new Error("Masukkan nomor halaman.");
  return out;
}
const load = async (file) => {
  try { return await PDFDocument.load(await file.arrayBuffer()); }
  catch { throw new Error(`${file.name} tidak bisa dibaca (rusak atau dikunci kata sandi).`); }
};
const toUrl = async (doc, name) => { const bytes = await doc.save(); const blob = new Blob([bytes], { type: "application/pdf" }); return { name, url: URL.createObjectURL(blob), size: blob.size }; };

export default function PdfTools() {
  const [mode, setMode] = useState("gabung");
  const [files, setFiles] = useState([]);
  const [range, setRange] = useState("");
  const [results, setResults] = useState([]);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const reset = (m) => { setMode(m); setFiles([]); setResults([]); setPreview(""); setError(""); };
  const add = (fs) => setFiles(mode === "gabung" ? [...files, ...fs.map((f) => ({ id: uid(), f }))] : fs.map((f) => ({ id: uid(), f })));
  const move = (i, d) => { const a = [...files]; [a[i], a[i + d]] = [a[i + d], a[i]]; setFiles(a); };

  const run = async () => {
    setBusy(true); setError(""); setResults([]); setPreview("");
    try {
      let out = [];
      if (mode === "gabung") {
        if (files.length < 2) throw new Error("Pilih minimal 2 file PDF.");
        const merged = await PDFDocument.create();
        for (const { f } of files) { const src = await load(f); (await merged.copyPages(src, src.getPageIndices())).forEach((p) => merged.addPage(p)); }
        out = [await toUrl(merged, "gabungan.pdf")];
      } else {
        if (!files.length) throw new Error("Pilih 1 file PDF.");
        const src = await load(files[0].f), n = src.getPageCount();
        const groups = mode === "pisah" ? src.getPageIndices().map((i) => [i]) : [parsePages(range, n)];
        for (const g of groups) {
          const d = await PDFDocument.create();
          (await d.copyPages(src, g)).forEach((p) => d.addPage(p));
          out.push(await toUrl(d, mode === "pisah" ? `halaman-${g[0] + 1}.pdf` : "halaman-terpilih.pdf"));
        }
      }
      setResults(out); setPreview(out[0].url); trackDoc();
    } catch (e) { setError(e.message); }
    setBusy(false);
  };

  return (
    <div className={`${panel} space-y-3`}>
      <div className="flex flex-wrap gap-2">{Object.entries(MODES).map(([k, l]) => <button key={k} onClick={() => reset(k)} className={`px-3 py-1 rounded-lg text-sm ${k === mode ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>{l}</button>)}</div>
      <Dropzone accept={[".pdf"]} multiple={mode === "gabung"} onFiles={add} />
      <ul className="space-y-1">
        {files.map(({ id, f }, i) => (
          <li key={id} className="flex items-center gap-2 text-sm rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2">
            <span className="flex-1 truncate">{f.name} <span className="text-slate-500">({sizeText(f.size)})</span></span>
            <button className={btn2} onClick={() => setPreview(URL.createObjectURL(f))}>Pratinjau</button>
            {mode === "gabung" && <><button className={btn2} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Naik">↑</button>
              <button className={btn2} disabled={i === files.length - 1} onClick={() => move(i, 1)} aria-label="Turun">↓</button></>}
            <button className={btn2} onClick={() => setFiles(files.filter((x) => x.id !== id))}>Hapus</button>
          </li>
        ))}
      </ul>
      {mode === "ambil" && <input className={inp} placeholder="Halaman, contoh: 1,3,5-7" value={range} onChange={(e) => setRange(e.target.value)} />}
      <button className={btn} disabled={busy || !files.length} onClick={run}>{busy ? "Memproses…" : MODES[mode]}</button>
      {error && <p className="text-sm text-rose-600" role="alert">{error}</p>}
      {results.length > 0 && (
        <div className="space-y-1">
          <p className="text-sm text-emerald-500 font-semibold">Selesai: {results.length} file</p>
          {results.map((r) => (
            <div key={r.url} className="flex items-center gap-2 text-sm"><span className="flex-1">{r.name} ({sizeText(r.size)})</span>
              <button className={btn2} onClick={() => setPreview(r.url)}>Pratinjau</button><button className={btn} onClick={() => download(r.url, r.name)}>Unduh</button></div>
          ))}
        </div>
      )}
      {preview && <iframe title="Pratinjau PDF" src={preview} className="w-full h-96 rounded-xl border border-slate-200 dark:border-white/10" />}
    </div>
  );
}
