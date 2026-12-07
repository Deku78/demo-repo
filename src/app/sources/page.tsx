const SOURCES = [
  {
    name: "GoPlus Security API",
    role: "Multi-chain honeypot, tax, mint, holder signals",
    auth: "GOPLUS_ACCESS_TOKEN (optional on some tiers)",
    url: "https://gopluslabs.io/en/security-api",
  },
  {
    name: "DexScreener",
    role: "DEX liquidity, volume, pair age",
    auth: "None (public rate limits)",
    url: "https://docs.dexscreener.com/api/reference",
  },
  {
    name: "CoinGecko",
    role: "Token metadata fallback",
    auth: "COINGECKO_API_KEY (optional Pro)",
    url: "https://www.coingecko.com/en/api",
  },
  {
    name: "CryptoScamDB",
    role: "Community scam address index",
    auth: "None",
    url: "https://cryptoscamdb.org/",
  },
  {
    name: "SEC EDGAR + EFTS",
    role: "CIK resolution, filings, suspension search",
    auth: "SEC_USER_AGENT header (required)",
    url: "https://www.sec.gov/search-filings/edgar-application-programming-interfaces",
  },
];

export default function SourcesPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-[#f3f4f6]">Data sources</h1>
        <p className="mt-2 text-sm text-[#9ca3af]">
          All third-party calls are proxied server-side. Keys never ship to the browser.
        </p>
      </header>
      <ul className="space-y-3">
        {SOURCES.map((s) => (
          <li
            key={s.name}
            className="rounded border border-[#1e242c] bg-[#0f1218] px-4 py-3"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-mono text-sm text-[#e5e7eb]">{s.name}</h2>
              <a
                href={s.url}
                className="font-mono text-[10px] text-[#3dd68c] hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                docs
              </a>
            </div>
            <p className="mt-1 text-sm text-[#9ca3af]">{s.role}</p>
            <p className="mt-2 font-mono text-[10px] text-[#6b7280]">Auth: {s.auth}</p>
          </li>
        ))}
      </ul>
      <p className="font-mono text-[11px] text-[#6b7280]">
        Equities beta: licensed quote feeds (Polygon, IEX) intentionally omitted — wire when commercial
        redistribution is ready.
      </p>
      <div className="rounded border border-amber-900/40 bg-amber-950/20 p-4 font-mono text-[11px] text-amber-200/90">
        Local <span className="text-amber-100">npm run dev</span> uses sample enrichment by default
        (amber SAMPLE DATA banner on results). Production uses live vendors when reachable; set{" "}
        <span className="text-amber-100">USE_LIVE_ENRICHMENT=1</span> locally to exercise real APIs.
      </div>
    </div>
  );
}