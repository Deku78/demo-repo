/**
 * Local dev defaults to labeled sample enrichment so scans show rich demo
 * signals without API keys. Set USE_LIVE_ENRICHMENT=1 to hit live vendors in dev.
 */
export function shouldUseSampleEnrichment(forceDemo?: boolean): boolean {
  if (forceDemo) return true;
  if (process.env.USE_DEMO_FIXTURES === "1") return true;
  if (process.env.USE_LIVE_ENRICHMENT === "1") return false;
  return process.env.NODE_ENV === "development";
}

/** Example inputs for local demo — documented on home + data sources. */
export const DEMO_SCAN_EXAMPLES = {
  equity: [
    { label: "AAPL", q: "AAPL" },
    { label: "TSLA", q: "TSLA" },
  ],
  evm: {
    label: "EVM demo (high risk fixture)",
    q: "0xdeadbeef00000000000000000000000000000001",
    chain: "ethereum",
  },
  solana: {
    label: "Solana demo (high risk fixture)",
    q: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    chain: "solana",
  },
} as const;