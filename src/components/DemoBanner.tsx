export function DemoBanner({ demoMode }: { demoMode: boolean }) {
  if (!demoMode) return null;
  return (
    <div className="mb-4 rounded border border-amber-900/50 bg-amber-950/30 px-4 py-3 font-mono text-xs text-amber-200/90">
      SAMPLE DATA — live vendor APIs unavailable or keys missing. Labels below are illustrative.
    </div>
  );
}