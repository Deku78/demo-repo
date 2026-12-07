const UA =
  process.env.SEC_USER_AGENT ??
  "FraudRiskDashboard/1.0 (contact: security@example.com)";

let tickerCache: Record<string, { cik: number; title: string }> | null = null;

export async function loadTickerMap(): Promise<
  Record<string, { cik: number; title: string }>
> {
  if (tickerCache) return tickerCache;
  const res = await fetch("https://www.sec.gov/files/company_tickers.json", {
    headers: { "User-Agent": UA, Accept: "application/json" },
    next: { revalidate: 86400 },
  });
  if (!res.ok) return {};
  const raw = (await res.json()) as Record<
    string,
    { cik_str: number; ticker: string; title: string }
  >;
  const map: Record<string, { cik: number; title: string }> = {};
  for (const row of Object.values(raw)) {
    map[row.ticker.toUpperCase()] = { cik: row.cik_str, title: row.title };
  }
  tickerCache = map;
  return map;
}

export async function fetchEdgarSubmissions(
  cik: number,
): Promise<Record<string, unknown> | null> {
  const padded = String(cik).padStart(10, "0");
  const url = `https://data.sec.gov/submissions/CIK${padded}.json`;
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json" },
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;
  return (await res.json()) as Record<string, unknown>;
}

export async function searchSecSuspension(
  ticker: string,
): Promise<boolean> {
  const q = encodeURIComponent(`${ticker} trading suspension`);
  const url = `https://efts.sec.gov/LATEST/search-index?q=${q}&dateRange=custom&startdt=2023-01-01`;
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json" },
    next: { revalidate: 3600 },
  });
  if (!res.ok) return false;
  const text = await res.text();
  return text.toLowerCase().includes("trading suspension");
}