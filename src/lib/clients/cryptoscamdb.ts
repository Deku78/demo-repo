export async function checkCryptoScamAddress(
  address: string,
): Promise<boolean> {
  try {
    const url = `https://api.cryptoscamdb.org/v1/addresses/${address.toLowerCase()}`;
    const res = await fetch(url, { next: { revalidate: 600 } });
    if (res.status === 404) return false;
    if (!res.ok) return false;
    const json = (await res.json()) as { success?: boolean; results?: unknown[] };
    return Boolean(json.success && json.results && json.results.length > 0);
  } catch {
    return false;
  }
}