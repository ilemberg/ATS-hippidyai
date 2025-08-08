import { ChevronUp, ChevronDown } from "lucide-react"
import { Card } from "@/components/ui/card"

export function PipelineSummary({ data, deltas = { Applied: 2, Screen: -1, Interview: 1, Offer: 0, Hired: 0 } }: {
  data: Record<'Applied'|'Screen'|'Interview'|'Offer'|'Hired', number>
  deltas?: Record<'Applied'|'Screen'|'Interview'|'Offer'|'Hired', number>
}) {
  const total = Object.values(data).reduce((a, b) => a + b, 0)
  const stages: Array<{ key: keyof typeof data; color: string }> = [
    { key: 'Applied', color: 'bg-neutral-300 dark:bg-neutral-700' },
    { key: 'Screen', color: 'bg-blue-300 dark:bg-blue-700' },
    { key: 'Interview', color: 'bg-amber-300 dark:bg-amber-600' },
    { key: 'Offer', color: 'bg-emerald-300 dark:bg-emerald-700' },
    { key: 'Hired', color: 'bg-emerald-500 dark:bg-emerald-500' },
  ]

  return (
    <Card className="p-5">
      <h3 className="text-base font-semibold">Pipeline Overview</h3>
      <div className="mt-4">
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
          {stages.map(s => (
            <div key={s.key} className={s.color} style={{ width: `${Math.max(2, Math.round((data[s.key] / total) * 100))}%` }} />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-5 gap-3 text-sm">
          {stages.map(s => {
            const delta = deltas[s.key]
            return (
              <div key={s.key} className="rounded-xl border p-3">
                <div className="text-neutral-600">{s.key}</div>
                <div className="mt-1 flex items-baseline gap-2">
                  <div className="text-lg font-semibold">{data[s.key]}</div>
                  <div className={delta >= 0 ? "text-emerald-600" : "text-red-600"}>
                    {delta >= 0 ? <ChevronUp className="size-3 inline" /> : <ChevronDown className="size-3 inline" />} {Math.abs(delta)}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}


