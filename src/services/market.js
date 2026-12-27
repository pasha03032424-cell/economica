// Data market dari API publik tanpa key, dengan cache localStorage + pembatasan request.
const TTL = 5 * 60e3, MIN_GAP = 60e3;
const pending = new Map();
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

async function cached(key, url, parse, force) {
  const k = "pg-market:" + key, old = read(k), age = old ? Date.now() - old.at : Infinity;
  if (age < (force ? MIN_GAP : TTL)) return old;
  if (pending.has(k)) return pending.get(k);
  const job = (async () => {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(12000) });
      if (!res.ok) throw new Error(res.status === 429 ? "Batas request API tercapai, coba lagi sebentar." : `API gagal (${res.status}).`);
      const out = { at: Date.now(), data: parse(await res.json()) };
      try { localStorage.setItem(k, JSON.stringify(out)); } catch { /* penuh */ }
      return out;
    } catch (e) {
      if (old) return { ...old, stale: true };
      throw e;
    } finally { pending.delete(k); }
  })();
  pending.set(k, job);
  return job;
}

export const COINS = { bitcoin: "Bitcoin", ethereum: "Ethereum", binancecoin: "BNB", solana: "Solana", ripple: "XRP", "pax-gold": "Emas (PAXG, ±1 troy oz)" };
const CG = "https://api.coingecko.com/api/v3";
const FX = "https://api.frankfurter.dev/v1";
const day = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);

export const getPrices = (force) => cached("prices",
  `${CG}/simple/price?ids=${Object.keys(COINS)}&vs_currencies=usd,idr&include_24hr_change=true`, (j) => j, force);

export const getChart = (id, days, force) => id === "usd"
  // Kurs ECB hanya terbit per hari kerja, jadi rentang pendek diperlebar.
  ? cached(`usd:${days}`, `${FX}/${day(Math.max(days, 7))}..?base=USD&symbols=IDR`,
      (j) => Object.entries(j.rates).map(([d, r]) => ({ t: Date.parse(d), v: r.IDR })), force)
  : cached(`${id}:${days}`, `${CG}/coins/${id}/market_chart?vs_currency=usd&days=${days}`,
      (j) => j.prices.map(([t, v]) => ({ t, v })), force);
