export function Loader() {
  return (
    <div className="flex items-center gap-2 text-sm text-neutral-500" role="status" aria-label="Chargement en cours">
      <span className="size-2 animate-pulse rounded-full bg-brand-600" aria-hidden="true" />
      <span>Chargement…</span>
    </div>
  )
}