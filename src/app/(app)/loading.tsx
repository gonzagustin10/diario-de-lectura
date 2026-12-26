export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-4">
      <span className="sr-only">Cargando…</span>
      <div className="h-9 w-2/3 rounded-[6px] bg-rule/70 motion-safe:animate-pulse" />
      <div className="h-5 w-1/2 rounded-[6px] bg-rule/70 motion-safe:animate-pulse" />
      <div className="mt-4 h-72 rounded-[6px] bg-rule/50 motion-safe:animate-pulse" />
    </div>
  );
}
