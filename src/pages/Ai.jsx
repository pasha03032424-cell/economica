import { useState, useRef, useEffect } from "react";
import { Bot, User, Copy, Trash2, Send, Check } from "lucide-react";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { answer } from "../features/information/ai.js";
import { trackTool } from "../services/analytics.js";
import ShareToForum from "../components/ShareToForum.jsx";
import { inp, btn, btn2, copyText } from "../features/productivity/ui.js";

const HINTS = ["Apa itu KIP Kuliah?", "Makna sila ketiga", "Di mana mendaftar CPNS?", "Apa itu musyawarah?"];

export default function Ai() {
  const [msgs, setMsgs] = useLocalStorage("pg-ai-chat", []);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const [copied, setCopied] = useState(null);
  const end = useRef(null);
  const timer = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const send = (q = text) => {
    const question = q.trim();
    if (!question || typing) return;
    const next = [...msgs, { role: "user", text: question, t: Date.now() }];
    setMsgs(next); setText(""); setTyping(true); trackTool("ECONOMICA AI");
    timer.current = setTimeout(() => {
      const a = answer(question);
      setMsgs([...next, { role: "ai", ...a, q: question, t: Date.now() }].slice(-100));
      setTyping(false);
    }, 700);
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-11rem)] min-h-[420px]">
      <div className="flex items-center gap-3 mb-3">
        <span className="grid place-items-center w-10 h-10 rounded-xl bg-merah text-white"><Bot size={20} /></span>
        <div className="flex-1"><h1 className="text-2xl font-extrabold leading-tight">ECONOMICA AI</h1>
          <p className="text-xs text-amber-600 dark:text-amber-400">Mode simulasi lokal: menjawab dari data ECONOMICA, bukan AI sungguhan</p></div>
        <button className={btn2} disabled={!msgs.length} onClick={() => { if (confirm("Hapus seluruh percakapan?")) setMsgs([]); }}><Trash2 size={16} className="inline mr-1" />Hapus</button>
      </div>
      <div className="flex-1 overflow-y-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-4 space-y-4" aria-live="polite">
        {msgs.length === 0 && (
          <div className="text-center text-slate-500 py-8 space-y-3"><p>Tanyakan sesuatu tentang Pancasila, UUD 1945, atau informasi publik.</p>
            <div className="flex flex-wrap gap-2 justify-center">{HINTS.map((h) => <button key={h} className={btn2} onClick={() => send(h)}>{h}</button>)}</div></div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : ""}`}>
            {m.role === "ai" && <Bot size={18} className="mt-1 text-biru shrink-0" />}
            <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm whitespace-pre-wrap ${m.role === "user" ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>
              {m.text}
              {m.sources?.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="block mt-2 text-biru underline">Sumber: {s.label}</a>)}
              {m.role === "ai" && m.q && <span className="block mt-2"><ShareToForum title={m.q} cat="Tanya Jawab" label="Tanyakan di Forum" /></span>}
              {m.role === "ai" && <button className="block mt-2 text-xs text-slate-500" onClick={async () => { if (await copyText(m.text)) { setCopied(i); setTimeout(() => setCopied(null), 1500); } }}>
                {copied === i ? <><Check size={12} className="inline" /> Tersalin</> : <><Copy size={12} className="inline" /> Salin jawaban</>}</button>}
            </div>
            {m.role === "user" && <User size={18} className="mt-1 text-slate-400 shrink-0" />}
          </div>
        ))}
        {typing && <div className="flex gap-2 items-center text-slate-500 text-sm"><Bot size={18} className="text-biru" /><span className="animate-pulse">ECONOMICA AI sedang mengetik…</span></div>}
        <div ref={end} />
      </div>
      <form className="flex gap-2 mt-3" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input className={inp} placeholder="Tulis pertanyaan…" value={text} onChange={(e) => setText(e.target.value)} aria-label="Pertanyaan" />
        <button className={btn} disabled={!text.trim() || typing} aria-label="Kirim"><Send size={16} /></button>
      </form>
    </div>
  );
}
