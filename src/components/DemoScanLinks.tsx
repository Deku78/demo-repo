import Link from "next/link";
import { DEMO_SCAN_EXAMPLES } from "@/lib/sample-mode";

export function DemoScanLinks() {
  const evm = DEMO_SCAN_EXAMPLES.evm;
  const sol = DEMO_SCAN_EXAMPLES.solana;
  return (
    <div className="mt-4 space-y-2 border-t border-[#1e242c] pt-4">
      <p className="font-mono text-[10px] uppercase tracking-widest text-[#6b7280]">
        Local demo scans (sample data in dev)
      </p>
      <ul className="flex flex-wrap gap-2 font-mono text-[11px]">
        {DEMO_SCAN_EXAMPLES.equity.map((e) => (
          <li key={e.q}>
            <Link
              href={`/results?q=${encodeURIComponent(e.q)}`}
              className="rounded border border-[#2a323d] px-2 py-1 text-[#9ca3af] hover:border-[#3dd68c]/40 hover:text-[#3dd68c]"
            >
              {e.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href={`/results?q=${encodeURIComponent(evm.q)}&chain=${evm.chain}`}
            className="rounded border border-[#2a323d] px-2 py-1 text-[#9ca3af] hover:border-[#3dd68c]/40 hover:text-[#3dd68c]"
          >
            EVM fixture
          </Link>
        </li>
        <li>
          <Link
            href={`/results?q=${encodeURIComponent(sol.q)}&chain=${sol.chain}`}
            className="rounded border border-[#2a323d] px-2 py-1 text-[#9ca3af] hover:border-[#3dd68c]/40 hover:text-[#3dd68c]"
          >
            Solana fixture
          </Link>
        </li>
      </ul>
    </div>
  );
}