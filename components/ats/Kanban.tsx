import { GripVertical } from "lucide-react"

type Card = { id: string; name: string; role: string }

const sample: Record<string, Card[]> = {
  Applied: [
    { id: '1', name: 'Jordan Lee', role: 'Frontend Engineer' },
    { id: '2', name: 'Mia Chen', role: 'Product Designer' },
  ],
  Screen: [
    { id: '3', name: 'Samir Khan', role: 'Frontend Engineer' },
  ],
  Interview: [
    { id: '4', name: 'Emily Davis', role: 'Sales Ops' },
  ],
  Offer: [
    { id: '5', name: 'Alex Johnson', role: 'Frontend Engineer' },
  ],
  Hired: [
    { id: '6', name: 'Taylor Brooks', role: 'Product Designer' },
  ],
}

export function Kanban() {
  const columns = Object.keys(sample)
  return (
    <div className="elevated-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">Today’s Pipeline</h3>
        <div className="text-xs text-neutral-600">Drag handle shown for affordance only</div>
      </div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4 overflow-x-auto">
        {columns.map(col => (
          <div key={col} className="min-w-[220px] rounded-2xl border bg-white dark:bg-neutral-900">
            <div className="flex items-center justify-between px-3 py-2 border-b">
              <div className="text-sm font-medium">{col}</div>
              <div className="text-xs text-neutral-500">{sample[col].length}</div>
            </div>
            <div className="p-3 space-y-3">
              {sample[col].map(card => (
                <div key={card.id} className="rounded-xl border p-3 bg-neutral-50 dark:bg-neutral-900/60">
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 text-neutral-500" aria-hidden>
                      <GripVertical className="size-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">{card.name}</div>
                      <div className="text-xs text-neutral-600">{card.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


