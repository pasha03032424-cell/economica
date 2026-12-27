import useLocalStorage from "../../hooks/useLocalStorage.js";
import { inp, btn, btn2, panel, uid } from "./ui.js";

const DEFAULT_W = { A: 4, AB: 3.5, B: 3, BC: 2.5, C: 2, D: 1, E: 0 };

export default function Gpa() {
  const [rows, setRows] = useLocalStorage("pg-gpa-rows", [{ id: "1", name: "", sks: 3, grade: "A" }]);
  const [w, setW] = useLocalStorage("pg-gpa-weights", DEFAULT_W);
  const set = (id, k, v) => setRows(rows.map((r) => (r.id === id ? { ...r, [k]: v } : r)));
  const valid = rows.filter((r) => Number(r.sks) > 0);
  const sks = valid.reduce((a, r) => a + Number(r.sks), 0);
  const bobot = valid.reduce((a, r) => a + Number(r.sks) * (Number(w[r.grade]) || 0), 0);

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className={`${panel} md:col-span-2 space-y-2`}>
        {rows.map((r) => (
          <div key={r.id} className="flex gap-2">
            <input className={inp} placeholder="Nama mata kuliah" value={r.name} onChange={(e) => set(r.id, "name", e.target.value)} />
            <input className={`${inp} w-20`} type="number" min="1" max="10" value={r.sks} onChange={(e) => set(r.id, "sks", e.target.value)} aria-label="SKS" />
            <select className={`${inp} w-24`} value={r.grade} onChange={(e) => set(r.id, "grade", e.target.value)}>{Object.keys(w).map((g) => <option key={g}>{g}</option>)}</select>
            <button className={btn2} onClick={() => setRows(rows.filter((x) => x.id !== r.id))} aria-label="Hapus">✕</button>
          </div>
        ))}
        <button className={btn} onClick={() => setRows([...rows, { id: uid(), name: "", sks: 3, grade: "A" }])}>Tambah mata kuliah</button>
        <div className="grid grid-cols-3 gap-3 pt-3 text-center">
          <div><div className="text-sm text-slate-500">Total SKS</div><b className="text-2xl">{sks}</b></div>
          <div><div className="text-sm text-slate-500">Total bobot</div><b className="text-2xl">{bobot}</b></div>
          <div><div className="text-sm text-slate-500">IP semester</div><b className="text-2xl text-merah">{sks ? (bobot / sks).toFixed(2) : "—"}</b></div>
        </div>
        <p className="text-xs text-slate-500">Rumus: IP = Σ(SKS × bobot nilai) ÷ Σ SKS. Baris dengan SKS kosong atau 0 tidak dihitung.</p>
      </div>
      <div className={panel}>
        <h3 className="font-bold mb-2">Bobot nilai</h3>
        <p className="text-xs text-slate-500 mb-2">Sesuaikan dengan aturan kampus Anda.</p>
        {Object.keys(w).map((g) => (
          <label key={g} className="flex items-center gap-2 mb-1"><span className="w-10 font-semibold">{g}</span>
            <input className={inp} type="number" step="0.1" min="0" max="4" value={w[g]} onChange={(e) => setW({ ...w, [g]: e.target.value })} /></label>
        ))}
        <button className={`${btn2} mt-2`} onClick={() => setW(DEFAULT_W)}>Kembalikan default</button>
      </div>
    </div>
  );
}
