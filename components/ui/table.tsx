import * as React from "react"
import { cn } from "../utils/cn"

export function Table({ className, ...props }: React.HTMLAttributes<HTMLTableElement>) {
  return <table className={cn("min-w-full text-sm", className)} {...props} />
}

export function THead(props: React.HTMLAttributes<HTMLTableSectionElement>) { return <thead {...props} /> }
export function TBody(props: React.HTMLAttributes<HTMLTableSectionElement>) { return <tbody {...props} /> }
export function TR(props: React.HTMLAttributes<HTMLTableRowElement>) { return <tr {...props} /> }
export function TH({ className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) { return <th className={cn("px-5 py-2 text-left text-neutral-600", className)} {...props} /> }
export function TD({ className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) { return <td className={cn("px-5 py-3", className)} {...props} /> }


