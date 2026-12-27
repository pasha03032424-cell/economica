import { useState } from "react";
import { inp, panel, fmt } from "./ui.js";

// Kartu hitung generik: isi semua kolom angka, hasil muncul otomatis
function Calc({ title, fields, fn }) {
  const [v, setV] = useState({});
  const nums = fields.map((f) => v[f.k]);
  const ready = nums.every((n) => n !== undefined && n !== "" && !isNaN(Number(n)));
  let out = "";
  if (ready) { try { out = fn(...nums.map(Number)); } catch (e) { out = e.message; } }
  return (
    <div className={panel}>
      <h3 className="font-bold mb-2">{title}</h3>
      <div className="grid grid-cols-2 gap-2">
        {fields.map((f) => <label key={f.k} className="text-xs text-slate-500">{f.l}
          <input className={inp} type="number" value={v[f.k] ?? ""} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} /></label>)}
      </div>
      <p className="mt-3 font-semibold min-h-6 text-biru">{out}</p>
    </div>
  );
}
const chg = (a, b) => { if (a === 0) throw new Error("Nilai awal tidak boleh 0"); const p = ((b - a) / a) * 100; return `${p >= 0 ? "Kenaikan" : "Penurunan"} ${fmt(Math.abs(p))}%`; };

export default function Percentage() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Calc title="Persen dari suatu nilai" fields={[{ k: "p", l: "Persen (%)" }, { k: "n", l: "Nilai" }]} fn={(p, n) => `${p}% dari ${n} = ${fmt((p / 100) * n)}`} />
      <Calc title="Berapa persen?" fields={[{ k: "a", l: "Bagian" }, { k: "b", l: "Total" }]} fn={(a, b) => { if (b === 0) throw new Error("Total tidak boleh 0"); return `${a} adalah ${fmt((a / b) * 100)}% dari ${b}`; }} />
      <Calc title="Diskon: harga setelah diskon" fields={[{ k: "h", l: "Harga awal" }, { k: "d", l: "Diskon (%)" }]} fn={(h, d) => `Hemat ${fmt((h * d) / 100)}. Harga akhir ${fmt(h - (h * d) / 100)}`} />
      <Calc title="Diskon: harga sebelum diskon" fields={[{ k: "h", l: "Harga akhir" }, { k: "d", l: "Diskon (%)" }]} fn={(h, d) => { if (d >= 100) throw new Error("Diskon harus di bawah 100%"); return `Harga awal ${fmt(h / (1 - d / 100))}`; }} />
      <Calc title="Persentase kenaikan / penurunan" fields={[{ k: "a", l: "Nilai awal" }, { k: "b", l: "Nilai akhir" }]} fn={chg} />
      <Calc title="Naik / turun sebesar persen" fields={[{ k: "n", l: "Nilai" }, { k: "p", l: "Persen (+naik / −turun)" }]} fn={(n, p) => `Hasil ${fmt(n * (1 + p / 100))}`} />
    </div>
  );
}
