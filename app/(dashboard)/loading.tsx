export default function Loading() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-2xl border p-5 h-32 bg-neutral-50 dark:bg-neutral-900" />
        ))}
      </div>
      <div className="rounded-2xl border h-64 bg-neutral-50 dark:bg-neutral-900" />
    </div>
  )
}


