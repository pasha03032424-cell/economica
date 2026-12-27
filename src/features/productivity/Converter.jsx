import { useState } from "react";
import { inp, btn2, panel, fmt, copyText } from "./ui.js";

// Semua satuan dikonversi lewat satuan dasar (faktor ke dasar). Suhu dihitung khusus.
const U = {
  Panjang: { mm: 0.001, cm: 0.01, m: 1, km: 1000, inci: 0.0254, kaki: 0.3048, yard: 0.9144, mil: 1609.344 },
  Berat: { mg: 0.001, g: 1, kg: 1000, ton: 1e6, ons: 28.3495, pon: 453.592 },
  Waktu: { ms: 0.001, detik: 1, menit: 60, jam: 3600, hari: 86400, minggu: 604800 },
  Kecepatan: { "m/s": 1, "km/jam": 1 / 3.6, mph: 0.44704, knot: 0.514444 },
  Luas: { "cm²": 1e-4, "m²": 1, hektare: 1e4, "km²": 1e6, "kaki²": 0.092903, acre: 4046.86 },
  Volume: { mL: 0.001, L: 1, "m³": 1000, "galon AS": 3.78541, cangkir: 0.236588 },
  "Data digital": { bit: 0.125, B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4 },
  Suhu: { "°C": 1, "°F": 1, K: 1 },
};
const toC = (v, u) => (u === "°F" ? ((v - 32) * 5) / 9 : u === "K" ? v - 273.15 : v);
const fromC = (c, u) => (u === "°F" ? (c * 9) / 5 + 32 : u === "K" ? c + 273.15 : c);

export default function Converter() {
  const [cat, setCat] = useState("Panjang");
  const [from, setFrom] = useState("m");
  const [to, setTo] = useState("km");
  const [val, setVal] = useState("1");
  const [copied, setCopied] = useState(false);
  const units = Object.keys(U[cat]);

  const pick = (c) => { setCat(c); const k = Object.keys(U[c]); setFrom(k[0]); setTo(k[1]); };
  const n = Number(val);
  const bad = val.trim() === "" || isNaN(n);
  let out = "";
  if (!bad) out = cat === "Suhu" ? fmt(fromC(toC(n, from), to)) : fmt((n * U[cat][from]) / U[cat][to]);

  return (
    <div className={`${panel} space-y-3`}>
      <div className="flex flex-wrap gap-2">{Object.keys(U).map((c) => <button key={c} onClick={() => pick(c)} className={`px-3 py-1 rounded-lg text-sm ${c === cat ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>{c}</button>)}</div>
      <div className="grid sm:grid-cols-[1fr_auto_1fr] gap-2 items-end">
        <div><input className={inp} value={val} onChange={(e) => setVal(e.target.value)} inputMode="decimal" aria-label="Nilai" />
          <select className={`${inp} mt-2`} value={from} onChange={(e) => setFrom(e.target.value)}>{units.map((u) => <option key={u}>{u}</option>)}</select></div>
        <button className={btn2} onClick={() => { setFrom(to); setTo(from); }} aria-label="Tukar satuan">⇄</button>
        <div><div className={`${inp} font-bold min-h-[42px]`}>{out}</div>
          <select className={`${inp} mt-2`} value={to} onChange={(e) => setTo(e.target.value)}>{units.map((u) => <option key={u}>{u}</option>)}</select></div>
      </div>
      {bad && <p className="text-sm text-merah">Masukkan angka yang valid.</p>}
      <button className={btn2} disabled={bad} onClick={async () => { setCopied(await copyText(out)); setTimeout(() => setCopied(false), 1500); }}>{copied ? "Tersalin" : "Salin hasil"}</button>
    </div>
  );
}
