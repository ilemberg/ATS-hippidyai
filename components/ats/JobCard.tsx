import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"
import type { Job } from "@/lib/sample-data"

export function JobCard({ job }: { job: Job }) {
  const total = Object.values(job.stageBreakdown).reduce((a, b) => a + b, 0)
  const segments = [
    { key: 'Applied', color: 'bg-neutral-200 dark:bg-neutral-700' },
    { key: 'Screen', color: 'bg-blue-200 dark:bg-blue-700' },
    { key: 'Interview', color: 'bg-amber-200 dark:bg-amber-600' },
    { key: 'Offer', color: 'bg-emerald-200 dark:bg-emerald-700' },
    { key: 'Hired', color: 'bg-emerald-400 dark:bg-emerald-500' },
  ] as const

  return (
    <div className="elevated-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <MapPin className="size-4" />
            <span>{job.location}</span>
          </div>
          <h3 className="mt-1 text-base font-semibold">{job.title}</h3>
        </div>
        <div className="text-right text-sm text-neutral-600">
          <div>{job.openings} openings</div>
          <div>{job.applicants} applicants</div>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
          {segments.map(seg => {
            const count = job.stageBreakdown[seg.key as keyof typeof job.stageBreakdown]
            const width = total ? Math.max(2, Math.round((count / total) * 100)) : 0
            return <div key={seg.key} className={`${seg.color}`} style={{ width: `${width}%` }} />
          })}
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-neutral-600">
          <div>Updated {job.updatedAt}</div>
          <Link aria-label="View pipeline" href="/pipelines" className="inline-flex items-center gap-1 text-[hsl(var(--primary-600))] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] rounded">
            View pipeline
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}


