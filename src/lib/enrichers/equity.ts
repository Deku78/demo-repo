import { isAllowlistedTicker } from "../allowlist";
import {
  fetchEdgarSubmissions,
  loadTickerMap,
  searchSecSuspension,
} from "../clients/edgar";
import { demoEquityFeatures } from "../fixtures";
import { shouldUseSampleEnrichment } from "../sample-mode";
import type { EquityFeatures, LookupInput } from "../types";

function detectShell(submissions: Record<string, unknown> | null): boolean {
  if (!submissions) return false;
  const names = submissions.names as string[] | undefined;
  const sic = submissions.sic as string | undefined;
  const frequentRename = (names?.length ?? 0) > 4;
  const emptySic = !sic || sic === "0000";
  return frequentRename || emptySic;
}

export async function enrichEquity(
  input: LookupInput,
  forceDemo?: boolean,
): Promise<{ features: EquityFeatures; demoMode: boolean; sources: string[] }> {
  const ticker = (input.ticker ?? input.raw).toUpperCase();
  const sources: string[] = [];

  if (shouldUseSampleEnrichment(forceDemo)) {
    return {
      features: demoEquityFeatures(ticker),
      demoMode: true,
      sources: ["fixture"],
    };
  }

  const map = await loadTickerMap();
  const entry = map[ticker];

  if (!entry) {
    return {
      features: {
        ...demoEquityFeatures(ticker),
        companyName: `Unresolved ticker ${ticker}`,
        raw: { edgar: { unresolved: true } },
      },
      demoMode: true,
      sources: ["fixture", "SEC EDGAR (ticker miss)"],
    };
  }

  sources.push("SEC EDGAR");
  const submissions = await fetchEdgarSubmissions(entry.cik);
  const shellIndicators = detectShell(submissions);
  const secSuspension = await searchSecSuspension(ticker);
  if (secSuspension) sources.push("SEC EFTS");

  const exchanges = (submissions?.exchanges as string[] | undefined) ?? [];
  const isOtc =
    exchanges.length === 0 ||
    exchanges.some((e) => e.toUpperCase().includes("OTC"));

  const features: EquityFeatures = {
    assetClass: "equity",
    ticker,
    cik: String(entry.cik).padStart(10, "0"),
    companyName: entry.title,
    exchange: exchanges[0] ?? (isOtc ? "OTC" : "Unknown"),
    otcTier: isOtc ? "OTC (unverified tier)" : undefined,
    marketCapUsd: undefined,
    avgDailyVolumeUsd: undefined,
    priceChange5dPct: undefined,
    volumeMultiple5d: undefined,
    secSuspension,
    shellIndicators,
    promotionDetected: false,
    allowlisted: isAllowlistedTicker(ticker),
    raw: {
      edgar: submissions ?? { cik: entry.cik, title: entry.title },
      market: {
        note: "Market microstructure requires licensed quote feed; beta uses EDGAR-only signals.",
      },
    },
  };

  return { features, demoMode: false, sources };
}