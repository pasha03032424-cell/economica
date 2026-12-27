import { useState } from "react";

// Membuka WhatsApp dengan pesan yang sudah terisi. Tidak butuh backend.
const WA = "628153067679";

export default function Contact() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const text = [subject.trim(), message.trim()].filter(Boolean).join("\n\n");
  const href = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
  const input = "w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-2";

  return (
    <div className="max-w-xl space-y-3">
      <h1 className="text-3xl font-extrabold">Hubungi kami</h1>
      <p className="text-slate-500">Pesan akan dibuka di WhatsApp. Anda masih bisa memeriksanya sebelum mengirim.</p>
      <input className={input} placeholder="Subjek" value={subject} onChange={(e) => setSubject(e.target.value)} />
      <textarea className={input} rows={5} placeholder="Pesan" value={message} onChange={(e) => setMessage(e.target.value)} />
      <a href={message.trim() ? href : undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!message.trim()} className={`inline-block px-5 py-2 rounded-xl text-white font-semibold bg-merah ${!message.trim() && "pointer-events-none opacity-50"}`}>
        Kirim lewat WhatsApp
      </a>
    </div>
  );
}
