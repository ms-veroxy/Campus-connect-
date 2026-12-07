"use client"

import * as React from "react"
import Image from "next/image"
import { SearchX } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CardGridSkeleton } from "@/components/campus/card-skeletons"
import { EmptyState } from "@/components/campus/empty-state"
import { CircleCard } from "@/components/circles/circle-card"
import { HappeningSoon } from "@/components/discover/happening-soon"
import { InterestStrip } from "@/components/discover/interest-strip"
import { StudentCard } from "@/components/discover/student-card"
import { getMatchScore, useCampus } from "@/lib/campus-store"
import { getInterest } from "@/lib/mock-data"

export function DiscoverView() {
  const { students, circles, myInterests, filterInterests, clearFilters, isFiltering } = useCampus()
  const [mode, setMode] = React.useState("people")

  const matches = (interests: string[]) =>
    !filterInterests.length || filterInterests.some((id) => interests.includes(id))

  const people = students
    .filter((student) => matches(student.interests))
    .map((student) => ({ student, score: getMatchScore(myInterests, student.interests) }))
    .sort((a, b) => b.score - a.score)
  const activeCircles = circles.filter((circle) => matches([circle.interest]))

  const filterLabel = filterInterests.map((id) => getInterest(id).label).join(" or ")

  return (
    <>
      <section className="grid items-center gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-4">
          <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Issue 14 · The Discover Pages
          </p>
          <h1 className="font-serif text-5xl leading-[1.05] font-semibold tracking-tight text-balance md:text-6xl">
            Find your people, <span className="italic font-normal text-primary">off the screen.</span>
          </h1>
          <p className="max-w-md leading-relaxed text-muted-foreground text-pretty">
            Students who share your passions, circles that meet every week, and plans for this Saturday. Pick a few
            interests to tune the whole campus to you.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border bg-card">
          <Image
            src="/images/campus-zine.png"
            alt="Illustration of students on a campus quad: one carrying a surfboard, one hiking, one painting at an easel, and two reading under a tree."
            width={1376}
            height={768}
            priority
            className="h-auto w-full"
          />
        </div>
      </section>

      <InterestStrip />

      <HappeningSoon />

      <Tabs value={mode} onValueChange={setMode} className="gap-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <TabsList className="h-11 w-full md:w-auto">
            <TabsTrigger value="people" className="h-9 px-4">
              People to connect with
              <span className="font-mono text-xs text-muted-foreground">{people.length}</span>
            </TabsTrigger>
            <TabsTrigger value="circles" className="h-9 px-4">
              Active circles
              <span className="font-mono text-xs text-muted-foreground">{activeCircles.length}</span>
            </TabsTrigger>
          </TabsList>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {filterInterests.length
              ? `Showing ${filterLabel}`
              : mode === "people"
                ? "Sorted by shared passions with you"
                : "Every circle on campus"}
          </p>
        </div>

        <TabsContent value="people">
          {isFiltering ? (
            <CardGridSkeleton />
          ) : people.length ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {people.map(({ student }) => (
                <StudentCard key={student.id} student={student} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={SearchX}
              title="No one matches that mix yet"
              description="Try fewer passions at once, or reset to see everyone on campus."
              actionLabel="Reset filters"
              onAction={clearFilters}
            />
          )}
        </TabsContent>

        <TabsContent value="circles">
          {isFiltering ? (
            <CardGridSkeleton />
          ) : activeCircles.length ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeCircles.map((circle) => (
                <CircleCard key={circle.id} circle={circle} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={SearchX}
              title="No circles for that passion — yet"
              description="Reset the filter, or start the first one yourself from the Circles page."
              actionLabel="Reset filters"
              onAction={clearFilters}
            />
          )}
        </TabsContent>
      </Tabs>
    </>
  )
}
