"use client";

import { useState } from "react";
import type { SignalReason } from "@/lib/types";

export function SignalList({ reasons }: { reasons: SignalReason[] }) {
  return (
    <ul className="space-y-2">
      {reasons.map((r) => (
        <SignalRow key={r.id} reason={r} />
      ))}
    </ul>
  );
}

function SignalRow({ reason }: { reason: SignalReason }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="rounded border border-[#1e242c] bg-[#0f1218]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-start gap-3 px-4 py-3 text-left"
      >
        <SeverityDot severity={reason.severity} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-[#e5e7eb]">{reason.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-[#9ca3af]">{reason.detail}</p>
          <p className="mt-2 font-mono text-[10px] text-[#6b7280]">
            {reason.source} · as_of {reason.asOf}
            {reason.thresholdRef ? ` · ${reason.thresholdRef}` : ""}
            {reason.weight !== undefined ? ` · w=${reason.weight}` : ""}
          </p>
        </div>
        <span className="font-mono text-xs text-[#4b5563]">{open ? "−" : "+"}</span>
      </button>
      {open && reason.raw && (
        <pre className="max-h-48 overflow-auto border-t border-[#1e242c] px-4 py-3 font-mono text-[11px] text-[#a8b0bd]">
          {JSON.stringify(reason.raw, null, 2)}
        </pre>
      )}
    </li>
  );
}

function SeverityDot({ severity }: { severity: SignalReason["severity"] }) {
  const c =
    severity === "critical"
      ? "bg-red-500"
      : severity === "high"
        ? "bg-orange-500"
        : severity === "medium"
          ? "bg-amber-500"
          : "bg-emerald-500";
  return <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${c}`} />;
}