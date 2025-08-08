import type { Activity } from "@/lib/sample-data"
import * as Icons from "lucide-react"
import { Card } from "@/components/ui/card"

export function ActivityFeed({ items }: { items: Activity[] }) {
  return (
    <Card className="p-5">
      <h3 className="text-base font-semibold">Recent Activity</h3>
      <ul className="mt-3 space-y-3">
        {items.map((a, i) => {
          const Icon = (Icons as any)[a.icon] || (Icons as any).Dot
          return (
            <li key={i} className="flex items-start gap-3 text-sm">
              <div className="mt-0.5 size-7 rounded-md grid place-items-center bg-neutral-100 dark:bg-neutral-800">
                <Icon className="size-4 text-neutral-600" />
              </div>
              <div className="flex-1">
                <div>{a.text}</div>
                <div className="text-neutral-500">{a.timeAgo} ago</div>
              </div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}


