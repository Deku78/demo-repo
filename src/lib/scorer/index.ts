import { createHash } from "crypto";
import { enrichCrypto } from "../enrichers/crypto";
import { enrichEquity } from "../enrichers/equity";
import type { LookupInput, ScanResult } from "../types";
import { applyHardGates } from "./gates";
import { bandFromScore, scoreCryptoRules } from "./crypto-rules";
import { scoreEquityRules } from "./equity-rules";

export async function runScan(
  input: LookupInput,
  opts?: { forceDemo?: boolean },
): Promise<ScanResult> {
  const fetchedAt = new Date().toISOString();
  const id = createHash("sha256")
    .update(`${input.raw}:${input.assetClass}:${fetchedAt}`)
    .digest("hex")
    .slice(0, 16);

  if (input.assetClass === "crypto") {
    const { features, demoMode, sources } = await enrichCrypto(
      input,
      opts?.forceDemo,
    );
    const gate = applyHardGates(features, fetchedAt);
    if (gate) {
      return {
        id,
        input,
        score: gate.score,
        band: gate.band,
        reasons: gate.reasons,
        features,
        meta: { demoMode, sources, fetchedAt },
        reviewQueued: false,
        gatesTriggered: gate.gates,
      };
    }

    const { score, reasons } = scoreCryptoRules(features, fetchedAt);
    const band = bandFromScore(score);
    const reviewQueued = score >= 40 && score < 70;

    return {
      id,
      input,
      score,
      band,
      reasons,
      features,
      meta: { demoMode, sources, fetchedAt },
      reviewQueued,
      gatesTriggered: [],
    };
  }

  const { features, demoMode, sources } = await enrichEquity(
    input,
    opts?.forceDemo,
  );
  const gate = applyHardGates(features, fetchedAt);
  if (gate) {
    return {
      id,
      input,
      score: gate.score,
      band: gate.band,
      reasons: gate.reasons,
      features,
      meta: { demoMode, sources, fetchedAt },
      reviewQueued: false,
      gatesTriggered: gate.gates,
    };
  }

  const { score, reasons } = scoreEquityRules(features, fetchedAt);
  const band = bandFromScore(score);
  const reviewQueued = score >= 40 && score < 70;

  return {
    id,
    input,
    score,
    band,
    reasons,
    features,
    meta: { demoMode, sources, fetchedAt },
    reviewQueued,
    gatesTriggered: [],
  };
}