"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "../utils/cn"
import { useState } from "react"
import { Menu } from "lucide-react"
import { navItems } from "./nav-items"
import { BrandMark, Tagline } from "./Brand"

// items provided by nav-items.ts

export function SidebarNav() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={cn(
      "group/sidebar sticky top-0 h-[100dvh] border-r bg-white dark:bg-neutral-900 hidden md:flex flex-col transition-all duration-200",
      collapsed ? "w-16" : "w-64"
    )}>
      <div className="flex items-center gap-2 px-4 h-14 border-b">
        <button
          aria-label="Toggle sidebar"
          onClick={() => setCollapsed(!collapsed)}
          className="inline-flex items-center justify-center size-8 rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
        >
          <Menu className="size-5" />
        </button>
        {!collapsed && (
          <div className="flex flex-col">
            <BrandMark />
            <Tagline />
          </div>
        )}
      </div>
      <nav className="flex-1 py-3">
        <ul className="space-y-1 px-2">
          {navItems.map(item => {
            const active = pathname === item.href || (item.href === "/" && pathname === "/")
            const Icon = item.icon
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors",
                    active ? "bg-[hsl(var(--primary-50))] text-[hsl(var(--primary-700))] ring-1 ring-[hsl(var(--primary-100))]" :
                    "hover:bg-muted text-neutral-600 dark:text-neutral-300"
                  )}
                >
                  <Icon className="size-4" />
                  {!collapsed && <span>{item.name}</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="p-3">
        {!collapsed && (
          <div className="rounded-xl bg-[hsl(var(--primary-50))] text-[hsl(var(--primary-700))] p-3 text-xs">
            <div className="font-medium mb-1">Pro tip</div>
            Use shortcuts: / to search, ? for help.
          </div>
        )}
      </div>
    </aside>
  )
}


