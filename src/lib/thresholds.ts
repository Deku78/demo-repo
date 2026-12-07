/** MVP priors from research §3 — calibrate with production telemetry. */
export const THRESHOLDS = {
  crypto: {
    lpLockedMinPct: 80,
    lpLockWindowDays: 30,
    top10HighPct: 50,
    top10MediumPct: 30,
    ageMediumHours: 24,
    ageHighHours: 1,
    taxMediumPct: 10,
    taxHighPct: 25,
    liquidityMediumUsd: 10_000,
    liquidityMajorUsd: 100_000_000,
  },
  equity: {
    pumpPrice5dPct: 50,
    pumpVolumeMultiple: 5,
    microcapUsd: 50_000_000,
    thinLiquidityDailyUsd: 5_000_000,
  },
} as const;

export const WEIGHTS = {
  crypto: {
    concentrationHigh: 22,
    concentrationMedium: 12,
    taxMedium: 10,
    taxHigh: 18,
    liquidityLow: 14,
    ageNew: 8,
    ageVeryNew: 16,
    unverified: 6,
    mintable: 14,
    ownerActive: 12,
    freezeAuthority: 20,
    mintAuthority: 12,
    transferFee: 14,
    lpUnlocked: 16,
  },
  equity: {
    otcBaseline: 12,
    microcap: 14,
    thinVolume: 10,
    pumpShape: 22,
    shell: 18,
    promotion: 16,
  },
} as const;