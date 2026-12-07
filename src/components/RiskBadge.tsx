import type { RiskBand } from "@/lib/types";

const STYLES: Record<RiskBand, string> = {
  low: "bg-emerald-950/50 text-emerald-300 border-emerald-800/60",
  medium: "bg-amber-950/40 text-amber-200 border-amber-800/50",
  high: "bg-orange-950/50 text-orange-200 border-orange-800/50",
  critical: "bg-red-950/60 text-red-200 border-red-700/60",
};

export function RiskBadge({ band, score }: { band: RiskBand; score: number }) {
  return (
    <div className="flex items-end gap-4">
      <div
        className={`rounded border px-3 py-1 font-mono text-xs uppercase tracking-wider ${STYLES[band]}`}
      >
        {band}
      </div>
      <div>
        <ScoreDisplay score={score} />
        <p className="font-mono text-[10px] text-[#6b7280]">weighted rules v1 · 0–100</p>
      </div>
    </div>
  );
}

function ScoreDisplay({ score }: { score: number }) {
  return (
    <p className="font-mono text-4xl font-medium tabular-nums tracking-tight text-[#f3f4f6]">
      {score}
      <span className="text-lg text-[#6b7280]">/100</span>
    </p>
  );
}