import { THRESHOLDS, WEIGHTS } from "../thresholds";
import type { CryptoFeatures, RiskBand, SignalReason } from "../types";

export function scoreCryptoRules(
  f: CryptoFeatures,
  asOf: string,
): { score: number; reasons: SignalReason[] } {
  if (f.allowlisted) {
    return {
      score: 8,
      reasons: [
        {
          id: "allowlist-major",
          severity: "low",
          title: "Allowlisted large-cap asset",
          detail:
            "Known major asset shortcut — still not investment advice; concentration checks skipped.",
          source: "internal allowlist",
          asOf,
        },
      ],
    };
  }

  let score = 0;
  const reasons: SignalReason[] = [];
  const T = THRESHOLDS.crypto;
  const W = WEIGHTS.crypto;

  const add = (
    id: string,
    severity: RiskBand,
    title: string,
    detail: string,
    weight: number,
    thresholdRef: string,
    source: string,
    raw?: Record<string, unknown>,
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
      raw,
    });
  };

  if (f.top10HolderPct !== undefined) {
    if (f.top10HolderPct > T.top10HighPct) {
      add(
        "conc-high",
        "high",
        "Extreme holder concentration",
        `Top holders control ~${f.top10HolderPct.toFixed(1)}% of supply.`,
        W.concentrationHigh,
        `§3.1 top-10 > ${T.top10HighPct}%`,
        "GoPlus / on-chain",
        { top10HolderPct: f.top10HolderPct },
      );
    } else if (f.top10HolderPct > T.top10MediumPct) {
      add(
        "conc-med",
        "medium",
        "Elevated holder concentration",
        `Top holders control ~${f.top10HolderPct.toFixed(1)}% of supply.`,
        W.concentrationMedium,
        `§3.1 top-10 ${T.top10MediumPct}–${T.top10HighPct}%`,
        "GoPlus / on-chain",
      );
    }
  }

  const sellTax = f.sellTaxPct ?? 0;
  const buyTax = f.buyTaxPct ?? 0;
  const maxTax = Math.max(sellTax, buyTax);
  if (maxTax > T.taxHighPct) {
    add(
      "tax-high",
      "high",
      "Punitive transfer tax",
      `Buy/sell tax up to ${maxTax.toFixed(1)}% — common honeypot pattern.`,
      W.taxHigh,
      `§3.1 tax > ${T.taxHighPct}%`,
      "GoPlus",
      { buyTaxPct: buyTax, sellTaxPct: sellTax },
    );
  } else if (maxTax > T.taxMediumPct) {
    add(
      "tax-med",
      "medium",
      "Elevated transfer tax",
      `Tax up to ${maxTax.toFixed(1)}%.`,
      W.taxMedium,
      `§3.1 tax > ${T.taxMediumPct}%`,
      "GoPlus",
    );
  }

  if (f.liquidityUsd !== undefined && f.liquidityUsd < T.liquidityMediumUsd) {
    add(
      "liq-low",
      "medium",
      "Thin DEX liquidity",
      `~$${Math.round(f.liquidityUsd).toLocaleString()} aggregate pool liquidity.`,
      W.liquidityLow,
      `§3.1 liquidity < $${T.liquidityMediumUsd.toLocaleString()}`,
      "DexScreener",
      { liquidityUsd: f.liquidityUsd },
    );
  }

  if (f.tokenAgeHours !== undefined) {
    if (f.tokenAgeHours < T.ageHighHours) {
      add(
        "age-very-new",
        "high",
        "Minutes-old deployment",
        `Pair age ~${(f.tokenAgeHours * 60).toFixed(0)} minutes.`,
        W.ageVeryNew,
        `§3.1 age < ${T.ageHighHours}h`,
        "DexScreener",
      );
    } else if (f.tokenAgeHours < T.ageMediumHours) {
      add(
        "age-new",
        "medium",
        "Very new token",
        `Deployed ~${f.tokenAgeHours.toFixed(1)} hours ago.`,
        W.ageNew,
        `§3.1 age < ${T.ageMediumHours}h`,
        "DexScreener",
      );
    }
  }

  if (f.isVerified === false) {
    add(
      "unverified",
      "medium",
      "Unverified contract source",
      "Bytecode not verified on explorer — hidden logic risk.",
      W.unverified,
      "§3.1 unverified → +1 level",
      "GoPlus",
    );
  }

  if (f.isMintable) {
    add(
      "mintable",
      "high",
      "Mintable supply",
      "Owner can inflate supply after purchase.",
      W.mintable,
      "§3.1 mintable → high",
      "GoPlus",
    );
  }

  if (f.ownerRenounced === false && f.chain !== "solana") {
    add(
      "owner-active",
      "high",
      "Active owner privileges",
      "Ownership not renounced; fees or rules may change.",
      W.ownerActive,
      "§3.1 owner not renounced + modifiable fees",
      "GoPlus",
    );
  }

  if (f.freezeAuthorityEnabled) {
    add(
      "freeze-sol",
      "high",
      "Freeze authority enabled",
      "Mint can freeze transfers after you buy.",
      W.freezeAuthority,
      "§3.2 freeze authority → high",
      "GoPlus",
    );
  }

  if (f.mintAuthorityRenounced === false && f.chain === "solana") {
    add(
      "mint-auth-sol",
      "medium",
      "Mint authority active",
      "Supply can be increased by authority holder.",
      W.mintAuthority,
      "§3.2 mint authority not renounced",
      "GoPlus",
    );
  }

  if (f.transferFeeEnabled) {
    add(
      "xfer-fee",
      "high",
      "Token-2022 transfer fee",
      "Hidden exit cost via transfer fee extension.",
      W.transferFee,
      "§3.2 transfer fee → high",
      "GoPlus",
    );
  }

  if (
    f.lpLockedPct !== undefined &&
    f.lpLockedPct < THRESHOLDS.crypto.lpLockedMinPct
  ) {
    add(
      "lp-unlock",
      "medium",
      "Low LP lock / burn",
      `~${f.lpLockedPct.toFixed(0)}% LP locked/burned (30d window prior).`,
      W.lpUnlocked,
      `§3.1 LP lock < ${T.lpLockedMinPct}%`,
      "GoPlus",
    );
  }

  score = Math.min(100, Math.max(0, score));
  return { score, reasons };
}

export function bandFromScore(score: number): "low" | "medium" | "high" {
  if (score < 35) return "low";
  if (score < 70) return "medium";
  return "high";
}