export async function fetchDexScreenerToken(
  address: string,
): Promise<Record<string, unknown> | null> {
  const url = `https://api.dexscreener.com/latest/dex/tokens/${address}`;
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  const json = (await res.json()) as { pairs?: Array<Record<string, unknown>> };
  if (!json.pairs?.length) return null;
  return { pairs: json.pairs };
}

export function summarizeDex(
  data: Record<string, unknown> | null,
): {
  liquidityUsd: number;
  volume24h: number;
  priceChange24h: number;
  mcapUsd: number;
  pairCreatedAt?: number;
} {
  const pairs = (data?.pairs as Array<Record<string, unknown>>) ?? [];
  let liquidityUsd = 0;
  let volume24h = 0;
  let priceChange24h = 0;
  let mcapUsd = 0;
  let pairCreatedAt: number | undefined;

  for (const p of pairs) {
    const liq = p.liquidity as { usd?: number } | undefined;
    const vol = p.volume as { h24?: number } | undefined;
    const pc = p.priceChange as { h24?: number } | undefined;
    const mcap = p.marketCap ?? p.fdv;
    liquidityUsd += Number(liq?.usd ?? 0);
    volume24h += Number(vol?.h24 ?? 0);
    priceChange24h = Number(pc?.h24 ?? priceChange24h);
    mcapUsd = Math.max(mcapUsd, Number(mcap ?? 0));
    const created = p.pairCreatedAt as number | undefined;
    if (created && (!pairCreatedAt || created < pairCreatedAt)) {
      pairCreatedAt = created;
    }
  }
  return { liquidityUsd, volume24h, priceChange24h, mcapUsd, pairCreatedAt };
}