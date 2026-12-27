import useLocalStorage from "../../hooks/useLocalStorage.js";
import { btn2, panel } from "../productivity/ui.js";

export default function Riwayat() {
  const [history, setHistory] = useLocalStorage("pg-quiz-history", []);
  const best = {};
  history.forEach((h) => { if (!best[h.name] || h.score / h.total > best[h.name].score / best[h.name].total) best[h.name] = h; });
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className={panel}><h3 className="font-bold mb-2">Skor terbaik</h3>
        {Object.keys(best).length === 0 && <p className="text-sm text-slate-500">Belum ada kuis yang diselesaikan.</p>}
        {Object.values(best).map((h) => <p key={h.name} className="text-sm">{h.name}: <b>{h.score}/{h.total}</b></p>)}</div>
      <div className={panel}><div className="flex justify-between mb-2"><h3 className="font-bold">Riwayat</h3>{history.length > 0 && <button className={btn2} onClick={() => { if (confirm("Hapus riwayat skor?")) setHistory([]); }}>Hapus</button>}</div>
        <ul className="text-sm space-y-1 max-h-72 overflow-y-auto">{history.map((h, k) => <li key={k} className="flex justify-between"><span>{h.name}</span><span>{h.score}/{h.total} · {new Date(h.t).toLocaleDateString("id-ID")}</span></li>)}</ul></div>
    </div>
  );
}
