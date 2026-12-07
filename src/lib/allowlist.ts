const CRYPTO_ALLOWLIST = new Set(
  [
    "0xdac17f958d2ee523a2206206994597c13d831ec7", // USDT eth
    "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", // USDC eth
    "0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2", // WETH
    "0x2260fac5e5542a773aa44fbcfedf7c193bc2c599", // WBTC
    "so11111111111111111111111111111111111111112", // SOL wrapped
  ].map((a) => a.toLowerCase()),
);

const TICKER_ALLOWLIST = new Set(
  [
    "BTC",
    "ETH",
    "SOL",
    "USDT",
    "USDC",
    "BNB",
    "XRP",
    "AAPL",
    "MSFT",
    "GOOGL",
    "AMZN",
    "META",
    "NVDA",
    "TSLA",
    "JPM",
    "V",
  ].map((t) => t.toUpperCase()),
);

export function isAllowlistedCrypto(address: string): boolean {
  return CRYPTO_ALLOWLIST.has(address.toLowerCase());
}

export function isAllowlistedTicker(ticker: string): boolean {
  return TICKER_ALLOWLIST.has(ticker.toUpperCase());
}