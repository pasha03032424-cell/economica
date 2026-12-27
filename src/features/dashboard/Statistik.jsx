import { useMemo, useState } from "react";
import { Eye, Users, Wrench, FileText, Gamepad2, MessagesSquare, CalendarDays, CalendarRange, Trash2 } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import StatCard from "../../components/StatCard.jsx";
import { getData, resetAnalytics } from "../../services/analytics.js";
import { pages } from "../../utils/navigation.js";

const DAY = 86400000;
const dayKey = (t) => new Date(t).toLocaleDateString("sv-SE"); // YYYY-MM-DD
const tip = { contentStyle: { background: "#111f47", border: 0, borderRadius: 8, color: "#fff" } };

// Hitung data grafik dari daftar kunjungan
function buildSeries(views, mode) {
  const now = Date.now();
  if (mode === "harian") {
    return Array.from({ length: 14 }, (_, i) => {
      const t = now - (13 - i) * DAY;
      const k = dayKey(t);
      return { label: k.slice(5), views: views.filter((v) => dayKey(v.t) === k).length };
    });
  }
  if (mode === "mingguan") {
    return Array.from({ length: 8 }, (_, i) => {
      const from = now - (8 - i) * 7 * DAY, to = from + 7 * DAY;
      return { label: i === 7 ? "Minggu ini" : `-${7 - i} mgg`, views: views.filter((v) => v.t >= from && v.t < to).length };
    });
  }
  return Array.from({ length: 6 }, (_, i) => {
    const n = new Date();
    const k = dayKey(new Date(n.getFullYear(), n.getMonth() - (5 - i), 1)).slice(0, 7);
    const m = views.filter((v) => new Date(v.t).toLocaleDateString("sv-SE").slice(0, 7) === k).length;
    return { label: k, views: m };
  });
}

export default function Statistik() {
  const [data, setData] = useState(getData);
  const [mode, setMode] = useState("harian");
  const today = dayKey(Date.now());
  const month = today.slice(0, 7);

  const s = useMemo(() => {
    const sessions = data.views.filter((v) => v.s === 1);
    const toolList = Object.entries(data.tools).map(([name, n]) => ({ name, n })).sort((a, b) => b.n - a.n).slice(0, 6);
    return {
      views: data.views.length,
      visits: sessions.length,
      today: sessions.filter((v) => dayKey(v.t) === today).length,
      month: sessions.filter((v) => dayKey(v.t).startsWith(month)).length,
      toolUse: Object.values(data.tools).reduce((a, b) => a + b, 0),
      toolList,
      series: buildSeries(data.views, mode),
    };
  }, [data, mode, today, month]);

  const forumPosts = (() => { try { return JSON.parse(localStorage.getItem("pg-forum-posts"))?.length ?? 0; } catch { return 0; } })();
  const nameOf = (path) => pages.find((p) => p.path === path)?.name ?? path;
  const reset = () => { if (confirm("Hapus semua statistik lokal di perangkat ini?")) { resetAnalytics(); setData(getData()); } };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold">Statistik penggunaan</h2>
        <p className="mt-2 text-sm rounded-xl px-4 py-3 bg-biru/10 text-biru">
          Statistik lokal: angka di bawah hanya menghitung aktivitas di browser dan perangkat ini, bukan seluruh pengunjung website.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Eye} label="Total page views" value={s.views} note="Halaman dibuka" />
        <StatCard icon={Users} label="Total kunjungan" value={s.visits} note="Sesi di perangkat ini" />
        <StatCard icon={CalendarDays} label="Kunjungan hari ini" value={s.today} note="Sesi hari ini" />
        <StatCard icon={CalendarRange} label="Kunjungan bulan ini" value={s.month} note="Sesi bulan ini" />
        <StatCard icon={Wrench} label="Penggunaan tools" value={s.toolUse} note="Total pemakaian" />
        <StatCard icon={FileText} label="Dokumen diproses" value={data.docs} note="Berhasil diproses" />
        <StatCard icon={Gamepad2} label="Kuis dikerjakan" value={data.quizzes} note="Kuis selesai" />
        <StatCard icon={MessagesSquare} label="Postingan forum" value={forumPosts} note="Forum lokal di perangkat ini" />
      </div>

      <section className="rounded-2xl p-5 border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <h2 className="font-bold text-lg">Grafik page views</h2>
          <div className="flex gap-1">
            {["harian", "mingguan", "bulanan"].map((m) => (
              <button key={m} onClick={() => setMode(m)}
                className={`px-3 py-1 rounded-lg text-sm capitalize ${mode === m ? "bg-biru text-white" : "bg-slate-100 dark:bg-white/10"}`}>{m}</button>
            ))}
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={s.series}>
              <CartesianGrid strokeDasharray="3 3" stroke="#64748b33" />
              <XAxis dataKey="label" stroke="#94a3b8" fontSize={12} />
              <YAxis allowDecimals={false} stroke="#94a3b8" fontSize={12} width={30} />
              <Tooltip {...tip} />
              <Area type="monotone" dataKey="views" name="Page views" stroke="#3b82f6" fill="#3b82f633" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-6">
        <section className="rounded-2xl p-5 border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5">
          <h2 className="font-bold text-lg mb-3">Tools paling populer</h2>
          {s.toolList.length === 0 ? (
            <p className="text-sm text-slate-500">Belum ada penggunaan tools.</p>
          ) : (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={s.toolList} layout="vertical">
                  <XAxis type="number" allowDecimals={false} stroke="#94a3b8" fontSize={12} />
                  <YAxis type="category" dataKey="name" width={110} stroke="#94a3b8" fontSize={12} />
                  <Tooltip {...tip} />
                  <Bar dataKey="n" name="Dipakai" fill="#e11d48" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        <section className="rounded-2xl p-5 border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5">
          <h2 className="font-bold text-lg mb-3">Aktivitas terbaru</h2>
          <ul className="space-y-2 text-sm max-h-56 overflow-y-auto">
            {data.activities.length === 0 && <li className="text-slate-500">Belum ada aktivitas.</li>}
            {data.activities.slice(0, 10).map((a, i) => (
              <li key={i} className="flex justify-between gap-3">
                <span>{a.text.startsWith("Membuka ") ? `Membuka ${nameOf(a.text.slice(8))}` : a.text}</span>
                <span className="text-slate-500 shrink-0">{new Date(a.t).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <button onClick={reset} className="mt-4 inline-flex items-center gap-2 text-sm text-rose-600 hover:underline"><Trash2 size={14} />Hapus statistik lokal</button>
    </div>
  );
}
