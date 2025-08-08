export function EmptyState({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border bg-white dark:bg-neutral-900 p-10 text-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-40" aria-hidden>
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 16px 16px, rgba(0,0,0,0.05) 1px, transparent 0)`,
          backgroundSize: '24px 24px'
        }} />
      </div>
      <div className="relative">
        <div className="text-lg font-semibold">{title}</div>
        {subtitle && <div className="mt-1 text-neutral-600">{subtitle}</div>}
        {action && <div className="mt-4">{action}</div>}
      </div>
    </div>
  )
}


