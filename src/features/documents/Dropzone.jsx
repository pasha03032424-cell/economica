import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";

// Unggah lewat tombol atau drag-and-drop. File diproses lokal di browser, tidak dikirim ke server.
// accept: daftar ekstensi, contoh [".pdf"]. onFiles hanya menerima file yang valid.
export default function Dropzone({ accept, multiple = false, onFiles, maxMB = 50 }) {
  const ref = useRef(null);
  const [over, setOver] = useState(false);
  const [error, setError] = useState("");

  const take = (fileList) => {
    const ok = [], bad = [];
    [...fileList].forEach((f) => {
      const ext = "." + f.name.split(".").pop().toLowerCase();
      if (!accept.includes(ext)) bad.push(`${f.name}: format tidak didukung (harus ${accept.join(", ")})`);
      else if (f.size > maxMB * 1048576) bad.push(`${f.name}: lebih dari ${maxMB} MB`);
      else if (f.size === 0) bad.push(`${f.name}: file kosong`);
      else ok.push(f);
    });
    setError(bad.join(" · "));
    if (ok.length) onFiles(multiple ? ok : ok.slice(0, 1));
  };

  return (
    <div>
      <div onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}
        className={`rounded-2xl border-2 border-dashed p-6 text-center ${over ? "border-biru bg-biru/10" : "border-slate-300 dark:border-white/20"}`}>
        <UploadCloud className="mx-auto text-biru" />
        <p className="text-sm mt-1">Tarik file ke sini atau <button type="button" className="text-biru font-semibold" onClick={() => ref.current.click()}>pilih file</button></p>
        <p className="text-xs text-slate-500">{accept.join(", ")} · maks {maxMB} MB · diproses di perangkat Anda</p>
        <input ref={ref} type="file" hidden multiple={multiple} accept={accept.join(",")} onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
      </div>
      {error && <p className="text-sm text-rose-600 mt-2" role="alert">{error}</p>}
    </div>
  );
}
