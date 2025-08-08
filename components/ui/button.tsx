import * as React from "react"
import { cn } from "../utils/cn"

type Variant = 'primary' | 'secondary' | 'ghost'

export function Button({ className, variant = 'secondary', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  const base = "inline-flex items-center justify-center gap-2 rounded-xl text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
  const styles: Record<Variant, string> = {
    primary: "bg-[hsl(var(--primary-600))] text-white hover:bg-[hsl(var(--primary-700))]",
    secondary: "border hover:bg-muted",
    ghost: "hover:bg-muted",
  }
  return <button className={cn(base, styles[variant], className)} {...props} />
}


