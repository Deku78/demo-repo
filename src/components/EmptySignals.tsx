export function EmptySignalsFallback() {
  return (
    <p className="rounded border border-[#2a323d] bg-[#0f1218] px-4 py-3 font-mono text-xs text-[#9ca3af]">
      No triggered signals for this scan. Try a demo link on the home page or append{" "}
      <span className="text-[#e5e7eb]">?demo=1</span> to force sample data.
    </p>
  );
}