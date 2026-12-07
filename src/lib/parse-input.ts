import type { CryptoChain, LookupInput } from "./types";

const EVM_RE = /^0x[a-fA-F0-9]{40}$/;
const SOL_RE = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

const CHAIN_ALIASES: Record<string, CryptoChain> = {
  eth: "ethereum",
  ethereum: "ethereum",
  mainnet: "ethereum",
  bsc: "bsc",
  binance: "bsc",
  polygon: "polygon",
  matic: "polygon",
  arb: "arbitrum",
  arbitrum: "arbitrum",
  base: "base",
  sol: "solana",
  solana: "solana",
};

export function parseLookup(raw: string, chainHint?: string): LookupInput {
  const trimmed = raw.trim();
  const upper = trimmed.toUpperCase();

  if (EVM_RE.test(trimmed)) {
    const chain = chainHint
      ? (CHAIN_ALIASES[chainHint.toLowerCase()] ?? "ethereum")
      : "ethereum";
    return {
      raw: trimmed,
      assetClass: "crypto",
      chain,
      address: trimmed,
    };
  }

  if (SOL_RE.test(trimmed) && trimmed.length >= 32) {
    return {
      raw: trimmed,
      assetClass: "crypto",
      chain: "solana",
      address: trimmed,
    };
  }

  const ticker = upper.replace(/[^A-Z0-9.-]/g, "");
  if (ticker.length >= 1 && ticker.length <= 6) {
    return {
      raw: trimmed,
      assetClass: "equity",
      ticker,
    };
  }

  return {
    raw: trimmed,
    assetClass: "equity",
    ticker: upper.slice(0, 6) || "UNKNOWN",
  };
}

export function chainToGoPlusId(chain: CryptoChain): string {
  const map: Record<CryptoChain, string> = {
    ethereum: "1",
    bsc: "56",
    polygon: "137",
    arbitrum: "42161",
    base: "8453",
    solana: "solana",
  };
  return map[chain];
}