import { useState, useEffect, useRef } from "react";
import useLocalStorage from "../../hooks/useLocalStorage.js";
import { inp, btn, btn2, panel } from "./ui.js";

const MODES = { fokus: "Fokus", pendek: "Istirahat pendek", panjang: "Istirahat panjang" };
const DEF = { fokus: 25, pendek: 5, panjang: 15 };

export default function Pomodoro() {
  const [cfg, setCfg] = useLocalStorage("pg-pomo-cfg", DEF);
  const [sessions, setSessions] = useLocalStorage("pg-pomo-sessions", 0);
  const [mode, setMode] = useState("fokus");
  const [left, setLeft] = useState(cfg.fokus * 60);
  const [running, setRunning] = useState(false);
  const [msg, setMsg] = useState("");
  const endAt = useRef(0);
  const total = (Number(cfg[mode]) || 1) * 60;

  const choose = (m) => { setMode(m); setRunning(false); setLeft((Number(cfg[m]) || 1) * 60); setMsg(""); };

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const r = Math.ceil((endAt.current - Date.now()) / 1000);
      if (r > 0) return setLeft(r);
      setRunning(false); setLeft(0);
      const text = mode === "fokus" ? "Sesi fokus selesai. Saatnya istirahat!" : "Istirahat selesai. Siap fokus lagi?";
      setMsg(text);
      if (mode === "fokus") setSessions(sessions + 1);
      try { if ("Notification" in window && Notification.permission === "granted") new Notification("ECONOMICA", { body: text }); } catch { /* abaikan */ }
    }, 250);
    return () => clearInterval(id);
  }, [running, mode, sessions, setSessions]);

  const start = () => {
    if (left <= 0) setLeft(total);
    endAt.current = Date.now() + (left > 0 ? left : total) * 1000;
    setMsg(""); setRunning(true);
    try { if ("Notification" in window && Notification.permission === "default") Notification.requestPermission(); } catch { /* abaikan */ }
  };
  const setDur = (m, v) => { const c = { ...cfg, [m]: v }; setCfg(c); if (m === mode && !running) setLeft((Number(v) || 1) * 60); };

  const R = 90, C = 2 * Math.PI * R, pct = 1 - left / total;
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className={`${panel} text-center`}>
        <div className="flex flex-wrap justify-center gap-2 mb-3">{Object.entries(MODES).map(([k, l]) => <button key={k} onClick={() => choose(k)} className={`px-3 py-1 rounded-lg text-sm ${k === mode ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>{l}</button>)}</div>
        <svg viewBox="0 0 220 220" className="w-56 mx-auto -rotate-90">
          <circle cx="110" cy="110" r={R} fill="none" stroke="#64748b33" strokeWidth="12" />
          <circle cx="110" cy="110" r={R} fill="none" stroke="#e11d48" strokeWidth="12" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} />
          <text x="110" y="122" textAnchor="middle" className="rotate-90 origin-center fill-current text-4xl font-black" style={{ transformBox: "fill-box" }}>{mm}:{ss}</text>
        </svg>
        <p className="min-h-6 text-sm text-emerald-500 font-semibold" role="status">{msg}</p>
        <div className="flex justify-center gap-2 mt-2">
          {running ? <button className={btn} onClick={() => setRunning(false)}>Jeda</button>
            : <button className={btn} onClick={start}>{left < total && left > 0 ? "Lanjutkan" : "Mulai"}</button>}
          <button className={btn2} onClick={() => choose(mode)}>Reset</button>
        </div>
        <p className="mt-3 text-sm text-slate-500">Sesi fokus selesai: <b>{sessions}</b> <button className="text-merah ml-2" onClick={() => setSessions(0)}>reset</button></p>
      </div>
      <div className={panel}>
        <h3 className="font-bold mb-2">Pengaturan durasi (menit)</h3>
        {Object.entries(MODES).map(([k, l]) => (
          <label key={k} className="flex items-center gap-3 mb-2"><span className="w-40 text-sm">{l}</span>
            <input className={inp} type="number" min="1" max="180" value={cfg[k]} onChange={(e) => setDur(k, e.target.value)} /></label>
        ))}
        <button className={btn2} onClick={() => { setCfg(DEF); if (!running) setLeft(DEF[mode] * 60); }}>Kembalikan default</button>
      </div>
    </div>
  );
}
