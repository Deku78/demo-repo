import type { AssetFeatures, RiskBand, SignalReason } from "../types";

export interface GateResult {
  triggered: boolean;
  score: number;
  band: RiskBand;
  gates: string[];
  reasons: SignalReason[];
}

export function applyHardGates(features: AssetFeatures, asOf: string): GateResult | null {
  const reasons: SignalReason[] = [];
  const gates: string[] = [];

  if (features.assetClass === "crypto") {
    if (features.isHoneypot || features.canSell === false) {
      gates.push("honeypot");
      reasons.push({
        id: "gate-honeypot",
        severity: "critical",
        title: "Sell simulation / honeypot flag",
        detail:
          "On-chain security signals indicate you may be unable to sell after buying. This is a direct loss vector.",
        thresholdRef: "§3.1 honeypot → critical",
        source: "GoPlus",
        asOf,
      });
    }
    if (features.scamListHit) {
      gates.push("scam_list");
      reasons.push({
        id: "gate-scam-list",
        severity: "critical",
        title: "Verified scam database hit",
        detail: "Contract address appears in a community scam address index.",
        thresholdRef: "§3.1 scam list → critical",
        source: "CryptoScamDB",
        asOf,
      });
    }
    if (features.fakeToken) {
      gates.push("fake_token");
      reasons.push({
        id: "gate-fake-token",
        severity: "critical",
        title: "Impersonation / fake token flag",
        detail: "Vendor flagged this mint as impersonating a known asset.",
        thresholdRef: "§3.2 fake token → critical",
        source: "GoPlus",
        asOf,
      });
    }
  }

  if (features.assetClass === "equity" && features.secSuspension) {
    gates.push("sec_suspension");
    reasons.push({
      id: "gate-sec-suspension",
      severity: "critical",
      title: "SEC trading suspension signal",
      detail:
        "Full-text SEC index matched trading suspension language for this ticker (24mo window).",
      thresholdRef: "§3.3 SEC suspension → critical",
      source: "SEC EFTS",
      asOf,
    });
  }

  if (gates.length === 0) return null;

  return {
    triggered: true,
    score: 95,
    band: "critical",
    gates,
    reasons,
  };
}