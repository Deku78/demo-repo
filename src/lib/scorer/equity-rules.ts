import { THRESHOLDS, WEIGHTS } from "../thresholds";
import type { EquityFeatures, RiskBand, SignalReason } from "../types";
import { bandFromScore } from "./crypto-rules";

export { bandFromScore };

export function scoreEquityRules(
  f: EquityFeatures,
  asOf: string,
): { score: number; reasons: SignalReason[] } {
  if (f.allowlisted) {
    return {
      score: 6,
      reasons: [
        {
          id: "allowlist-equity",
          severity: "low",
          title: "Allowlisted large-cap equity",
          detail: "Shortcut for major listing — regulatory signals still apply if triggered.",
          source: "internal allowlist",
          asOf,
        },
      ],
    };
  }

  let score = 18;
  const reasons: SignalReason[] = [];
  const T = THRESHOLDS.equity;
  const W = WEIGHTS.equity;

  reasons.push({
    id: "equity-beta",
    severity: "medium",
    title: "Equities pathway (beta)",
    detail:
      "Fewer market microstructure signals without licensed quote feed; EDGAR + suspension search only.",
    source: "product",
    asOf,
  });

  const add = (
    id: string,
    severity: RiskBand,
    title: string,
    detail: string,
    weight: number,
    thresholdRef: string,
    source: string,
  ) => {
    score += weight;
    reasons.push({
      id,
      severity,
      title,
      detail,
      weight,
      thresholdRef,
      source,
      asOf,
    });
  };

  if (f.otcTier || f.exchange?.toUpperCase().includes("OTC")) {
    add(
      "otc-tier",
      "medium",
      "OTC / limited disclosure tier",
      `Listing context: ${f.otcTier ?? f.exchange ?? "OTC"}.`,
      W.otcBaseline,
      "§3.3 OTC Pink baseline elevated",
      "SEC EDGAR",
    );
  }

  if (
    f.marketCapUsd !== undefined &&
    f.marketCapUsd < T.microcapUsd &&
    f.avgDailyVolumeUsd !== undefined &&
    f.avgDailyVolumeUsd < T.thinLiquidityDailyUsd
  ) {
    add(
      "microcap-thin",
      "high",
      "Microcap with thin liquidity",
      `Mcap ~$${(f.marketCapUsd / 1e6).toFixed(1)}M, ADV ~$${(f.avgDailyVolumeUsd / 1e3).toFixed(0)}k.`,
      W.microcap + W.thinVolume,
      "§3.3 mcap < $50M & ADV < $5M",
      "market (fixture when missing)",
    );
  }

  if (
    f.priceChange5dPct !== undefined &&
    f.volumeMultiple5d !== undefined &&
    f.priceChange5dPct > T.pumpPrice5dPct &&
    f.volumeMultiple5d > T.pumpVolumeMultiple
  ) {
    add(
      "pump-shape",
      "high",
      "Pump-shaped price + volume",
      `+${f.priceChange5dPct.toFixed(0)}% / 5d with ${f.volumeMultiple5d.toFixed(1)}× volume vs baseline.`,
      W.pumpShape,
      "§3.3 >50% / 5d & >5× volume",
      "market (fixture when missing)",
    );
  }

  if (f.shellIndicators) {
    add(
      "shell",
      "high",
      "Shell issuer indicators",
      "Frequent name changes or empty SIC — common pump vehicle pattern.",
      W.shell,
      "§3.3 shell indicators",
      "SEC EDGAR",
    );
  }

  if (f.promotionDetected) {
    add(
      "promotion",
      "high",
      "Active promotion pattern (beta)",
      "Paid tout / spam campaign heuristic (stub — wire news NLP in Phase B).",
      W.promotion,
      "§3.3 promotion → high",
      "off-chain (stub)",
    );
  }

  score = Math.min(100, Math.max(0, score));
  return { score, reasons };
}