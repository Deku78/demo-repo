import { isAllowlistedCrypto } from "../allowlist";
import { checkCryptoScamAddress } from "../clients/cryptoscamdb";
import { fetchCoinGeckoByContract } from "../clients/coingecko";
import {
  fetchDexScreenerToken,
  summarizeDex,
} from "../clients/dexscreener";
import { fetchGoPlusSecurity } from "../clients/goplus";
import { demoCryptoFeatures } from "../fixtures";
import { shouldUseSampleEnrichment } from "../sample-mode";
import type { CryptoChain, CryptoFeatures, LookupInput } from "../types";

const CG_PLATFORM: Partial<Record<CryptoChain, string>> = {
  ethereum: "ethereum",
  bsc: "binance-smart-chain",
  polygon: "polygon-pos",
  arbitrum: "arbitrum-one",
  base: "base",
};

function num(v: unknown): number | undefined {
  if (v === undefined || v === null || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

function boolFlag(v: unknown): boolean {
  if (v === true || v === 1 || v === "1") return true;
  if (typeof v === "string") return v.toLowerCase() === "true";
  return false;
}

function mapGoPlus(
  chain: CryptoChain,
  address: string,
  gp: Record<string, unknown> | null,
  dexRaw: Record<string, unknown> | null,
  cg: Record<string, unknown> | null,
  scamHit: boolean,
): CryptoFeatures {
  const dex = summarizeDex(dexRaw);
  const created = dex.pairCreatedAt;
  const tokenAgeHours =
    created !== undefined
      ? (Date.now() - created) / (1000 * 60 * 60)
      : undefined;

  const holderPercent =
    num(gp?.holder_count) !== undefined
      ? num(gp?.top_10_holder_rate)
        ? num(gp?.top_10_holder_rate)! * 100
        : undefined
      : num(gp?.top_10_holder_percent);

  return {
    assetClass: "crypto",
    chain,
    address,
    name:
      (cg?.name as string) ??
      (gp?.token_name as string) ??
      undefined,
    symbol:
      (cg?.symbol as string)?.toUpperCase() ??
      (gp?.token_symbol as string)?.toString().toUpperCase(),
    tokenAgeHours,
    liquidityUsd: dex.liquidityUsd || num(gp?.dex as unknown),
    lpLockedPct: num(gp?.lp_holder_percent) ?? num(gp?.lp_locked_percent),
    top10HolderPct: holderPercent,
    buyTaxPct: num(gp?.buy_tax) !== undefined ? num(gp?.buy_tax)! * 100 : undefined,
    sellTaxPct:
      num(gp?.sell_tax) !== undefined ? num(gp?.sell_tax)! * 100 : undefined,
    isHoneypot: boolFlag(gp?.is_honeypot),
    canSell: gp?.cannot_sell_all ? !boolFlag(gp.cannot_sell_all) : undefined,
    isMintable: boolFlag(gp?.is_mintable),
    ownerRenounced: boolFlag(gp?.is_open_source)
      ? boolFlag(gp?.owner_address === "0x0000000000000000000000000000000000000000")
      : boolFlag(gp?.owner_change_balance) === false &&
        boolFlag(gp?.hidden_owner) === false,
    isProxy: boolFlag(gp?.is_proxy),
    isVerified: boolFlag(gp?.is_open_source),
    freezeAuthorityEnabled:
      chain === "solana" ? boolFlag(gp?.freeze_authority) : undefined,
    mintAuthorityRenounced:
      chain === "solana" ? !boolFlag(gp?.mint_authority) : undefined,
    transferFeeEnabled: boolFlag(gp?.transfer_fee),
    fakeToken: boolFlag(gp?.fake_token),
    scamListHit: scamHit,
    priceChange24h: dex.priceChange24h,
    volume24h: dex.volume24h,
    mcapUsd: dex.mcapUsd,
    allowlisted: isAllowlistedCrypto(address),
    raw: {
      goplus: gp ?? undefined,
      dexscreener: dexRaw ?? undefined,
      coingecko: cg ?? undefined,
    },
  };
}

export async function enrichCrypto(
  input: LookupInput,
  forceDemo?: boolean,
): Promise<{ features: CryptoFeatures; demoMode: boolean; sources: string[] }> {
  const chain = input.chain ?? "ethereum";
  const address = input.address ?? input.raw;
  const sources: string[] = [];

  if (shouldUseSampleEnrichment(forceDemo)) {
    return {
      features: demoCryptoFeatures(chain, address),
      demoMode: true,
      sources: ["fixture"],
    };
  }

  const [gp, dexRaw, scamHit] = await Promise.all([
    fetchGoPlusSecurity(chain, address),
    fetchDexScreenerToken(address),
    checkCryptoScamAddress(address),
  ]);

  if (gp) sources.push("GoPlus");
  if (dexRaw) sources.push("DexScreener");
  if (scamHit) sources.push("CryptoScamDB");

  let cg: Record<string, unknown> | null = null;
  const platform = CG_PLATFORM[chain];
  if (platform) {
    cg = await fetchCoinGeckoByContract(platform, address);
    if (cg) sources.push("CoinGecko");
  }

  if (!gp && !dexRaw && !cg) {
    return {
      features: demoCryptoFeatures(chain, address),
      demoMode: true,
      sources: ["fixture"],
    };
  }

  return {
    features: mapGoPlus(chain, address, gp, dexRaw, cg, scamHit),
    demoMode: false,
    sources,
  };
}