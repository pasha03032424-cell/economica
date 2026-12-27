import { useState } from "react";
import { Download, Search } from "lucide-react";
import Dropzone from "./Dropzone.jsx";
import { download, baseName } from "./helpers.js";
import { openPdf, renderToCanvas, pageText } from "./pdfjs.js";
import { trackDoc } from "../../services/analytics.js";
import { inp, btn, btn2, panel } from "../productivity/ui.js";

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const Marked = ({ text, q }) => !q.trim() ? text : text.split(new RegExp(`(${esc(q.trim())})`, "gi")).map((p, i) => i % 2 ? <mark key={i} className="bg-yellow-300 text-black rounded-sm">{p}</mark> : p);

// Membaca teks PDF dengan PDF.js; halaman tanpa teks (hasil scan) dibaca dengan OCR Tesseract.js
export default function PdfScanner() {
  const [file, setFile] = useState(null);
  const [pages, setPages] = useState([]);
  const [busy, setBusy] = useState(false);
  const [prog, setProg] = useState("");
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");
  const [lang, setLang] = useState("ind+eng");
  const [force, setForce] = useState(false);

  const run = async ([f]) => {
    setFile(f); setPages([]); setErr(""); setQ(""); setBusy(true);
    let worker;
    try {
      const pdf = await openPdf(f); const out = [];
      for (let n = 1; n <= pdf.numPages; n++) {
        setProg(`Membaca halaman ${n} dari ${pdf.numPages}…`);
        const thumb = (await renderToCanvas(pdf, n, 0.5)).toDataURL("image/jpeg", 0.6);
        let text = force ? "" : await pageText(pdf, n), via = "teks PDF";
        if (text.replace(/\s/g, "").length < 20) {
          setProg(`OCR halaman ${n} dari ${pdf.numPages} (pertama kali butuh internet untuk mengunduh data bahasa)…`);
          worker ??= await (await import("tesseract.js")).createWorker(lang);
          text = (await worker.recognize(await renderToCanvas(pdf, n, 2))).data.text.trim(); via = "OCR";
        }
        out.push({ n, thumb, text, via }); setPages([...out]);
      }
      trackDoc();
    } catch (e) { setErr(e.message?.startsWith("PDF") ? e.message : "Pemindaian gagal. Untuk OCR, pastikan perangkat terhubung ke internet. " + (e.message ?? "")); }
    finally { await worker?.terminate(); setBusy(false); setProg(""); }
  };

  const term = q.trim(), re = term && new RegExp(esc(term), "gi");
  const shown = term ? pages.filter((p) => p.text.match(re)) : pages;
  const hits = term ? pages.reduce((a, p) => a + (p.text.match(re)?.length ?? 0), 0) : 0;
  const save = () => {
    const blob = new Blob([pages.map((p) => `--- Halaman ${p.n} ---\n${p.text}`).join("\n\n")], { type: "text/plain;charset=utf-8" });
    download(URL.createObjectURL(blob), `${baseName(file.name)}.txt`);
  };

  return (
    <div className={`${panel} space-y-3`}>
      <div className="grid sm:grid-cols-2 gap-3">
        <label className="text-xs text-slate-500">Bahasa OCR
          <select className={inp} value={lang} disabled={busy} onChange={(e) => setLang(e.target.value)}><option value="ind+eng">Indonesia + Inggris</option><option value="ind">Indonesia</option><option value="eng">Inggris</option></select></label>
        <label className="text-sm flex items-end gap-2 pb-2"><input type="checkbox" checked={force} disabled={busy} onChange={(e) => setForce(e.target.checked)} />Paksa OCR di semua halaman</label>
      </div>
      <Dropzone accept={[".pdf"]} onFiles={run} />
      {busy && <p role="status" className="text-sm text-biru">{prog}</p>}
      {err && <p role="alert" className="text-sm text-rose-600">{err}</p>}
      {pages.length > 0 && (
        <>
          <div className="flex flex-wrap gap-2 items-center">
            <label className="flex items-center gap-2 flex-1 min-w-48 rounded-lg border border-slate-300 dark:border-white/10 px-3"><Search size={16} className="text-slate-400" />
              <input className="flex-1 bg-transparent py-2 outline-none" placeholder="Cari kata atau kalimat" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari di hasil" /></label>
            <button className={btn} disabled={busy} onClick={save}><Download size={16} className="inline mr-1" />Unduh .txt</button>
          </div>
          {term && <p className="text-sm text-slate-500">{hits ? `${hits} kecocokan di ${shown.length} halaman.` : `Tidak ada hasil untuk "${term}".`}</p>}
          {shown.map((p) => (
            <article key={p.n} className="flex gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-3">
              <img src={p.thumb} alt={`Halaman ${p.n}`} className="w-20 sm:w-28 self-start rounded border border-slate-200 dark:border-white/10" />
              <div className="min-w-0 flex-1"><p className="text-xs text-slate-500 mb-1">Halaman {p.n} · {p.via}</p>
                <p className="whitespace-pre-wrap break-words text-sm">{p.text ? <Marked text={p.text} q={q} /> : "Tidak ada teks yang terbaca di halaman ini."}</p></div>
            </article>
          ))}
        </>
      )}
    </div>
  );
}
