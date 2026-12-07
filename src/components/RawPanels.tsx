"use client";

import { useState } from "react";
import type { AssetFeatures } from "@/lib/types";

export function RawPanels({ features }: { features: AssetFeatures }) {
  const entries =
    features.assetClass === "crypto"
      ? [
          { key: "GoPlus", data: features.raw.goplus },
          { key: "DexScreener", data: features.raw.dexscreener },
          { key: "CoinGecko", data: features.raw.coingecko },
        ]
      : [
          { key: "SEC EDGAR", data: features.raw.edgar },
          { key: "Market (beta)", data: features.raw.market },
        ];

  return (
    <div className="space-y-2">
      <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#6b7280]">
        Raw API payloads
      </h3>
      {entries.map((e) => (
        <RawAccordion key={e.key} title={e.key} data={e.data} />
      ))}
    </div>
  );
}

function RawAccordion({
  title,
  data,
}: {
  title: string;
  data?: Record<string, unknown>;
}) {
  const [open, setOpen] = useState(false);
  if (!data) {
    return (
      <PanelShell title={title} disabled>
        <span className="px-4 py-2 font-mono text-[11px] text-[#4b5563]">no payload</span>
      </PanelShell>
    );
  }
  return (
    <PanelShell title={title} open={open} onToggle={() => setOpen(!open)}>
      {open && (
        <pre className="max-h-64 overflow-auto border-t border-[#1e242c] px-4 py-3 font-mono text-[11px] text-[#a8b0bd]">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </PanelShell>
  );
}

function PanelShell({
  title,
  children,
  open,
  onToggle,
  disabled,
}: {
  title: string;
  children: React.ReactNode;
  open?: boolean;
  onToggle?: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="rounded border border-[#1e242c] bg-[#0f1218]">
      <button
        type="button"
        onClick={onToggle}
        disabled={disabled}
        className="flex w-full items-center justify-between px-4 py-2 font-mono text-xs text-[#9ca3af] disabled:cursor-default"
      >
        {title}
        {!disabled && <span>{open ? "−" : "+"}</span>}
      </button>
      {children}
    </div>
  );
}