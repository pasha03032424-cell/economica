import { useMemo, useState } from "react";
import { Copy, Download, Check } from "lucide-react";
import Dropzone from "./Dropzone.jsx";
import { download } from "./helpers.js";
import { copyText, inp, btn, btn2, panel } from "../productivity/ui.js";

const OUT = { html: ["HTML", "index.html", "text/html"], css: ["CSS", "style.css", "text/css"], js: ["JavaScript", "gambar.js", "text/javascript"], react: ["React", "Gambar.jsx", "text/javascript"] };
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const num = (v) => (v !== "" && Number(v) >= 0 ? Number(v) : null);

// Membuat kode HTML, CSS, JavaScript, atau React untuk menampilkan gambar. Semua diproses di browser.
export default function CodeGenerator() {
  const [src, setSrc] = useState("upload");
  const [file, setFile] = useState(null);
  const [data, setData] = useState("");
  const [url, setUrl] = useState("");
  const [folder, setFolder] = useState("images/");
  const [embed, setEmbed] = useState(false);
  const [out, setOut] = useState("html");
  const [w, setW] = useState("320");
  const [h, setH] = useState("");
  const [r, setR] = useState("12");
  const [fit, setFit] = useState("cover");
  const [alt, setAlt] = useState("Deskripsi gambar");
  const [copied, setCopied] = useState(false);
  const [err, setErr] = useState("");

  const pick = ([f]) => {
    setErr("");
    const fr = new FileReader();
    fr.onload = () => { setFile(f); setData(fr.result); };
    fr.onerror = () => setErr("File gambar tidak bisa dibaca.");
    fr.readAsDataURL(f);
  };
  const urlOk = /^https?:\/\/\S+$/i.test(url.trim());
  const ready = src === "upload" ? Boolean(file) : urlOk;
  const previewSrc = src === "upload" ? data : url.trim();
  const codeSrc = src === "url" ? url.trim() : embed ? data : `${out === "react" ? "/" : ""}${folder.replace(/^\/+/, "")}${file?.name ?? "gambar.jpg"}`;

  const code = useMemo(() => {
    const W = num(w), H = num(h), R = num(r), s = codeSrc;
    const st = [W != null && `width:${W}px`, H != null && `height:${H}px`, R != null && `border-radius:${R}px`, `object-fit:${fit}`].filter(Boolean).join(";");
    if (out === "html") return `<img src="${attr(s)}" alt="${attr(alt)}"${W != null ? ` width="${W}"` : ""}${H != null ? ` height="${H}"` : ""} style="${[R != null && `border-radius:${R}px`, `object-fit:${fit}`].filter(Boolean).join(";")}">`;
    if (out === "css") return `.gambar {\n  width: ${W ?? 320}px;\n  height: ${H ?? 240}px;\n  background-image: url("${s}");\n  background-size: ${fit === "fill" ? "100% 100%" : fit === "none" ? "auto" : fit};\n  background-position: center;\n  background-repeat: no-repeat;\n  border-radius: ${R ?? 0}px;\n}\n\n/* Pakai di HTML: <div class="gambar" role="img" aria-label="${alt}"></div> */`;
    if (out === "js") return `const img = document.createElement("img");\nimg.src = ${JSON.stringify(s)};\nimg.alt = ${JSON.stringify(alt)};\nimg.style.cssText = ${JSON.stringify(st)};\ndocument.body.appendChild(img);`;
    return `export default function Gambar() {\n  return (\n    <img\n      src="${s}"\n      alt=${JSON.stringify(alt)}\n      style={{ ${[W != null && `width: ${W}`, H != null && `height: ${H}`, R != null && `borderRadius: ${R}`, `objectFit: "${fit}"`].filter(Boolean).join(", ")} }}\n    />\n  );\n}\n`;
  }, [out, w, h, r, fit, alt, codeSrc]);
  // File unduhan HTML dibuat utuh agar langsung bisa dibuka di browser
  const doc = out === "html" ? `<!doctype html>\n<html lang="id">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Gambar</title>\n</head>\n<body>\n${code}\n</body>\n</html>\n` : code;

  const prevDoc = useMemo(() => {
    // pratinjau memakai gambar sungguhan (data unggahan), kode memakai path atau URL
    const W = num(w), H = num(h), R = num(r);
    const st = [W != null && `width:${W}px`, H != null && `height:${H}px`, R != null && `border-radius:${R}px`, `object-fit:${fit}`].filter(Boolean).join(";");
    const s = previewSrc;
    const body = out === "css" ? `<style>.gambar{width:${W ?? 320}px;height:${H ?? 240}px;background:url("${s}") center/${fit === "fill" ? "100% 100%" : fit === "none" ? "auto" : fit} no-repeat;border-radius:${R ?? 0}px}</style><div class="gambar" role="img" aria-label="${attr(alt)}"></div>`
      : out === "js" ? `<script>const img=document.createElement("img");img.src=${JSON.stringify(s).replace(/</g, "\\u003c")};img.alt=${JSON.stringify(alt)};img.style.cssText=${JSON.stringify(st)};document.body.appendChild(img);<\/script>`
      : `<img src="${attr(s)}" alt="${attr(alt)}" style="${st}">`;
    return `<!doctype html><meta charset="utf-8"><body style="margin:16px;font-family:sans-serif">${body}`;
  }, [out, w, h, r, fit, alt, previewSrc]);

  const shown = data ? code.split(data).join(`${data.slice(0, 40)}…(dipotong untuk tampilan)`) : code;
  const copy = async () => { if (await copyText(code)) { setCopied(true); setTimeout(() => setCopied(false), 1500); } else setErr("Gagal menyalin. Pilih teks kode lalu salin manual."); };
  const save = () => download(URL.createObjectURL(new Blob([doc], { type: OUT[out][2] })), OUT[out][1]);
  const lab = "text-xs text-slate-500";

  return (
    <div className={`${panel} space-y-4`}>
      <div className="flex gap-2">{[["upload", "Unggah gambar"], ["url", "Dari URL"]].map(([k, l]) => <button key={k} onClick={() => setSrc(k)} aria-pressed={src === k} className={`px-3 py-1 rounded-lg text-sm ${src === k ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>{l}</button>)}</div>
      {src === "upload" ? (
        <>
          <Dropzone accept={[".jpg", ".jpeg", ".png", ".webp", ".svg"]} maxMB={5} onFiles={pick} />
          <div className="grid sm:grid-cols-2 gap-3">
            <label className={lab}>Folder gambar di project<input className={inp} value={folder} disabled={embed} onChange={(e) => setFolder(e.target.value)} /></label>
            <label className="text-sm flex items-end gap-2 pb-2"><input type="checkbox" checked={embed} onChange={(e) => setEmbed(e.target.checked)} />Sematkan gambar di kode (Base64)</label>
          </div>
        </>
      ) : (
        <label className={lab}>URL gambar<input className={inp} placeholder="https://contoh.com/foto.jpg" value={url} onChange={(e) => setUrl(e.target.value)} />
          {url && !urlOk && <span className="text-merah">URL harus diawali http:// atau https://</span>}</label>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <label className={lab}>Lebar (px)<input className={inp} type="number" min="0" value={w} onChange={(e) => setW(e.target.value)} /></label>
        <label className={lab}>Tinggi (px, kosong = otomatis)<input className={inp} type="number" min="0" value={h} onChange={(e) => setH(e.target.value)} /></label>
        <label className={lab}>Radius sudut (px)<input className={inp} type="number" min="0" value={r} onChange={(e) => setR(e.target.value)} /></label>
        <label className={lab}>Penyesuaian<select className={inp} value={fit} onChange={(e) => setFit(e.target.value)}><option value="cover">cover</option><option value="contain">contain</option><option value="fill">fill</option><option value="none">none</option></select></label>
      </div>
      <label className={`${lab} block`}>Teks alternatif (alt)<input className={inp} value={alt} onChange={(e) => setAlt(e.target.value)} /></label>
      {err && <p role="alert" className="text-sm text-rose-600">{err}</p>}
      {!ready ? <p className="text-sm text-slate-500">{src === "upload" ? "Unggah gambar untuk melihat pratinjau dan kode." : "Masukkan URL gambar untuk melihat pratinjau dan kode."}</p> : (
        <>
          <div className="flex flex-wrap gap-2">{Object.entries(OUT).map(([k, [l]]) => <button key={k} onClick={() => setOut(k)} aria-pressed={out === k} className={`px-3 py-1 rounded-lg text-sm ${out === k ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>{l}</button>)}</div>
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="min-w-0 space-y-2">
              <pre className="rounded-xl bg-slate-100 dark:bg-black/30 p-3 text-xs overflow-x-auto max-h-80"><code>{shown}</code></pre>
              {src === "upload" && !embed && <p className="text-xs text-slate-500">Salin <b>{file.name}</b> ke folder <b>{out === "react" ? `public/${folder}` : folder}</b> di project Anda.</p>}
              <div className="flex gap-2"><button className={btn} onClick={copy}>{copied ? <><Check size={16} className="inline mr-1" />Tersalin</> : <><Copy size={16} className="inline mr-1" />Copy Code</>}</button>
                <button className={btn2} onClick={save}><Download size={16} className="inline mr-1" />Download Code</button></div>
            </div>
            <div className="min-w-0"><p className={lab}>Live preview{out === "react" ? " (tampilan setara komponen)" : ""}</p>
              <iframe title="Live preview" sandbox="allow-scripts" srcDoc={prevDoc} className="w-full h-72 rounded-xl border border-slate-200 dark:border-white/10 bg-white" /></div>
          </div>
        </>
      )}
    </div>
  );
}
