export type RiskBand = "low" | "medium" | "high" | "critical";

export type AssetClass = "crypto" | "equity";

export type CryptoChain =
  | "ethereum"
  | "bsc"
  | "polygon"
  | "arbitrum"
  | "base"
  | "solana";

export interface LookupInput {
  raw: string;
  assetClass: AssetClass;
  chain?: CryptoChain;
  address?: string;
  ticker?: string;
}

export interface SignalReason {
  id: string;
  severity: RiskBand;
  title: string;
  detail: string;
  thresholdRef?: string;
  source: string;
  asOf: string;
  weight?: number;
  raw?: Record<string, unknown>;
}

export interface EnrichmentMeta {
  demoMode: boolean;
  sources: string[];
  fetchedAt: string;
}

export interface CryptoFeatures {
  assetClass: "crypto";
  chain: CryptoChain;
  address: string;
  name?: string;
  symbol?: string;
  tokenAgeHours?: number;
  liquidityUsd?: number;
  lpLockedPct?: number;
  top10HolderPct?: number;
  buyTaxPct?: number;
  sellTaxPct?: number;
  isHoneypot?: boolean;
  canSell?: boolean;
  isMintable?: boolean;
  ownerRenounced?: boolean;
  isProxy?: boolean;
  isVerified?: boolean;
  freezeAuthorityEnabled?: boolean;
  mintAuthorityRenounced?: boolean;
  transferFeeEnabled?: boolean;
  fakeToken?: boolean;
  scamListHit?: boolean;
  priceChange24h?: number;
  volume24h?: number;
  mcapUsd?: number;
  allowlisted?: boolean;
  raw: {
    goplus?: Record<string, unknown>;
    dexscreener?: Record<string, unknown>;
    coingecko?: Record<string, unknown>;
  };
}

export interface EquityFeatures {
  assetClass: "equity";
  ticker: string;
  cik?: string;
  companyName?: string;
  exchange?: string;
  otcTier?: string;
  marketCapUsd?: number;
  avgDailyVolumeUsd?: number;
  priceChange5dPct?: number;
  volumeMultiple5d?: number;
  secSuspension?: boolean;
  shellIndicators?: boolean;
  promotionDetected?: boolean;
  allowlisted?: boolean;
  raw: {
    edgar?: Record<string, unknown>;
    market?: Record<string, unknown>;
  };
}

export type AssetFeatures = CryptoFeatures | EquityFeatures;

export interface ScanResult {
  id: string;
  input: LookupInput;
  score: number;
  band: RiskBand;
  reasons: SignalReason[];
  features: AssetFeatures;
  meta: EnrichmentMeta;
  reviewQueued: boolean;
  gatesTriggered: string[];
}

export interface ReportPayload {
  scanId: string;
  message: string;
  email?: string;
}