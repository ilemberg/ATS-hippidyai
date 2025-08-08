import { cn } from "../utils/cn"

export function BrandMark({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden
        className="inline-block size-2.5 rounded-full bg-[hsl(var(--primary-600))] shadow-[0_0_0_2px_hsl(var(--primary-100))]"
      />
      <span className="font-semibold tracking-tight">hippidy.ai</span>
    </div>
  )
}

export function Tagline({ className }: { className?: string }) {
  return <span className={cn("text-xs text-neutral-500", className)}>simple.smart.hiring</span>
}


