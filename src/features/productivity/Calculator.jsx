import { useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage.js";
import { inp, btn, btn2, panel } from "./ui.js";

// Parser ekspresi sendiri (tanpa eval, aman). Urutan: + - lalu * / lalu ^ lalu % dan fungsi.
export function evaluate(src, deg = true) {
  const t = src.replace(/\s+/g, "").replace(/×/g, "*").replace(/÷/g, "/").replace(/π/g, "pi").replace(/√/g, "sqrt");
  let i = 0;
  const fail = (m = "Ekspresi tidak valid") => { throw new Error(m); };
  const rad = (x) => (deg ? (x * Math.PI) / 180 : x);
  const F = {
    sin: (x) => Math.sin(rad(x)), cos: (x) => Math.cos(rad(x)), tan: (x) => Math.tan(rad(x)),
    log: (x) => (x > 0 ? Math.log10(x) : fail("log hanya untuk angka positif")),
    ln: (x) => (x > 0 ? Math.log(x) : fail("ln hanya untuk angka positif")),
    sqrt: (x) => (x >= 0 ? Math.sqrt(x) : fail("Akar bilangan negatif")), abs: Math.abs,
  };
  const expr = () => { let v = term(); while (t[i] === "+" || t[i] === "-") v = t[i++] === "+" ? v + term() : v - term(); return v; };
  const term = () => {
    let v = unary();
    while (t[i] === "*" || t[i] === "/") {
      if (t[i++] === "*") v *= unary();
      else { const d = unary(); if (d === 0) fail("Tidak bisa membagi dengan nol"); v /= d; }
    }
    return v;
  };
  const unary = () => (t[i] === "-" ? (i++, -unary()) : t[i] === "+" ? (i++, unary()) : pow());
  const pow = () => { let v = post(); if (t[i] === "^") { i++; v = Math.pow(v, unary()); } return v; };
  const post = () => { let v = atom(); while (t[i] === "%") { i++; v /= 100; } return v; };
  const atom = () => {
    const rest = t.slice(i);
    let m = /^(\d+\.?\d*|\.\d+)/.exec(rest);
    if (m) { i += m[0].length; return parseFloat(m[0]); }
    if (t[i] === "(") { i++; const v = expr(); if (t[i++] !== ")") fail("Tanda kurung belum ditutup"); return v; }
    m = /^[a-z]+/.exec(rest);
    if (!m) return fail();
    i += m[0].length;
    if (m[0] === "pi") return Math.PI;
    if (m[0] === "e") return Math.E;
    if (!F[m[0]] || t[i] !== "(") return fail(`Fungsi "${m[0]}" tidak dikenal`);
    i++; const v = F[m[0]](expr()); if (t[i++] !== ")") fail("Tanda kurung belum ditutup");
    return v;
  };
  if (!t) fail("Masukkan perhitungan");
  const r = expr();
  if (i < t.length) fail();
  if (!Number.isFinite(r)) fail("Hasil tidak terdefinisi");
  return parseFloat(r.toPrecision(12));
}

const keys = ["sin(", "cos(", "tan(", "log(", "ln(", "√(", "^", "(", ")", "π", "e", "%", "7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "-", "0", ".", "+"];

export default function Calculator() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [deg, setDeg] = useState(true);
  const [history, setHistory] = useLocalStorage("pg-calc-history", []);

  const calc = () => {
    try {
      const r = evaluate(text, deg);
      setResult(String(r)); setError("");
      setHistory([{ e: text, r: String(r) }, ...history].slice(0, 30));
    } catch (e) { setError(e.message); setResult(""); }
  };
  const add = (k) => { setText(text + k); setError(""); };

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className={`${panel} md:col-span-2`}>
        <input className={`${inp} text-xl`} value={text} onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && calc()} placeholder="Contoh: sin(30)+2^3*(4+1)" aria-label="Ekspresi" />
        <div className="h-8 mt-1 text-right text-2xl font-bold">{error ? <span className="text-base text-rose-600">{error}</span> : result}</div>
        <div className="grid grid-cols-5 gap-2 mt-2">
          {keys.map((k) => <button key={k} className={btn2} onClick={() => add(k)}>{k}</button>)}
          <button className={btn2} onClick={() => setDeg(!deg)}>{deg ? "DEG" : "RAD"}</button>
          <button className={btn2} onClick={() => setText(text.slice(0, -1))}>DEL</button>
          <button className={btn2} onClick={() => { setText(""); setResult(""); setError(""); }}>AC</button>
          <button className={`${btn} col-span-2`} onClick={calc}>=</button>
        </div>
      </div>
      <div className={panel}>
        <div className="flex justify-between items-center mb-2"><h3 className="font-bold">Riwayat</h3>
          {history.length > 0 && <button className="text-xs text-rose-600" onClick={() => setHistory([])}>Hapus</button>}</div>
        <ul className="space-y-1 text-sm max-h-72 overflow-y-auto">
          {history.length === 0 && <li className="text-slate-500">Belum ada perhitungan.</li>}
          {history.map((h, i) => <li key={i}><button className="text-left w-full hover:text-biru" onClick={() => setText(h.e)}>{h.e} = <b>{h.r}</b></button></li>)}
        </ul>
      </div>
    </div>
  );
}
