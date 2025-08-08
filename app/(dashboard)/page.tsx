import { jobs, candidates, tasks, activities, pipelineSummary, insights } from "@/lib/sample-data"
import { JobCard } from "@/components/ats/JobCard"
import { CandidatesTable } from "@/components/ats/CandidatesTable"
import { PipelineSummary } from "@/components/ats/PipelineSummary"
import { TasksStrip } from "@/components/ats/TasksStrip"
import { ActivityFeed } from "@/components/ats/ActivityFeed"
import { MetricCard } from "@/components/ats/MetricCard"
import { Kanban } from "@/components/ats/Kanban"
import { InsightsChips } from "@/components/ats/InsightsChips"

export default function Page() {
  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {jobs.map((job) => (
              <JobCard key={job.title} job={job} />
            ))}
          </div>
          <CandidatesTable data={candidates} />
        </div>
        <div className="space-y-4">
          <PipelineSummary data={pipelineSummary} />
          <InsightsChips
            timeToHireMedianDays={insights.timeToHireMedianDays}
            topSources={insights.topSources}
            offerAcceptanceRate={insights.offerAcceptanceRate}
          />
          <TasksStrip tasks={tasks} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MetricCard label="Time to hire (median)" value={`${insights.timeToHireMedianDays} days`} hint="Last 90 days" />
            <MetricCard label="Offer acceptance rate" value={`${insights.offerAcceptanceRate}%`} hint="This month" />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 space-y-4">
          <Kanban />
        </div>
        <ActivityFeed items={activities} />
      </section>
    </div>
  )
}


