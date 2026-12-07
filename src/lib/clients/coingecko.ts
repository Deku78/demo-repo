export async function fetchCoinGeckoByContract(
  platform: string,
  address: string,
): Promise<Record<string, unknown> | null> {
  const key = process.env.COINGECKO_API_KEY;
  const base = key
    ? "https://pro-api.coingecko.com/api/v3"
    : "https://api.coingecko.com/api/v3";
  const url = `${base}/coins/${platform}/contract/${address.toLowerCase()}`;
  const headers: HeadersInit = { Accept: "application/json" };
  if (key) headers["x-cg-pro-api-key"] = key;

  const res = await fetch(url, { headers, next: { revalidate: 300 } });
  if (!res.ok) return null;
  return (await res.json()) as Record<string, unknown>;
}