import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { MessageSquareQuote, ThumbsUp, TrendingUp, TrendingDown, Minus } from "lucide-react";
import Stars from "./Stars.jsx";
import { panel, btn2 } from "../productivity/ui.js";

export const PERIODS = [{ days: 7, label: "7 hari" }, { days: 30, label: "30 hari" }, { days: 90, label: "90 hari" }, { days: 365, label: "1 tahun" }];
const num = (n) => n.toLocaleString("id-ID");
const shortDate = (d) => new Date(`${d}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "short" });
const longDate = (d) => new Date(`${d}T00:00:00`).toLocaleDateString("id-ID", { dateStyle: "long" });

function change(total, prev) {
  if (!prev) return { icon: Minus, value: "—", note: "Belum ada data di periode sebelumnya", tone: "" };
  const pct = Math.round(((total - prev) / prev) * 100);
  return {
    icon: pct > 0 ? TrendingUp : pct < 0 ? TrendingDown : Minus,
    value: `${pct > 0 ? "+" : ""}${num(pct)}%`,
    note: `${num(total)} sekarang, ${num(prev)} sebelumnya`,
    tone: pct > 0 ? "text-emerald-600 dark:text-emerald-400" : pct < 0 ? "text-merah" : "",
  };
}

function Metric({ icon: Icon, label, value, note, tone = "" }) {
  return (
    <div className={`${panel} !p-4 flex items-center gap-4 shadow-sm`}>
      <span className="grid place-items-center w-10 h-10 shrink-0 rounded-lg bg-navy text-white dark:bg-white/10"><Icon size={18} /></span>
      <div className="min-w-0">
        <p className="text-sm text-slate-500">{label}</p>
        <p className={`text-2xl font-extrabold tabular-nums ${tone}`}>{value}</p>
        <p className="text-xs text-slate-500">{note}</p>
      </div>
    </div>
  );
}

export default function StatsPanel({ stats, days, onDays, rating, onRating, loading, error, onRetry }) {
  const label = PERIODS.find((p) => p.days === days).label;
  return (
    <section className="space-y-4" aria-busy={loading}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-bold text-lg">Statistik ulasan</h2>
        <div className="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-white/10" role="group" aria-label="Periode statistik">
          {PERIODS.map((p) => (
            <button key={p.days} onClick={() => onDays(p.days)} aria-pressed={days === p.days}
              className={`px-3 py-1.5 rounded-lg text-sm ${days === p.days ? "bg-white text-navy font-semibold shadow-sm dark:bg-biru dark:text-white" : ""}`}>{p.label}</button>
          ))}
        </div>
      </div>

      {error ? (
        <div className={`${panel} space-y-2`} role="alert"><p className="text-rose-600 text-sm">{error}</p><button className={btn2} onClick={onRetry}>Coba lagi</button></div>
      ) : !stats ? (
        <p className={`${panel} text-slate-500`} role="status">Memuat statistik…</p>
      ) : stats.all_total === 0 ? (
        <div className={`${panel} text-center py-10`}>
          <MessageSquareQuote className="mx-auto text-biru" size={32} />
          <p className="font-bold mt-3">Belum ada ulasan</p>
          <p className="text-sm text-slate-500 mt-1">Statistik dan grafik muncul setelah ulasan pertama masuk. Jadilah yang pertama.</p>
        </div>
      ) : (
        <div className={`space-y-4 ${loading ? "opacity-60" : ""}`}>
          <div className="grid gap-4 lg:grid-cols-[1.7fr_1fr]">
            <div className="rounded-2xl bg-navy text-white p-5 sm:p-6 border border-white/10 shadow-lg grid gap-6 sm:grid-cols-[auto_1fr] items-center">
              <div>
                <p className="text-sm text-slate-300">Rata-rata rating</p>
                <p className="text-6xl font-extrabold tabular-nums">{stats.average == null ? "—" : Number(stats.average).toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</p>
                <Stars value={Number(stats.average ?? 0)} size={20} className="text-rose-500" />
              </div>
              <ul className="space-y-1" aria-label="Distribusi rating. Pilih baris untuk menyaring daftar ulasan.">
                {[5, 4, 3, 2, 1].map((n) => {
                  const count = stats.distribution[n];
                  const pct = stats.total ? (count / stats.total) * 100 : 0;
                  return (
                    <li key={n}>
                      <button onClick={() => onRating(rating === n ? null : n)} aria-pressed={rating === n}
                        aria-label={`Bintang ${n}: ${count} ulasan. Saring daftar.`}
                        className={`w-full grid grid-cols-[2.5rem_1fr_3rem] items-center gap-2 rounded-lg px-2 py-1 text-sm hover:bg-white/10 ${rating === n ? "bg-white/15 font-semibold" : ""}`}>
                        <span className="text-left">{n} ★</span>
                        <span className="h-2 rounded-full bg-white/10 overflow-hidden"><span className="block h-full rounded-full bg-rose-500 transition-all duration-500 motion-reduce:transition-none" style={{ width: `${pct}%` }} /></span>
                        <span className="text-right tabular-nums">{num(count)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <Metric icon={MessageSquareQuote} label="Total ulasan" value={num(stats.total)} note={`${label} terakhir · ${num(stats.all_total)} sepanjang waktu`} />
              <Metric icon={ThumbsUp} label="Ulasan positif" value={stats.positive_pct == null ? "—" : `${Number(stats.positive_pct).toLocaleString("id-ID")}%`} note="Rating 4 dan 5 bintang" />
              <Metric label={`Dibanding ${label} sebelumnya`} {...change(stats.total, stats.previous_total)} />
            </div>
          </div>

          <div className={`${panel} shadow-sm`}>
            <h3 className="font-bold mb-3">Aktivitas ulasan harian</h3>
            {stats.total === 0 ? (
              <p className="text-sm text-slate-500 py-8 text-center">Tidak ada ulasan dalam {label} terakhir. Pilih periode yang lebih panjang.</p>
            ) : (
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats.daily} margin={{ top: 5, right: 8, bottom: 0, left: 0 }}>
                    <CartesianGrid vertical={false} stroke="var(--rv-grid)" />
                    <XAxis dataKey="date" tickFormatter={shortDate} stroke="var(--rv-axis)" fontSize={12} minTickGap={28} tickLine={false} />
                    <YAxis allowDecimals={false} stroke="var(--rv-axis)" fontSize={12} width={32} tickLine={false} axisLine={false} />
                    <Tooltip labelFormatter={longDate} contentStyle={{ background: "#14213d", border: 0, borderRadius: 8, color: "#fff" }} itemStyle={{ color: "#fff" }} />
                    <Area type="monotone" dataKey="count" name="Ulasan" stroke="var(--rv-line)" strokeWidth={2} fill="var(--rv-line)" fillOpacity={0.15} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
