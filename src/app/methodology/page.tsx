import { THRESHOLDS } from "@/lib/thresholds";

export default function MethodologyPage() {
  return (
    <article className="prose-invert max-w-3xl space-y-8 text-sm text-[#9ca3af]">
      <header>
        <h1 className="text-2xl font-semibold text-[#f3f4f6]">Methodology</h1>
        <p className="mt-2 leading-relaxed">
          Rules engine v1 — hard gates before weighted scoring. Outputs are risk{" "}
          <em className="text-[#e5e7eb]">bands</em>, not buy/sell calls.
        </p>
      </header>

      <section>
        <h2 className="font-mono text-xs uppercase tracking-widest text-[#6b7280]">
          Hard gates (immediate critical)
        </h2>
        <ul className="mt-3 list-inside list-disc space-y-1">
          <li>Honeypot / failed sell simulation (EVM)</li>
          <li>Verified scam database address hit</li>
          <li>Solana fake-token impersonation flag</li>
          <li>SEC trading suspension match (equities)</li>
        </ul>
      </section>

      <section>
        <h2 className="font-mono text-xs uppercase tracking-widest text-[#6b7280]">
          Crypto weighted signals (excerpt)
        </h2>
        <table className="mt-3 w-full border-collapse font-mono text-xs">
          <thead>
            <tr className="border-b border-[#1e242c] text-left text-[#6b7280]">
              <th className="py-2 pr-4">Signal</th>
              <th className="py-2">MVP threshold</th>
            </tr>
          </thead>
          <tbody className="text-[#d1d5db]">
            <tr className="border-b border-[#1e242c]/60">
              <td className="py-2 pr-4">Top-10 holders</td>
              <td className="py-2">
                &gt;{THRESHOLDS.crypto.top10HighPct}% high · &gt;{THRESHOLDS.crypto.top10MediumPct}%
                medium
              </td>
            </tr>
            <tr className="border-b border-[#1e242c]/60">
              <td className="py-2 pr-4">Transfer tax</td>
              <td className="py-2">
                &gt;{THRESHOLDS.crypto.taxMediumPct}% medium · &gt;{THRESHOLDS.crypto.taxHighPct}% high
              </td>
            </tr>
            <tr className="border-b border-[#1e242c]/60">
              <td className="py-2 pr-4">Liquidity</td>
              <td className="py-2">&lt; ${THRESHOLDS.crypto.liquidityMediumUsd.toLocaleString()} medium</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Token age</td>
              <td className="py-2">
                &lt;{THRESHOLDS.crypto.ageMediumHours}h medium · &lt;{THRESHOLDS.crypto.ageHighHours}h high
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2 className="font-mono text-xs uppercase tracking-widest text-[#6b7280]">
          Score bands
        </h2>
        <p className="mt-3 font-mono text-xs leading-relaxed">
          0–34 low · 35–69 medium (human review queue) · 70–100 high · gates force critical @ 95
        </p>
      </section>

      <section className="rounded border border-[#1e242c] bg-[#0f1218] p-4 text-xs">
        <p>
          This UI is educational. Patterns are described as associated with historical fraud cases —
          not accusations against specific issuers. Re-calibrate thresholds with your own false-positive
          budget before production monetization.
        </p>
      </section>
    </article>
  );
}