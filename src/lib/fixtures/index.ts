import type { CryptoChain, CryptoFeatures, EquityFeatures } from "../types";

export const DEMO_CRYPTO_HIGH_RISK: CryptoFeatures = {
  assetClass: "crypto",
  chain: "ethereum",
  address: "0xdeadbeef00000000000000000000000000000001",
  name: "DemoRug Token",
  symbol: "DRUG",
  tokenAgeHours: 0.4,
  liquidityUsd: 4_200,
  lpLockedPct: 12,
  top10HolderPct: 78,
  buyTaxPct: 5,
  sellTaxPct: 99,
  isHoneypot: true,
  canSell: false,
  isMintable: true,
  ownerRenounced: false,
  isVerified: false,
  scamListHit: true,
  priceChange24h: 840,
  volume24h: 1_200_000,
  mcapUsd: 890_000,
  raw: {
    goplus: {
      is_honeypot: "1",
      sell_tax: "0.99",
      note: "fixture",
    },
    dexscreener: { pairs: [{ liquidity: { usd: 4200 } }] },
  },
};

export function demoCryptoFeatures(
  chain: CryptoChain,
  address: string,
): CryptoFeatures {
  return {
    ...DEMO_CRYPTO_HIGH_RISK,
    chain,
    address,
    name: "Demo Token (fixture)",
    symbol: "DEMO",
    raw: {
      goplus: { fixture: true, chain },
      dexscreener: { fixture: true, address },
    },
  };
}

export const DEMO_EQUITY: EquityFeatures = {
  assetClass: "equity",
  ticker: "DEMO",
  cik: "0000320193",
  companyName: "Demo Microcap Holdings Inc.",
  exchange: "OTC Pink",
  otcTier: "Pink Limited",
  marketCapUsd: 12_000_000,
  avgDailyVolumeUsd: 180_000,
  priceChange5dPct: 112,
  volumeMultiple5d: 8.4,
  secSuspension: false,
  shellIndicators: true,
  promotionDetected: true,
  raw: {
    edgar: { fixture: true, note: "beta equities pathway" },
    market: { fixture: true },
  },
};

const DEMO_EQUITY_NAMES: Record<string, string> = {
  AAPL: "Apple Inc. (sample pump scenario — not live quotes)",
  TSLA: "Tesla, Inc. (sample pump scenario — not live quotes)",
};

export function demoEquityFeatures(ticker: string): EquityFeatures {
  const t = ticker.toUpperCase();
  return {
    ...DEMO_EQUITY,
    ticker: t,
    companyName: DEMO_EQUITY_NAMES[t] ?? `Demo Microcap Holdings (${t})`,
    allowlisted: false,
  };
}