import { NextRequest, NextResponse } from "next/server";
import { parseLookup } from "@/lib/parse-input";
import { rateLimit } from "@/lib/rate-limit";
import { runScan } from "@/lib/scorer";

export async function GET(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const rl = rateLimit(ip);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "Rate limit exceeded", retryAfter: rl.retryAfter },
      { status: 429 },
    );
  }

  const q = req.nextUrl.searchParams.get("q");
  if (!q || q.length > 256) {
    return NextResponse.json({ error: "Missing or invalid q parameter" }, { status: 400 });
  }

  const chain = req.nextUrl.searchParams.get("chain") ?? undefined;
  const demo = req.nextUrl.searchParams.get("demo") === "1";
  const input = parseLookup(q, chain ?? undefined);

  try {
    const result = await runScan(input, { forceDemo: demo });
    return NextResponse.json(result);
  } catch (e) {
    console.error("scan_error", e);
    return NextResponse.json({ error: "Scan failed" }, { status: 500 });
  }
}