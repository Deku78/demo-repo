import { chainToGoPlusId } from "../parse-input";
import type { CryptoChain } from "../types";

const BASE = "https://api.gopluslabs.io/api/v1";

export async function fetchGoPlusSecurity(
  chain: CryptoChain,
  address: string,
): Promise<Record<string, unknown> | null> {
  const chainId = chainToGoPlusId(chain);
  const url = `${BASE}/token_security/${chainId}?contract_addresses=${address.toLowerCase()}`;
  const headers: HeadersInit = { Accept: "application/json" };
  const key = process.env.GOPLUS_ACCESS_TOKEN;
  if (key) headers.Authorization = `Bearer ${key}`;

  const res = await fetch(url, {
    headers,
    next: { revalidate: 120 },
  });
  if (!res.ok) return null;
  const json = (await res.json()) as {
    code?: number;
    result?: Record<string, Record<string, unknown>>;
  };
  if (json.code !== 1 || !json.result) return null;
  const keyAddr = Object.keys(json.result)[0];
  return keyAddr ? json.result[keyAddr] : null;
}