import { useCallback, useEffect, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { COINS, getPrices, getChart } from "../services/market.js";

const RANGES = [[1, "1 hari"], [7, "7 hari"], [30, "30 hari"], [365, "1 tahun"]];
const money = (v, c) => new Intl.NumberFormat("id-ID", { style: "currency", currency: c, maximumFractionDigits: c === "IDR" ? 0 : v < 10 ? 4 : 2 }).format(v);
const jam = (t) => new Date(t).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
const card = "rounded-2xl border border-slate-200 bg-white p-4 text-left dark:border-slate-700 dark:bg-navy";

function useData(fn) {
  const [s, set] = useState({ loading: true });
  useEffect(() => {
    let live = true;
    set((o) => (o.key === fn ? { ...o, loading: true } : { loading: true }));
    fn().then((r) => live && set({ ...r, key: fn }), (e) => live && set({ error: e.message, key: fn }));
    return () => { live = false; };
  }, [fn]);
  return s;
}

const Change = ({ v }) => v == null ? <span className="text-slate-500">-</span> :
  <span className={v >= 0 ? "text-emerald-600" : "text-rose-600"}>{v >= 0 ? "▲" : "▼"} {Math.abs(v).toFixed(2)}%</span>;

export default function Market() {
  const [id, setId] = useState("bitcoin");
  const [days, setDays] = useState(1);
  const [n, setN] = useState(0); // naik setiap kali tombol Perbarui ditekan
  const prices = useData(useCallback(() => getPrices(n > 0), [n]));
  const chart = useData(useCallback(() => getChart(id, days, n > 0), [id, days, n]));
  const fx = useData(useCallback(() => getChart("usd", 7, n > 0), [n]));
  const last = fx.data?.at(-1), prev = fx.data?.at(-2);
  const cur = id === "usd" ? "IDR" : "USD";
  const items = [
    ...Object.entries(COINS).map(([k, name]) => {
      const p = prices.data?.[k];
      return { k, name, price: p && money(p.usd, "USD"), sub: p && money(p.idr, "IDR"), ch: p?.usd_24h_change, state: prices };
    }),
    { k: "usd", name: "USD / IDR", price: last && money(last.v, "IDR"), sub: last && "Kurs harian " + new Date(last.t).toLocaleDateString("id-ID"), ch: prev && (last.v / prev.v - 1) * 100, state: fx },
  ];
  const pick = (on) => `rounded-xl px-3 py-1.5 text-sm font-semibold ${on ? "bg-merah text-white" : "border border-slate-200 dark:border-slate-700"}`;
  const notice = prices.error || fx.error;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold">Market Harian</h1>
          <p className="text-sm text-slate-500">{prices.at ? `Diperbarui ${jam(prices.at)}${prices.stale ? " (data cache lama)" : ""}` : "Memuat data…"}</p>
        </div>
        <button className={pick(true)} onClick={() => setN(n + 1)}>Perbarui</button>
      </div>
      {notice && <p role="alert" className="text-sm text-rose-600">{notice}</p>}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((i) => (
          <button key={i.k} onClick={() => setId(i.k)} aria-pressed={id === i.k} className={`${card} ${id === i.k ? "ring-2 ring-biru" : ""}`}>
            <p className="text-sm font-semibold">{i.name}</p>
            {i.state.loading && !i.price ? <div className="mt-2 h-10 animate-pulse rounded bg-slate-200 dark:bg-slate-700" /> : i.price ? (
              <>
                <p className="text-xl font-bold">{i.price}</p>
                <p className="text-xs text-slate-500">{i.sub}</p>
                <p className="text-sm"><Change v={i.ch} /> <span className="text-xs text-slate-500">{i.k === "usd" ? "vs hari kerja sebelumnya" : "24 jam"}</span></p>
              </>
            ) : <p className="text-sm text-slate-500">Data tidak tersedia</p>}
          </button>
        ))}
      </div>

      <section className={card}>
        <div className="mb-3 flex flex-wrap gap-2">
          {RANGES.map(([d, l]) => <button key={d} className={pick(days === d)} onClick={() => setDays(d)}>{l}</button>)}
        </div>
        <h2 className="font-semibold">{id === "usd" ? "USD / IDR" : COINS[id]} ({cur})</h2>
        {id === "usd" && days < 7 && <p className="text-xs text-slate-500">Kurs tidak tersedia per jam; menampilkan 7 hari.</p>}
        <div className="h-72">
          {chart.loading && !chart.data ? <div className="h-full animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
            : chart.error ? <p role="alert" className="text-rose-600">{chart.error}</p>
            : !chart.data?.length ? <p className="text-slate-500">Belum ada data untuk rentang ini.</p>
            : (
              <ResponsiveContainer>
                <AreaChart data={chart.data}>
                  <XAxis dataKey="t" minTickGap={40} fontSize={11} tickFormatter={(t) => new Date(t).toLocaleString("id-ID", days === 1 && id !== "usd" ? { hour: "2-digit", minute: "2-digit" } : { day: "numeric", month: "short" })} />
                  <YAxis domain={["auto", "auto"]} width={70} fontSize={11} tickFormatter={(v) => v.toLocaleString("id-ID", { notation: "compact", maximumFractionDigits: 2 })} />
                  <Tooltip labelFormatter={jam} formatter={(v) => [money(v, cur), "Harga"]} />
                  <Area dataKey="v" stroke="#2f5fb3" fill="#2f5fb3" fillOpacity={0.12} />
                </AreaChart>
              </ResponsiveContainer>
            )}
        </div>
      </section>

      <p className="text-xs text-slate-500">
        Sumber: <a className="underline" href="https://www.coingecko.com" target="_blank" rel="noreferrer">CoinGecko</a> (kripto; emas memakai token PAX Gold sebagai pendekatan, bukan harga spot atau Antam) dan <a className="underline" href="https://frankfurter.dev" target="_blank" rel="noreferrer">Frankfurter</a> (kurs referensi). Hanya informasi, bukan saran investasi.
      </p>
    </div>
  );
}
