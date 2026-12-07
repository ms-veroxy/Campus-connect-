"use client"

import { cn } from "@/lib/utils"

interface FilterChipProps extends React.ComponentProps<"button"> {
  active: boolean
  count?: number
}

export function FilterChip({ active, count, className, children, ...props }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:h-9",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "bg-card text-foreground hover:border-foreground/30 hover:bg-muted",
        className,
      )}
      {...props}
    >
      {children}
      {typeof count === "number" && (
        <span
          className={cn(
            "font-mono text-[11px]",
            active ? "text-primary-foreground/75" : "text-muted-foreground",
          )}
        >
          {count}
        </span>
      )}
    </button>
  )
}
