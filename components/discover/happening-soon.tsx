"use client"

import Link from "next/link"
import { Check, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { toneClasses } from "@/components/campus/interest-pill"
import { useMeetupRsvp } from "@/components/meetups/meetup-card"
import { useCampus } from "@/lib/campus-store"
import { getInterest, type Meetup } from "@/lib/mock-data"

export function HappeningSoon() {
  const { meetups, filterInterests } = useCampus()
  const soon = meetups
    .filter((meetup) => meetup.thisWeek)
    .filter((meetup) => !filterInterests.length || filterInterests.includes(meetup.interest))
    .slice(0, 6)

  return (
    <section aria-labelledby="happening-soon" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <h2 id="happening-soon" className="flex items-center gap-2 font-serif text-2xl font-semibold">
          <span className="size-2 rounded-full bg-highlight" aria-hidden="true" />
          Happening soon
        </h2>
        <Link href="/meetups" className="text-sm font-medium text-primary hover:underline">
          All meetups
        </Link>
      </div>
      {soon.length === 0 ? (
        <p className="rounded-xl border border-dashed px-4 py-6 text-sm text-muted-foreground">
          Nothing on the calendar for these passions this week. Host one from the top bar.
        </p>
      ) : (
        <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
          <ul className="flex w-max gap-3 pb-2">
            {soon.map((meetup) => (
              <SoonCard key={meetup.id} meetup={meetup} />
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

function SoonCard({ meetup }: { meetup: Meetup }) {
  const { going, spotsLeft, full, toggle } = useMeetupRsvp(meetup)
  const tone = getInterest(meetup.interest).tone

  return (
    <li className="flex w-64 flex-col gap-3 rounded-xl border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className={cn("rounded-md px-2 py-1 font-mono text-[11px] font-medium uppercase", toneClasses[tone])}>
          {meetup.live ? "Today" : meetup.day} · {meetup.time}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">{spotsLeft} left</span>
      </div>
      <h3 className="line-clamp-2 font-medium leading-snug">{meetup.title}</h3>
      <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
        <MapPin className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
        <span className="line-clamp-1">{meetup.location}</span>
      </p>
      <Button
        size="sm"
        variant={going ? "outline" : "secondary"}
        onClick={toggle}
        disabled={full}
        aria-pressed={going}
        className="mt-auto h-9"
      >
        {going && <Check aria-hidden="true" />}
        {going ? "Going" : full ? "Full" : "RSVP"}
        <span className="sr-only">{` for ${meetup.title}`}</span>
      </Button>
    </li>
  )
}
