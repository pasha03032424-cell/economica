import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

// Pustaka PDF.js dimuat hanya saat dibutuhkan agar halaman lain tetap ringan
let lib;
export async function openPdf(file) {
  lib ??= await import("pdfjs-dist");
  lib.GlobalWorkerOptions.workerSrc = workerUrl;
  try { return await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise; }
  catch (e) { throw new Error(e?.name === "PasswordException" ? "PDF ini dilindungi password dan tidak bisa dibuka." : "PDF tidak bisa dibaca. File mungkin rusak."); }
}
// Gambar satu halaman ke canvas. Ukuran dibatasi (±40 juta piksel) agar browser tidak kehabisan memori.
export async function renderToCanvas(pdf, n, scale) {
  const page = await pdf.getPage(n);
  let vp = page.getViewport({ scale });
  const cap = Math.sqrt(4e7 / (vp.width * vp.height));
  if (cap < 1) vp = page.getViewport({ scale: scale * cap });
  const c = document.createElement("canvas");
  c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
  await page.render({ canvasContext: c.getContext("2d"), viewport: vp, background: "#ffffff" }).promise;
  return c;
}
export const toBlob = (c, type, q) => new Promise((res) => c.toBlob(res, type, q));
export async function pageText(pdf, n) {
  const t = await (await pdf.getPage(n)).getTextContent();
  return t.items.map((i) => i.str + (i.hasEOL ? "\n" : " ")).join("").replace(/[ \t]+\n/g, "\n").trim();
}
