import { info } from "./data.js";
import { materials, glossary } from "../education/data.js";

// ECONOMICA AI mode lokal: mencari kecocokan kata kunci di data ECONOMICA. BUKAN AI sungguhan.
const STOP = new Set("yang dan di apa itu adalah bagaimana cara untuk dari ke saya ingin tahu tentang dengan atau ada apakah jelaskan sebutkan mengapa kenapa dong tolong ini".split(" "));
const docs = [
  ...info.map((i) => ({ title: i.judul, text: `${i.ringkasan} ${i.isi}`, link: { label: i.sumber, url: i.url } })),
  ...materials.map(([, c, t, b]) => ({ title: t, text: b, tag: c })),
  ...glossary.map(([t, d]) => ({ title: t, text: d, tag: "Kamus" })),
];

export function answer(question) {
  const words = question.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP.has(w));
  const scored = docs.map((d) => {
    const title = d.title.toLowerCase(), body = d.text.toLowerCase();
    return { d, s: words.reduce((a, w) => a + (title.includes(w) ? 3 : 0) + (body.includes(w) ? 1 : 0), 0) };
  }).filter((x) => x.s >= 2).sort((a, b) => b.s - a.s).slice(0, 2);

  if (!scored.length) return { text: "Saya belum menemukan jawabannya di data ECONOMICA. Coba kata kunci lain, misalnya \"KIP Kuliah\" atau \"sila ketiga\", atau cek langsung situs resmi pemerintah.", sources: [{ label: "Indonesia.go.id", url: "https://indonesia.go.id" }] };
  return {
    text: scored.map(({ d }) => `${d.title}\n${d.text}`).join("\n\n"),
    sources: scored.filter(({ d }) => d.link).map(({ d }) => d.link),
  };
}
