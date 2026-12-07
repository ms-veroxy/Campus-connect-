"use client"

import * as React from "react"
import { CalendarX, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EmptyState, PageHeader } from "@/components/campus/empty-state"
import { FilterChip } from "@/components/campus/filter-chip"
import { MeetupCard } from "@/components/meetups/meetup-card"
import { useCampus } from "@/lib/campus-store"
import type { Meetup } from "@/lib/mock-data"

const FILTERS: { id: string; label: string; test: (meetup: Meetup) => boolean }[] = [
  { id: "week", label: "This Week", test: (m) => m.thisWeek },
  { id: "outdoor", label: "Outdoor", test: (m) => m.category === "outdoor" },
  { id: "tech", label: "Tech & Study", test: (m) => m.category === "tech" },
  { id: "arts", label: "Arts & Culture", test: (m) => m.category === "arts" },
  { id: "free", label: "Free / Open to All", test: (m) => m.free },
]

export function MeetupsView() {
  const { meetups, rsvps, setHostOpen, filterInterests, clearFilters } = useCampus()
  const [active, setActive] = React.useState<string[]>([])

  const visible = meetups.filter((meetup) => {
    if (filterInterests.length && !filterInterests.includes(meetup.interest)) return false
    return FILTERS.filter((filter) => active.includes(filter.id)).every((filter) => filter.test(meetup))
  })

  function toggle(id: string) {
    setActive((current) => (current.includes(id) ? current.filter((f) => f !== id) : [...current, id]))
  }

  return (
    <>
      <PageHeader
        eyebrow={`Week of Dec 7 · ${rsvps.size} RSVPs`}
        title={
          <>
            Campus <span className="italic font-normal">meetups</span>
          </>
        }
        description="Real places, real times. RSVP to hold a spot — hosts see the count update instantly."
        action={
          <Button onClick={() => setHostOpen(true)} className="h-10 rounded-full px-4">
            <Plus aria-hidden="true" />
            Host a session
          </Button>
        }
      />

      <div className="flex flex-col gap-3">
        <div role="group" aria-label="Filter meetups" className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
          <div className="flex w-max gap-2 md:w-auto md:flex-wrap">
            <FilterChip active={active.length === 0} onClick={() => setActive([])}>
              Everything
            </FilterChip>
            {FILTERS.map((filter) => (
              <FilterChip
                key={filter.id}
                active={active.includes(filter.id)}
                count={meetups.filter(filter.test).length}
                onClick={() => toggle(filter.id)}
              >
                {filter.label}
              </FilterChip>
            ))}
          </div>
        </div>
        {filterInterests.length > 0 && (
          <p className="text-sm text-muted-foreground">
            Also filtered by your top-bar passions.{" "}
            <button type="button" onClick={clearFilters} className="font-medium text-primary underline-offset-4 hover:underline">
              Clear
            </button>
          </p>
        )}
      </div>

      {visible.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {visible.map((meetup) => (
            <MeetupCard key={meetup.id} meetup={meetup} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={CalendarX}
          title="Nothing scheduled for that combo"
          description="Try removing a filter — or host the meetup yourself and be the first one there."
          actionLabel="Reset filters"
          onAction={() => {
            setActive([])
            clearFilters()
          }}
        />
      )}
    </>
  )
}
