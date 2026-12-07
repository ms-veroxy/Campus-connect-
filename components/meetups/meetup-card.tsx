"use client"

import { Check, MapPin } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InterestPill, toneClasses } from "@/components/campus/interest-pill"
import { StudentAvatar } from "@/components/campus/student-avatar"
import { meetupAttendeeCount, useCampus } from "@/lib/campus-store"
import { ALL_PEOPLE, CURRENT_USER_ID, getInterest, type Meetup } from "@/lib/mock-data"

export function useMeetupRsvp(meetup: Meetup) {
  const { rsvps, toggleRsvp } = useCampus()
  const going = rsvps.has(meetup.id)
  const attendees = meetupAttendeeCount(meetup, going)
  const spotsLeft = Math.max(0, meetup.capacity - attendees)
  const full = spotsLeft === 0 && !going

  function toggle() {
    if (full) return
    const nowGoing = toggleRsvp(meetup.id)
    toast(nowGoing ? `You're going to ${meetup.title}` : `RSVP cancelled`, {
      description: nowGoing ? `${meetup.day} ${meetup.date} · ${meetup.time} · ${meetup.location}` : meetup.title,
    })
  }

  return { going, attendees, spotsLeft, full, toggle }
}

export function MeetupCard({ meetup }: { meetup: Meetup }) {
  const { openStudent } = useCampus()
  const { going, attendees, spotsLeft, full, toggle } = useMeetupRsvp(meetup)
  const host = ALL_PEOPLE.find((person) => person.id === meetup.hostId)
  const isHost = meetup.hostId === CURRENT_USER_ID
  const tone = getInterest(meetup.interest).tone
  const fillPercent = Math.min(100, (attendees / meetup.capacity) * 100)

  return (
    <article className="flex gap-4 rounded-2xl border bg-card p-4 transition-colors hover:border-foreground/20 md:p-5">
      <div
        className={cn(
          "flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-xl font-mono leading-none",
          toneClasses[tone],
        )}
      >
        <span className="text-xs uppercase">{meetup.day}</span>
        <span className="mt-1.5 font-serif text-2xl font-semibold">{meetup.date.split(" ")[1]}</span>
        <span className="mt-1 text-[10px] uppercase">{meetup.date.split(" ")[0]}</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <InterestPill id={meetup.interest} />
          {meetup.live && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-highlight">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-highlight opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-highlight" />
              </span>
              Today
            </span>
          )}
          {meetup.free ? (
            <span className="text-xs text-muted-foreground">Free</span>
          ) : (
            <span className="text-xs text-muted-foreground">Small fee</span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-serif text-lg font-semibold leading-snug text-balance">{meetup.title}</h3>
          <p className="font-mono text-xs text-muted-foreground">{meetup.time}</p>
          <p className="flex items-start gap-1.5 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            {meetup.location}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-pretty">{meetup.description}</p>

        {host && (
          <button
            type="button"
            onClick={() => !isHost && openStudent(host.id)}
            disabled={isHost}
            className="flex w-fit items-center gap-2 rounded-full text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 enabled:hover:underline"
          >
            <StudentAvatar student={host} size="xs" />
            <span className="text-muted-foreground">
              Hosted by <span className="font-medium text-foreground">{isHost ? "you" : host.name}</span>
            </span>
          </button>
        )}

        <div className="mt-auto flex items-center gap-4 border-t pt-3">
          <div className="flex flex-1 flex-col gap-1.5">
            <div className="flex justify-between font-mono text-xs text-muted-foreground">
              <span>
                {attendees}/{meetup.capacity} going
              </span>
              <span className={cn(spotsLeft <= 2 && "text-highlight")}>
                {spotsLeft === 0 ? "Full" : `${spotsLeft} left`}
              </span>
            </div>
            <div
              className="h-1.5 overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-valuenow={attendees}
              aria-valuemin={0}
              aria-valuemax={meetup.capacity}
              aria-label="Spots filled"
            >
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${fillPercent}%` }} />
            </div>
          </div>
          <Button
            onClick={toggle}
            disabled={full}
            variant={going ? "outline" : "default"}
            aria-pressed={going}
            className="h-10 min-w-24"
          >
            {going && <Check aria-hidden="true" />}
            {going ? "Going" : full ? "Full" : "RSVP"}
            <span className="sr-only">{` for ${meetup.title}`}</span>
          </Button>
        </div>
      </div>
    </article>
  )
}
