"use client"
import Image from "next/image"
import { useMemo, useState } from "react"
import type { Candidate } from "@/lib/sample-data"
import { MoreVertical, ArrowUpDown } from "lucide-react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table"

type SortKey = 'score' | 'stage' | 'lastActivityAt'

export function CandidatesTable({ data }: { data: Candidate[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('score')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const sorted = useMemo(() => {
    const arr = [...data]
    arr.sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1
      if (sortKey === 'score') return (a.score - b.score) * dir
      if (sortKey === 'stage') return a.stage.localeCompare(b.stage) * dir
      return a.lastActivityAt.localeCompare(b.lastActivityAt) * dir
    })
    return arr
  }, [data, sortKey, sortDir])

  function toggleSort(key: SortKey) {
    if (key === sortKey) setSortDir(d => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('asc') }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Top Candidates</h3>
        </div>
      </CardHeader>
      <div className="mt-3 overflow-x-auto">
        <Table>
          <THead className="border-y">
            <TR>
              <TH>Candidate</TH>
              <TH>Role</TH>
              <TH>
                <button onClick={() => toggleSort('stage')} className="inline-flex items-center gap-1 hover:underline">
                  Stage <ArrowUpDown className="size-3.5" />
                </button>
              </TH>
              <TH>
                <button onClick={() => toggleSort('score')} className="inline-flex items-center gap-1 hover:underline">
                  Score <ArrowUpDown className="size-3.5" />
                </button>
              </TH>
              <TH>Source</TH>
              <TH>
                <button onClick={() => toggleSort('lastActivityAt')} className="inline-flex items-center gap-1 hover:underline">
                  Last Activity <ArrowUpDown className="size-3.5" />
                </button>
              </TH>
              <TH className="text-right">Actions</TH>
            </TR>
          </THead>
          <TBody>
            {sorted.map((c) => (
              <TR key={c.name} className="border-b last:border-0">
                <TD>
                  <div className="flex items-center gap-3">
                    <Image src={c.avatarUrl} alt="" width={28} height={28} className="rounded-full" />
                    <div className="font-medium">{c.name}</div>
                  </div>
                </TD>
                <TD className="text-neutral-600">{c.role}</TD>
                <TD>
                  <span className="inline-flex items-center rounded-full bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 text-xs">
                    {c.stage}
                  </span>
                </TD>
                <TD>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-neutral-200">
                      <div className="h-full bg-emerald-500" style={{ width: `${c.score}%` }} />
                    </div>
                    <span className="tabular-nums">{c.score}</span>
                  </div>
                </TD>
                <TD className="text-neutral-600">{c.source}</TD>
                <TD className="text-neutral-600">{c.lastActivityAt}</TD>
                <TD className="text-right">
                  <button aria-label={`Actions for ${c.name}`} className="inline-flex items-center justify-center size-8 rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]">
                    <MoreVertical className="size-4" />
                  </button>
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </div>
    </Card>
  )
}


