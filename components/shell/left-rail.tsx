"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useCampus } from "@/lib/campus-store"
import { InterestPill } from "@/components/campus/interest-pill"
import { NAV_ITEMS, isActivePath } from "@/components/shell/nav-items"

export function LeftRail() {
  const pathname = usePathname()
  const { joinedCircles, rsvps, connections, myInterests } = useCampus()
  const counts: Record<string, number | undefined> = {
    "/circles": joinedCircles.size,
    "/meetups": rsvps.size,
    "/profile": connections.size,
  }

  return (
    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-56 shrink-0 flex-col gap-8 border-r px-4 py-6 md:flex lg:w-60">
      <nav aria-label="Primary">
        <ul className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActivePath(pathname, item.href)
            const Icon = item.icon
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    active
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                  {item.label}
                  {counts[item.href] !== undefined && (
                    <span className="ml-auto font-mono text-xs text-muted-foreground">
                      {counts[item.href]}
                    </span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <section aria-labelledby="rail-passions" className="flex flex-col gap-3 px-3">
        <h2 id="rail-passions" className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          Your passions
        </h2>
        {myInterests.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {myInterests.map((id) => (
              <InterestPill key={id} id={id} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No passions yet.</p>
        )}
        <Link href="/profile" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          Edit passions
        </Link>
      </section>

      <p className="mt-auto px-3 text-xs leading-relaxed text-muted-foreground">
        Pacific Coast University
        <br />
        <span className="font-mono">Fall Term · Week 14</span>
      </p>
    </aside>
  )
}
