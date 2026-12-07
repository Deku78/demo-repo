import { Suspense } from "react";
import Link from "next/link";
import { ResultsInner } from "./results-inner";

type Props = {
  searchParams: Promise<{ q?: string; chain?: string; demo?: string }>;
};

export default function ResultsPage({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <p className="font-mono text-sm text-[#6b7280]">Resolving signals…</p>
      }
    >
      <ResultsGate searchParams={searchParams} />
    </Suspense>
  );
}

async function ResultsGate({ searchParams }: Props) {
  const sp = await searchParams;
  const q = sp.q?.trim();
  if (!q) {
    return (
      <div>
        <p className="text-sm text-[#9ca3af]">No query. Start from scan.</p>
        <Link href="/" className="mt-4 inline-block font-mono text-sm text-[#3dd68c]">
          ← Back
        </Link>
      </div>
    );
  }
  return <ResultsInner q={q} chain={sp.chain} demo={sp.demo === "1"} />;
}