import { useState } from "react";
import { copyText, inp, btn, btn2, panel } from "../productivity/ui.js";

const title = (s) => s.toLowerCase().replace(/(^|\s)\S/g, (m) => m.toUpperCase());
const ACTIONS = [
  ["HURUF BESAR", (s) => s.toUpperCase()], ["huruf kecil", (s) => s.toLowerCase()], ["Title Case", title],
  ["Hapus spasi berlebih", (s) => s.replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").trim()],
  ["Hapus baris kosong", (s) => s.split("\n").filter((l) => l.trim()).join("\n")],
];

export default function TextTools() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const t = text.trim();
  const words = t ? t.split(/\s+/).length : 0;
  const stats = [
    ["Kata", words], ["Karakter", text.length], ["Tanpa spasi", text.replace(/\s/g, "").length],
    ["Kalimat", (t.match(/[^.!?]+[.!?]*/g) || []).filter((x) => x.trim()).length],
    ["Paragraf", t ? t.split(/\n\s*\n/).filter((p) => p.trim()).length : 0],
    ["Waktu baca", words ? `${Math.max(1, Math.ceil(words / 200))} menit` : "0 menit"],
  ];
  return (
    <div className={`${panel} space-y-3`}>
      <textarea className={inp} rows={8} placeholder="Tempel atau ketik teks di sini" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center">
        {stats.map(([l, n]) => <div key={l} className="rounded-xl bg-slate-100 dark:bg-white/10 p-2"><div className="text-xs text-slate-500">{l}</div><b>{n}</b></div>)}
      </div>
      <div className="flex flex-wrap gap-2">
        {ACTIONS.map(([l, fn]) => <button key={l} className={btn2} onClick={() => setText(fn(text))}>{l}</button>)}
        <button className={btn} disabled={!text} onClick={async () => { setCopied(await copyText(text)); setTimeout(() => setCopied(false), 1500); }}>{copied ? "Tersalin" : "Salin teks"}</button>
        <button className={btn2} onClick={() => setText("")}>Kosongkan</button>
      </div>
      <p className="text-xs text-slate-500">Estimasi waktu baca memakai 200 kata per menit.</p>
    </div>
  );
}
