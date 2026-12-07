import { NextRequest, NextResponse } from "next/server";

const reports: Array<{ at: string; scanId: string; message: string }> = [];

export async function POST(req: NextRequest) {
  let body: { scanId?: string; message?: string; email?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.scanId || !body.message || body.message.length > 2000) {
    return NextResponse.json({ error: "scanId and message required" }, { status: 400 });
  }

  reports.push({
    at: new Date().toISOString(),
    scanId: body.scanId,
    message: body.message.slice(0, 2000),
  });

  return NextResponse.json({
    ok: true,
    ticket: `RW-${Date.now().toString(36)}`,
    queued: true,
    note: "Human review stub — not persisted to database in MVP.",
  });
}