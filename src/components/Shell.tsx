import Link from "next/link";

const NAV = [
  { href: "/", label: "Scan" },
  { href: "/methodology", label: "Methodology" },
  { href: "/sources", label: "Data sources" },
];

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0b0d10] text-[#e6e8ec]">
      <header className="border-b border-[#1e242c] bg-[#0b0d10]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4">
          <div className="flex items-baseline gap-3">
            <Link href="/" className="font-mono text-sm tracking-tight text-[#f0f2f5]">
              fraud<span className="text-[#3dd68c]">/</span>signal
            </Link>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-[#6b7280] sm:inline">
              check before you buy
            </span>
          </div>
          <nav className="flex gap-1 text-sm">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded px-3 py-1.5 font-medium text-[#9ca3af] transition hover:bg-[#141820] hover:text-[#e6e8ec]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      <footer className="mx-auto max-w-6xl border-t border-[#1e242c] px-4 py-6 text-xs text-[#6b7280]">
        Not investment advice. Risk scores reflect third-party data and heuristics — not a fraud
        determination.
      </footer>
    </div>
  );
}