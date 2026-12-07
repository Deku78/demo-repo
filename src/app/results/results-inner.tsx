import { DemoBanner } from "@/components/DemoBanner";
import { RawPanels } from "@/components/RawPanels";
import { ReportForm } from "@/components/ReportForm";
import { RiskBadge } from "@/components/RiskBadge";
import { SearchForm } from "@/components/SearchForm";
import { EmptySignalsFallback } from "@/components/EmptySignals";
import { SignalList } from "@/components/SignalList";
import { parseLookup } from "@/lib/parse-input";
import { runScan } from "@/lib/scorer";

export async function ResultsInner({
  q,
  chain,
  demo,
}: {
  q: string;
  chain?: string;
  demo: boolean;
}) {
  const input = parseLookup(q, chain);
  const result = await runScan(input, { forceDemo: demo });

  const identity =
    result.features.assetClass === "crypto"
      ? `${result.features.symbol ?? "token"} · ${result.features.chain}`
      : `${result.features.ticker} · ${result.features.companyName ?? "equity"}`;

  return (
    <div className="space-y-8">
      <div className="max-w-xl">
        <SearchForm initialQ={q} />
      </div>
      <DemoBanner demoMode={result.meta.demoMode} />
      <header className="flex flex-col gap-4 border-b border-[#1e242c] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#6b7280]">
            {result.features.assetClass === "crypto" ? "On-chain asset" : "Equity · beta"}
          </p>
          <h1 className="mt-2 font-mono text-xl text-[#f3f4f6]">{identity}</h1>
          {result.features.assetClass === "crypto" && (
            <p className="mt-1 break-all font-mono text-xs text-[#6b7280]">
              {result.features.address}
            </p>
          )}
        </div>
        <RiskBadge band={result.band} score={result.score} />
      </header>

      {result.gatesTriggered.length > 0 && (
        <div className="rounded border border-red-900/50 bg-red-950/20 px-4 py-3 font-mono text-xs text-red-200/90">
          Hard gates: {result.gatesTriggered.join(", ")} — score floored to critical band.
        </div>
      )}

      {result.reviewQueued && (
        <div className="rounded border border-[#2a323d] bg-[#141820] px-4 py-3 font-mono text-xs text-[#9ca3af]">
          Borderline score ({result.score}) queued for human review (40–70 band).
        </div>
      )}

      <section className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <h2 className="mb-3 font-mono text-[11px] uppercase tracking-widest text-[#6b7280]">
            Triggered signals ({result.reasons.length})
          </h2>
          {result.reasons.length > 0 ? (
            <SignalList reasons={result.reasons} />
          ) : (
            <EmptySignalsFallback />
          )}
        </div>
        <aside className="space-y-4">
          <div className="rounded border border-[#1e242c] bg-[#0f1218] p-4 font-mono text-[11px] text-[#9ca3af]">
            <p>
              <span className="text-[#6b7280]">scan_id</span> {result.id}
            </p>
            <p className="mt-2">
              <span className="text-[#6b7280]">sources</span>{" "}
              {result.meta.sources.join(", ") || "—"}
            </p>
            <p className="mt-2">
              <span className="text-[#6b7280]">as_of</span> {result.meta.fetchedAt}
            </p>
          </div>
          <ReportForm scanId={result.id} />
        </aside>
      </section>

      <RawPanels features={result.features} />
    </div>
  );
}