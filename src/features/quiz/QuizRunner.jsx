import { useState, useEffect } from "react";
import useLocalStorage from "../../hooks/useLocalStorage.js";
import { trackQuiz } from "../../services/analytics.js";
import { btn, btn2, panel } from "../productivity/ui.js";
import ShareToForum from "../../components/ShareToForum.jsx";

const SECONDS = 20; // batas waktu per soal bila timer aktif
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);
// Ubah [q, benar, s1, s2, s3, bahas] menjadi soal dengan pilihan diacak
const prep = (qs) => shuffle(qs).map(([q, ...rest]) => ({ q, correct: rest[0], options: shuffle(rest.slice(0, 4)), why: rest[4] }));

export default function QuizRunner({ quiz }) {
  const [phase, setPhase] = useState("intro");
  const [timerOn, setTimerOn] = useState(false);
  const [items, setItems] = useState([]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null); // string pilihan, atau "" bila waktu habis
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(SECONDS);
  const [history, setHistory] = useLocalStorage("pg-quiz-history", []);

  const start = () => { setItems(prep(quiz.qs)); setI(0); setScore(0); setPicked(null); setLeft(SECONDS); setPhase("play"); };
  const cur = items[i];

  useEffect(() => {
    if (phase !== "play" || !timerOn || picked !== null) return;
    if (left <= 0) { setPicked(""); return; }
    const id = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(id);
  }, [phase, timerOn, picked, left]);

  const answer = (o) => { if (picked === null) { setPicked(o); if (o === cur.correct) setScore(score + 1); } };
  const next = () => {
    if (i + 1 < items.length) { setI(i + 1); setPicked(null); setLeft(SECONDS); return; }
    setHistory([{ id: quiz.id, name: quiz.name, score, total: items.length, t: Date.now() }, ...history].slice(0, 30));
    trackQuiz(quiz.name);
    setPhase("done");
  };

  if (phase === "intro") return (
    <div className={`${panel} space-y-3`}>
      <h2 className="text-xl font-bold">{quiz.name}</h2><p className="text-slate-500">{quiz.desc} · {quiz.qs.length} soal</p>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={timerOn} onChange={(e) => setTimerOn(e.target.checked)} />Aktifkan timer ({SECONDS} detik per soal)</label>
      <button className={btn} onClick={start}>Mulai kuis</button>
    </div>
  );
  if (phase === "done") return (
    <div className={`${panel} space-y-3 text-center`}>
      <p className="text-sm text-slate-500">Hasil akhir</p><p className="text-5xl font-black text-merah">{score}/{items.length}</p>
      <p>{score === items.length ? "Sempurna!" : score >= items.length / 2 ? "Bagus, terus berlatih." : "Pelajari lagi materinya, lalu coba ulang."}</p>
      <button className={btn} onClick={start}>Ulangi</button>
      <div><ShareToForum title={`Skor saya di ${quiz.name}: ${score}/${items.length}`} label="Bagikan skor ke forum" /></div>
    </div>
  );
  return (
    <div className={`${panel} space-y-3`}>
      <div className="flex justify-between text-sm text-slate-500"><span>Soal {i + 1} dari {items.length}</span><span>Skor {score}{timerOn && picked === null && ` · ${left} dtk`}</span></div>
      <h2 className="text-lg font-bold">{cur.q}</h2>
      <div className="space-y-2">
        {cur.options.map((o) => {
          const state = picked === null ? "" : o === cur.correct ? "ring-2 ring-emerald-500 bg-emerald-500/10" : o === picked ? "ring-2 ring-merah bg-merah/10" : "opacity-60";
          return <button key={o} disabled={picked !== null} onClick={() => answer(o)} className={`block w-full text-left rounded-xl border border-slate-200 dark:border-white/10 px-4 py-3 ${state}`}>{o}</button>;
        })}
      </div>
      {picked !== null && (
        <div className="space-y-2" role="status">
          <p className={picked === cur.correct ? "text-emerald-500 font-semibold" : "text-merah font-semibold"}>{picked === "" ? "Waktu habis." : picked === cur.correct ? "Benar!" : "Kurang tepat."}</p>
          <p className="text-sm">{cur.why}</p>
          <button className={btn} onClick={next}>{i + 1 < items.length ? "Soal berikutnya" : "Lihat hasil"}</button>
        </div>
      )}
    </div>
  );
}
