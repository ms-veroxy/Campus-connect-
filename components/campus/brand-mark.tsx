import Link from "next/link"
import { cn } from "@/lib/utils"

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden="true">
      <rect width="32" height="32" rx="9" className="fill-primary" />
      <circle cx="12.5" cy="16" r="6" fill="none" strokeWidth="2.25" className="stroke-primary-foreground" />
      <circle cx="19.5" cy="16" r="6" fill="none" strokeWidth="2.25" className="stroke-primary-foreground" />
      <circle cx="16" cy="16" r="1.9" className="fill-highlight" />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <BrandMark />
      <span className="font-serif text-xl font-semibold tracking-tight">
        Campus <span className="italic font-normal">Connect</span>
      </span>
    </Link>
  )
}
