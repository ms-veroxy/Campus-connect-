"use client"

import * as React from "react"
import Link from "next/link"
import { CalendarDays, Check, Pencil, Plus, UserRound, UsersRound, X } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { EmptyState } from "@/components/campus/empty-state"
import { InterestPill, toneClasses } from "@/components/campus/interest-pill"
import { StudentAvatar } from "@/components/campus/student-avatar"
import { getMatchScore, getSharedInterests, useCampus } from "@/lib/campus-store"
import { INTERESTS, getInterest } from "@/lib/mock-data"

export function ProfileView() {
  const { me, myInterests, joinedCircles, rsvps, connections } = useCampus()

  return (
    <>
      <ProfileHeader />
      <Tabs defaultValue="passions" className="gap-6">
        <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
          <TabsList className="h-11 w-max">
            <TabsTrigger value="passions" className="h-9 px-4">
              Your passions <Count n={myInterests.length} />
            </TabsTrigger>
            <TabsTrigger value="circles" className="h-9 px-4">
              Joined circles <Count n={joinedCircles.size} />
            </TabsTrigger>
            <TabsTrigger value="rsvps" className="h-9 px-4">
              Upcoming RSVPs <Count n={rsvps.size} />
            </TabsTrigger>
            <TabsTrigger value="connections" className="h-9 px-4">
              Connections <Count n={connections.size} />
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="passions">
          <PassionsTab />
        </TabsContent>
        <TabsContent value="circles">
          <JoinedCirclesTab />
        </TabsContent>
        <TabsContent value="rsvps">
          <RsvpsTab />
        </TabsContent>
        <TabsContent value="connections">
          <ConnectionsTab />
        </TabsContent>
      </Tabs>
      <span className="sr-only">{`Profile of ${me.name}`}</span>
    </>
  )
}

function Count({ n }: { n: number }) {
  return <span className="font-mono text-xs text-muted-foreground">{n}</span>
}

function ProfileHeader() {
  const { me, myInterests, updateBio } = useCampus()
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState(me.bio)

  function save(event: React.FormEvent) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    updateBio(text)
    setEditing(false)
    toast.success("Bio updated")
  }

  return (
    <header className="flex flex-col gap-6 border-b pb-8 md:flex-row md:items-start">
      <StudentAvatar student={{ name: me.name, interests: myInterests }} size="xl" className="size-24 text-3xl" />
      <div className="flex flex-1 flex-col gap-3">
        <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
          {me.handle} · {me.pronouns} · Class of {me.gradYear}
        </p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight md:text-5xl">{me.name}</h1>
        <p className="text-muted-foreground">
          {me.major} · {me.classYear}
        </p>
        {editing ? (
          <form onSubmit={save} className="flex max-w-xl flex-col gap-2">
            <Label htmlFor="bio" className="sr-only">
              Your one-line bio
            </Label>
            <Textarea id="bio" value={draft} onChange={(e) => setDraft(e.target.value)} rows={2} maxLength={120} autoFocus />
            <div className="flex items-center gap-2">
              <Button type="submit" size="sm" disabled={!draft.trim()}>
                Save
              </Button>
              <Button type="button" size="sm" variant="ghost" onClick={() => { setDraft(me.bio); setEditing(false) }}>
                Cancel
              </Button>
              <span className="ml-auto font-mono text-xs text-muted-foreground">{draft.length}/120</span>
            </div>
          </form>
        ) : (
          <div className="flex max-w-xl items-start gap-2">
            <p className="font-serif text-xl leading-relaxed italic text-pretty">{`"${me.bio}"`}</p>
            <Button variant="ghost" size="icon" onClick={() => setEditing(true)} aria-label="Edit bio" className="shrink-0">
              <Pencil aria-hidden="true" />
            </Button>
          </div>
        )}
        <div className="flex flex-wrap gap-1.5">
          {myInterests.map((id) => (
            <InterestPill key={id} id={id} size="md" />
          ))}
        </div>
      </div>
    </header>
  )
}

function PassionsTab() {
  const { myInterests, toggleMyInterest, students } = useCampus()

  const graph = myInterests
    .map((id) => ({ id, peers: students.filter((s) => s.interests.includes(id)).length }))
    .sort((a, b) => b.peers - a.peers)
  const maxPeers = Math.max(1, ...graph.map((g) => g.peers))

  const topMatches = students
    .map((student) => ({ student, score: getMatchScore(myInterests, student.interests) }))
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)

  function handleToggle(id: (typeof INTERESTS)[number]["id"]) {
    const adding = !myInterests.includes(id)
    toggleMyInterest(id)
    toast(adding ? `Added ${getInterest(id).label}` : `Removed ${getInterest(id).label}`, {
      description: "Match scores across Discover were recalculated.",
    })
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
      <section aria-labelledby="catalog" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 id="catalog" className="font-serif text-2xl font-semibold">Passion catalog</h2>
          <p className="text-sm text-muted-foreground">Tap to add or remove. Changes ripple through every match on campus.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((interest) => {
            const selected = myInterests.includes(interest.id)
            return (
              <button
                key={interest.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleToggle(interest.id)}
                className={cn(
                  "inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected
                    ? cn(toneClasses[interest.tone], "border-transparent")
                    : "bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                )}
              >
                {selected ? <X className="size-3.5" aria-hidden="true" /> : <Plus className="size-3.5" aria-hidden="true" />}
                {interest.label}
              </button>
            )
          })}
        </div>
      </section>

      <div className="flex flex-col gap-6">
        <section aria-labelledby="graph" className="flex flex-col gap-3 rounded-2xl border bg-card p-5">
          <h2 id="graph" className="font-serif text-xl font-semibold">Your interest graph</h2>
          {graph.length ? (
            <ul className="flex flex-col gap-3">
              {graph.map(({ id, peers }) => (
                <li key={id} className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm">
                    <span>{getInterest(id).label}</span>
                    <span className="font-mono text-xs text-muted-foreground">{peers} peers</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                    <div
                      className={cn("h-full rounded-full transition-all", toneClasses[getInterest(id).tone])}
                      style={{ width: `${(peers / maxPeers) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">Add a passion to see who shares it.</p>
          )}
        </section>
        <section aria-labelledby="top-matches" className="flex flex-col gap-3">
          <h2 id="top-matches" className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Top matches right now
          </h2>
          {topMatches.length ? (
            <ul className="flex flex-col divide-y rounded-2xl border bg-card">
              {topMatches.map(({ student, score }) => (
                <PersonRow key={student.id} studentId={student.id} meta={`${score}% match`} />
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No matches yet — pick a few passions.</p>
          )}
        </section>
      </div>
    </div>
  )
}

function PersonRow({ studentId, meta }: { studentId: string; meta: string }) {
  const { students, openStudent } = useCampus()
  const student = students.find((s) => s.id === studentId)
  if (!student) return null
  return (
    <li>
      <button
        type="button"
        onClick={() => openStudent(student.id)}
        className="flex w-full items-center gap-3 p-4 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted"
      >
        <StudentAvatar student={student} size="sm" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="font-medium">{student.name}</span>
          <span className="truncate text-xs text-muted-foreground">{student.major}</span>
        </span>
        <span className="font-mono text-xs text-primary">{meta}</span>
      </button>
    </li>
  )
}

function JoinedCirclesTab() {
  const { circles, joinedCircles, toggleCircle } = useCampus()
  const joined = circles.filter((circle) => joinedCircles.has(circle.id))

  if (!joined.length)
    return (
      <EmptyState icon={UsersRound} title="No circles yet" description="Find a weekly group that fits your passions." />
    )

  return (
    <ul className="flex flex-col divide-y rounded-2xl border bg-card">
      {joined.map((circle) => (
        <li key={circle.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="font-serif text-lg font-semibold">{circle.name}</span>
              <InterestPill id={circle.interest} />
            </div>
            <span className="font-mono text-xs text-muted-foreground">{circle.cadence}</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toggleCircle(circle.id)
              toast(`Left ${circle.name}`)
            }}
          >
            Leave
          </Button>
        </li>
      ))}
      <li className="p-4">
        <Link href="/circles" className="text-sm font-medium text-primary hover:underline">
          Browse more circles
        </Link>
      </li>
    </ul>
  )
}

function RsvpsTab() {
  const { meetups, rsvps, toggleRsvp } = useCampus()
  const going = meetups.filter((meetup) => rsvps.has(meetup.id))

  if (!going.length)
    return (
      <EmptyState icon={CalendarDays} title="No RSVPs this week" description="Check Meetups for something happening soon." />
    )

  return (
    <ul className="flex flex-col divide-y rounded-2xl border bg-card">
      {going.map((meetup) => (
        <li key={meetup.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <span className={cn("flex size-12 shrink-0 flex-col items-center justify-center rounded-lg font-mono leading-none", toneClasses[getInterest(meetup.interest).tone])}>
            <span className="text-[10px] uppercase">{meetup.day}</span>
            <span className="mt-1 text-sm font-semibold">{meetup.date.split(" ")[1]}</span>
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="font-medium">{meetup.title}</span>
            <span className="font-mono text-xs text-muted-foreground">
              {meetup.time} · {meetup.location}
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toggleRsvp(meetup.id)
              toast("RSVP cancelled", { description: meetup.title })
            }}
          >
            <Check aria-hidden="true" />
            Going · cancel
          </Button>
        </li>
      ))}
    </ul>
  )
}

function ConnectionsTab() {
  const { students, connections, myInterests } = useCampus()
  const connected = students.filter((student) => connections.has(student.id))

  if (!connected.length)
    return (
      <EmptyState icon={UserRound} title="No connections yet" description="Head to Discover and connect with someone who shares a passion." />
    )

  return (
    <ul className="grid divide-y rounded-2xl border bg-card">
      {connected.map((student) => {
        const shared = getSharedInterests(myInterests, student.interests)
        return (
          <PersonRow
            key={student.id}
            studentId={student.id}
            meta={shared.length ? `${shared.length} shared` : "New perspective"}
          />
        )
      })}
    </ul>
  )
}
