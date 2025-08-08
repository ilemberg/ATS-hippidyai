"use client"
import { useState } from "react"
import { Bell, Plus, Search, User, ChevronDown, Menu } from "lucide-react"
import { cn } from "../utils/cn"
import { MobileNav } from "./MobileNav"
import { BrandMark } from "./Brand"

export function Topbar() {
  const [query, setQuery] = useState("")
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-neutral-900/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
      <div className="h-14 flex items-center gap-3 px-4">
        <button onClick={() => setMobileOpen(true)} className="md:hidden inline-flex items-center justify-center size-9 rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]" aria-label="Open navigation">
          <Menu className="size-5" />
        </button>
        <div className="hidden md:flex items-center gap-3">
          <BrandMark />
          <span className="text-neutral-400">/</span>
          <span className="text-neutral-500">Dashboard</span>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <div className="relative">
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-52 md:w-80 rounded-xl bg-muted pl-9 pr-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] border border-transparent focus:border-[hsl(var(--primary-200))]"
              placeholder="Search candidates, jobs, tasks…"
              aria-label="Search"
            />
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
          </div>
          <button className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[hsl(var(--primary-600))] text-white px-3 py-2 text-sm hover:bg-[hsl(var(--primary-700))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[hsl(var(--ring))]">
            <Plus className="size-4" />
            Post Job
          </button>
          <button className="hidden sm:inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]">
            <Plus className="size-4" />
            Add Candidate
          </button>
          <button aria-label="Notifications" className="inline-flex items-center justify-center size-9 rounded-full hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]">
            <Bell className="size-5" />
          </button>
          <button aria-label="User menu" className="inline-flex items-center gap-2 rounded-full border pl-2 pr-3 py-1.5 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]">
            <div className="size-6 rounded-full bg-neutral-200 grid place-items-center">
              <User className="size-4 text-neutral-600" />
            </div>
            <span className="hidden md:inline text-sm">You</span>
            <ChevronDown className="size-4 text-neutral-500" />
          </button>
        </div>
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}


