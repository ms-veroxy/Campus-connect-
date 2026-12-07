"use client"

import * as React from "react"
import { UsersRound } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { EmptyState, PageHeader } from "@/components/campus/empty-state"
import { FilterChip } from "@/components/campus/filter-chip"
import { CircleCard } from "@/components/circles/circle-card"
import { CreateCircleDialog } from "@/components/circles/create-circle-dialog"
import { useCampus } from "@/lib/campus-store"
import { CIRCLE_STYLES, INTERESTS, type CircleStyle, type InterestId } from "@/lib/mock-data"

type Membership = "all" | "joined" | "explore"

export function CirclesView() {
  const { circles, joinedCircles, filterInterests, clearFilters } = useCampus()
  const [membership, setMembership] = React.useState<Membership>("all")
  const [styles, setStyles] = React.useState<CircleStyle[]>([])
  const [interest, setInterest] = React.useState<InterestId | "any">("any")

  const visible = circles.filter((circle) => {
    const joined = joinedCircles.has(circle.id)
    if (membership === "joined" && !joined) return false
    if (membership === "explore" && joined) return false
    if (styles.length && !styles.includes(circle.style)) return false
    if (interest !== "any" && circle.interest !== interest) return false
    if (filterInterests.length && !filterInterests.includes(circle.interest)) return false
    return true
  })

  function toggleStyle(style: CircleStyle) {
    setStyles((current) => (current.includes(style) ? current.filter((s) => s !== style) : [...current, style]))
  }

  function resetAll() {
    setMembership("all")
    setStyles([])
    setInterest("any")
    clearFilters()
  }

  return (
    <>
      <PageHeader
        eyebrow={`${circles.length} circles · ${joinedCircles.size} joined`}
        title={
          <>
            Interest <span className="italic font-normal">circles</span>
          </>
        }
        description="Small recurring groups that actually meet. Join a few, or start the one campus is missing."
        action={<CreateCircleDialog onCreated={() => setMembership("all")} />}
      />

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Tabs value={membership} onValueChange={(value) => setMembership(value as Membership)}>
            <TabsList className="h-11">
              <TabsTrigger value="all" className="h-9 px-4">All</TabsTrigger>
              <TabsTrigger value="joined" className="h-9 px-4">Joined</TabsTrigger>
              <TabsTrigger value="explore" className="h-9 px-4">Explore</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center gap-2">
            <Label htmlFor="circle-interest-filter" className="text-sm text-muted-foreground">
              Interest
            </Label>
            <Select value={interest} onValueChange={(value) => setInterest(value as InterestId | "any")}>
              <SelectTrigger id="circle-interest-filter" className="h-10 w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any interest</SelectItem>
                {INTERESTS.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div role="group" aria-label="Activity style" className="flex flex-wrap gap-2">
          {CIRCLE_STYLES.map((style) => (
            <FilterChip key={style.id} active={styles.includes(style.id)} onClick={() => toggleStyle(style.id)}>
              {style.label}
            </FilterChip>
          ))}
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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((circle) => (
            <CircleCard key={circle.id} circle={circle} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={UsersRound}
          title={membership === "joined" ? "You haven't joined any of these" : "No circles fit those filters"}
          description="Loosen a filter or two — or create the circle you wish existed."
          actionLabel="Reset filters"
          onAction={resetAll}
        />
      )}
    </>
  )
}
