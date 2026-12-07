"use client";

import { useState } from "react";

export function ReportForm({ scanId }: { scanId: string }) {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending…");
    const res = await fetch("/api/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scanId, message }),
    });
    const json = await res.json();
    setStatus(res.ok ? `Queued ${json.ticket}` : json.error ?? "failed");
  }

  return (
    <form onSubmit={submit} className="rounded border border-[#1e242c] bg-[#0f1218] p-4">
      <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#6b7280]">
        Report wrong score
      </h3>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="mt-2 w-full rounded border border-[#2a323d] bg-[#0b0d10] px-3 py-2 font-mono text-xs text-[#e5e7eb]"
        rows={3}
        placeholder="What signal is wrong? Include links if possible."
        required
      />
      <button
        type="submit"
        className="mt-2 rounded border border-[#2a323d] px-3 py-1.5 font-mono text-xs text-[#9ca3af] hover:border-[#4b5563]"
      >
        Submit for human review
      </button>
      {status && <p className="mt-2 font-mono text-[10px] text-[#6b7280]">{status}</p>}
    </form>
  );
}