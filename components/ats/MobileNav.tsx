"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { navItems } from "./nav-items"
import { X } from "lucide-react"
import { BrandMark, Tagline } from "./Brand"

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div className={`fixed inset-0 z-50 md:hidden transition ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div className={`absolute inset-0 bg-black/40 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} onClick={onClose} />
      <div className={`absolute left-0 top-0 h-full w-72 bg-white dark:bg-neutral-900 border-r transition-transform ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-14 flex items-center justify-between px-4 border-b">
          <div className="flex flex-col">
            <BrandMark />
            <Tagline />
          </div>
          <button aria-label="Close" className="size-8 grid place-items-center rounded-md hover:bg-muted" onClick={onClose}><X className="size-5" /></button>
        </div>
        <nav className="py-3">
          <ul className="space-y-1 px-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm hover:bg-muted" onClick={onClose}>
                  <item.icon className="size-4" />
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}


