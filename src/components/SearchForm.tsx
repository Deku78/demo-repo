"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const CHAINS = [
  { id: "ethereum", label: "EVM · Ethereum" },
  { id: "bsc", label: "EVM · BSC" },
  { id: "polygon", label: "EVM · Polygon" },
  { id: "arbitrum", label: "EVM · Arbitrum" },
  { id: "base", label: "EVM · Base" },
  { id: "solana", label: "Solana" },
];

export function SearchForm({ initialQ = "" }: { initialQ?: string }) {
  const router = useRouter();
  const [q, setQ] = useState(initialQ);
  const [chain, setChain] = useState("ethereum");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = q.trim();
    if (!trimmed) return;
    const params = new URLSearchParams({ q: trimmed });
    if (/^0x[a-fA-F0-9]{40}$/.test(trimmed)) {
      params.set("chain", chain);
    }
    router.push(`/results?${params.toString()}`);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[#6b7280]">
          Ticker or contract / mint
        </span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="0x… · Solana mint · AAPL"
          className="w-full rounded border border-[#2a323d] bg-[#0f1218] px-4 py-3 font-mono text-sm text-[#f3f4f6] outline-none ring-[#3dd68c]/30 placeholder:text-[#4b5563] focus:ring-2"
          autoComplete="off"
          spellCheck={false}
        />
      </label>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="mb-2 w-full font-mono text-[11px] uppercase tracking-widest text-[#6b7280]">
          EVM chain hint (0x addresses)
        </legend>
        {CHAINS.map((c) => (
          <label
            key={c.id}
            className={`cursor-pointer rounded border px-2 py-1 font-mono text-[11px] ${
              chain === c.id
                ? "border-[#3dd68c]/50 bg-[#3dd68c]/10 text-[#3dd68c]"
                : "border-[#2a323d] text-[#9ca3af]"
            }`}
          >
            <input
              type="radio"
              name="chain"
              value={c.id}
              checked={chain === c.id}
              onChange={() => setChain(c.id)}
              className="sr-only"
            />
            {c.label}
          </label>
        ))}
      </fieldset>
      <button
        type="submit"
        className="rounded bg-[#e8eaed] px-5 py-2.5 font-mono text-sm font-medium text-[#0b0d10] transition hover:bg-white"
      >
        Run risk scan
      </button>
    </form>
  );
}