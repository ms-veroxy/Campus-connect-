"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { circleMemberCount, useCampus } from "@/lib/campus-store"
import { getInterest } from "@/lib/mock-data"
import { toneClasses } from "@/components/campus/interest-pill"

export function RightRail() {
  const { circles, joinedCircles, meetups, rsvps } = useCampus()
  const trending = [...circles].sort((a, b) => b.members - a.members).slice(0, 4)
  const upcoming = meetups.filter((meetup) => meetup.thisWeek).slice(0, 4)

  return (
    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-72 shrink-0 flex-col gap-8 overflow-y-auto border-l px-5 py-6 xl:flex">
      <section aria-labelledby="rail-trending" className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h2 id="rail-trending" className="font-serif text-lg font-semibold">
            Trending circles
          </h2>
          <Link href="/circles" className="text-xs font-medium text-primary hover:underline">
            See all
          </Link>
        </div>
        <ol className="flex flex-col">
          {trending.map((circle, index) => {
            const joined = joinedCircles.has(circle.id)
            return (
              <li key={circle.id} className="flex items-center gap-3 border-b py-3 last:border-b-0">
                <span className="w-4 font-mono text-xs text-muted-foreground">{index + 1}</span>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate text-sm font-medium">{circle.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {circleMemberCount(circle, joined)} members
                    {joined && <span className="text-primary"> · joined</span>}
                  </span>
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      <section aria-labelledby="rail-upcoming" className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h2 id="rail-upcoming" className="font-serif text-lg font-semibold">
            This week
          </h2>
          <Link href="/meetups" className="text-xs font-medium text-primary hover:underline">
            All meetups
          </Link>
        </div>
        <ul className="flex flex-col gap-2">
          {upcoming.map((meetup) => {
            const tone = getInterest(meetup.interest).tone
            const going = rsvps.has(meetup.id)
            return (
              <li key={meetup.id}>
                <Link
                  href="/meetups"
                  className="group flex gap-3 rounded-lg p-2 outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span
                    className={cn(
                      "flex size-11 shrink-0 flex-col items-center justify-center rounded-md font-mono leading-none",
                      toneClasses[tone],
                    )}
                  >
                    <span className="text-[10px] uppercase">{meetup.day}</span>
                    <span className="mt-1 text-sm font-semibold">{meetup.date.split(" ")[1]}</span>
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="flex items-center gap-1 text-sm font-medium leading-snug">
                      <span className="line-clamp-2">{meetup.title}</span>
                      <ArrowUpRight className="size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {meetup.time}
                      {going && <span className="text-primary"> · going</span>}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </aside>
  )
}
