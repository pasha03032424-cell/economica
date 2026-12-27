// Penghitung aktivitas LOKAL: hanya menghitung yang terjadi di browser/perangkat ini.
// Tidak menyimpan data pribadi; hanya ID acak anonim, waktu, dan path halaman.
// Statistik seluruh pengguna butuh backend (Tahap 8).
const KEY = "pg-analytics";
const MAX_VIEWS = 5000;
const MAX_ACTIVITIES = 30;

const fresh = () => ({ id: Math.random().toString(36).slice(2), views: [], tools: {}, recent: [], docs: 0, quizzes: 0, activities: [] });

function load() {
  try { return { ...fresh(), ...(JSON.parse((localStorage.getItem(KEY) || "null").replaceAll("PASYA AI", "ECONOMICA AI")) || {}) }; } catch { return fresh(); }
}
function save(d) {
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* penyimpanan penuh/diblokir */ }
}
function addActivity(d, text) {
  d.activities.unshift({ t: Date.now(), text });
  d.activities.length = Math.min(d.activities.length, MAX_ACTIVITIES);
}

// Dipanggil sekali per perpindahan halaman. s=1 menandai kunjungan baru (sesi baru).
export function trackView(path) {
  const d = load();
  let s = 0;
  try {
    if (!sessionStorage.getItem("pg-session")) { sessionStorage.setItem("pg-session", "1"); s = 1; }
  } catch { /* abaikan */ }
  d.views.push({ t: Date.now(), p: path, s });
  if (d.views.length > MAX_VIEWS) d.views.splice(0, d.views.length - MAX_VIEWS);
  addActivity(d, `Membuka ${path}`);
  save(d);
}

// Dipanggil oleh setiap tool saat dipakai (mulai Tahap 3).
// Contoh: trackTool("Kalkulator IPK") atau trackTool("PDF Merger", { doc: true })
export function trackTool(name, { doc = false, quiz = false } = {}) {
  const d = load();
  d.tools[name] = (d.tools[name] || 0) + 1;
  d.recent = [name, ...d.recent.filter((n) => n !== name)].slice(0, 8);
  if (doc) d.docs += 1;
  if (quiz) d.quizzes += 1;
  addActivity(d, `Memakai ${name}`);
  save(d);
}

export const getData = load;
export function resetAnalytics() { try { localStorage.removeItem(KEY); } catch { /* abaikan */ } }

// Menambah hitungan dokumen yang berhasil diproses (Document Tools)
export function trackDoc() {
  const d = load();
  d.docs += 1;
  save(d);
}

// Menambah hitungan kuis yang selesai dikerjakan
export function trackQuiz(name) {
  const d = load();
  d.quizzes += 1;
  addActivity(d, `Menyelesaikan ${name}`);
  save(d);
}

// Mencatat satu baris aktivitas (mis. membuat postingan forum)
export function trackActivity(text) {
  const d = load();
  addActivity(d, text);
  save(d);
}
