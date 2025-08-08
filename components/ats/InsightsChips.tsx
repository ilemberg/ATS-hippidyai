export function InsightsChips({
  timeToHireMedianDays,
  topSources,
  offerAcceptanceRate,
}: {
  timeToHireMedianDays: number
  topSources: string[]
  offerAcceptanceRate: number
}) {
  return (
    <div className="elevated-card p-5">
      <h3 className="text-base font-semibold">Insights</h3>
      <div className="mt-3 flex flex-wrap gap-2 text-sm">
        <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 bg-white dark:bg-neutral-900">
          <span className="size-2 rounded-full bg-emerald-500" />
          Time to hire: <span className="font-medium">{timeToHireMedianDays}d</span>
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 bg-white dark:bg-neutral-900">
          <span className="size-2 rounded-full bg-[hsl(var(--primary-500))]" />
          Top sources: <span className="font-medium">{topSources.join(', ')}</span>
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 bg-white dark:bg-neutral-900">
          <span className="size-2 rounded-full bg-amber-500" />
          Offer acceptance: <span className="font-medium">{offerAcceptanceRate}%</span>
        </span>
      </div>
    </div>
  )
}


