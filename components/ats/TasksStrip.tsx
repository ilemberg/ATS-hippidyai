import type { Task } from "@/lib/sample-data"
import { Calendar, CheckSquare, AtSign } from "lucide-react"
import { Card } from "@/components/ui/card"

export function TasksStrip({ tasks }: { tasks: Task[] }) {
  const iconFor = (t: Task['type']) => t === 'Interview' ? Calendar : t === 'Review' ? CheckSquare : AtSign
  return (
    <Card className="p-5">
      <h3 className="text-base font-semibold">Tasks & Upcoming</h3>
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {tasks.map((t, i) => {
          const Icon = iconFor(t.type)
          return (
            <div key={i} className="rounded-xl border p-3 flex items-center gap-3">
              <div className="size-8 rounded-md grid place-items-center bg-[hsl(var(--primary-50))] text-[hsl(var(--primary-700))]">
                <Icon className="size-4" />
              </div>
              <div className="text-sm">
                <div className="font-medium">{t.type}</div>
                <div className="text-neutral-600">{t.when} · {t.assignee}</div>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}


