import { DemoScanLinks } from "@/components/DemoScanLinks";
import { SearchForm } from "@/components/SearchForm";

export default function HomePage() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <section>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3dd68c]">
          Fraud warning layer
        </p>
        <h1 className="mt-3 max-w-xl text-3xl font-semibold leading-tight tracking-tight text-[#f3f4f6] sm:text-4xl">
          Scan tokens and tickers before you allocate capital.
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#9ca3af]">
          Rules-first scoring with hard gates (honeypot, scam DB, SEC suspension), weighted heuristics
          from our research thresholds, and per-signal provenance. Crypto is production-shaped; equities
          ship as beta with EDGAR-first signals.
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-4 font-mono text-xs text-[#6b7280] sm:grid-cols-3">
          <div>
            <dt className="text-[#9ca3af]">Chains</dt>
            <dd className="mt-1 text-[#e5e7eb]">EVM + Solana</dd>
          </div>
          <div>
            <dt className="text-[#9ca3af]">Equities</dt>
            <dd className="mt-1 text-[#e5e7eb]">Beta</dd>
          </div>
          <div>
            <dt className="text-[#9ca3af]">Engine</dt>
            <dd className="mt-1 text-[#e5e7eb]">rules v1</dd>
          </div>
        </dl>
      </section>
      <section className="rounded-lg border border-[#1e242c] bg-[#0f1218] p-6">
        <SearchForm />
        <DemoScanLinks />
        <p className="mt-4 font-mono text-[10px] leading-relaxed text-[#6b7280]">
          In <span className="text-[#9ca3af]">npm run dev</span>, scans use labeled sample data by default.
          Set <span className="text-[#9ca3af]">USE_LIVE_ENRICHMENT=1</span> to call live APIs locally.
        </p>
      </section>
    </div>
  );
}