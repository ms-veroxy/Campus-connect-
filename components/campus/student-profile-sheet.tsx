"use client"

import * as React from "react"
import { Check, Clock, MapPin, Send, UserPlus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { InterestPill } from "@/components/campus/interest-pill"
import { StudentAvatar } from "@/components/campus/student-avatar"
import { getMatchScore, getSharedInterests, useCampus } from "@/lib/campus-store"
import { getInterest } from "@/lib/mock-data"

export function StudentProfileSheet() {
  const { activeStudentId, openStudent, students } = useCampus()
  const student = students.find((item) => item.id === activeStudentId)

  return (
    <Sheet open={Boolean(student)} onOpenChange={(open) => !open && openStudent(null)}>
      <SheetContent className="w-full gap-0 overflow-y-auto p-0 sm:max-w-md">
        {student && <ProfileBody key={student.id} studentId={student.id} />}
      </SheetContent>
    </Sheet>
  )
}

function ProfileBody({ studentId }: { studentId: string }) {
  const { students, myInterests, connections, toggleConnection, circles, notes, sendNote } = useCampus()
  const student = students.find((item) => item.id === studentId)!
  const [draft, setDraft] = React.useState("")
  const connected = connections.has(student.id)
  const shared = getSharedInterests(myInterests, student.interests)
  const score = getMatchScore(myInterests, student.interests)
  const theirCircles = circles.filter((circle) => circle.memberIds.includes(student.id))
  const sentNotes = notes.filter((note) => note.studentId === student.id)
  const firstName = student.name.split(" ")[0]

  const prompts = shared.length
    ? shared.slice(0, 2).map((id) => `Hey ${firstName}! Saw we're both into ${getInterest(id).label.toLowerCase()} — want to link up this week?`)
    : [`Hi ${firstName}, your ${student.currently[0]?.value.toLowerCase()} project sounds great. Mind if I ask about it?`]

  function handleConnect() {
    const nowConnected = toggleConnection(student.id)
    toast(nowConnected ? `Connected with ${student.name}` : `Removed ${student.name} from connections`)
  }

  function handleSend(event: React.FormEvent) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    sendNote(student.id, text)
    setDraft("")
    toast.success(`Icebreaker sent to ${firstName}`)
  }

  return (
    <>
      <SheetHeader className="gap-4 border-b bg-muted/50 p-6">
        <div className="flex items-center gap-4">
          <StudentAvatar student={student} size="xl" />
          <div className="flex min-w-0 flex-col gap-1">
            <SheetTitle className="font-serif text-2xl font-semibold">{student.name}</SheetTitle>
            <SheetDescription className="text-sm">
              {student.major} · {student.classYear}
            </SheetDescription>
            <p className="font-mono text-xs text-muted-foreground">
              {student.handle} · {student.pronouns} · {"'"}
              {String(student.gradYear).slice(2)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={handleConnect} variant={connected ? "outline" : "default"} className="h-10 flex-1">
            {connected ? <Check aria-hidden="true" /> : <UserPlus aria-hidden="true" />}
            {connected ? "Connected" : "Connect"}
          </Button>
          <div className="flex h-10 flex-col justify-center rounded-lg border bg-card px-3">
            <span className="font-mono text-sm font-semibold leading-none">{score}%</span>
            <span className="text-[11px] text-muted-foreground">match</span>
          </div>
        </div>
      </SheetHeader>

      <div className="flex flex-col gap-7 p-6">
        <section className="flex flex-col gap-2">
          <h3 className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">About</h3>
          <p className="leading-relaxed text-pretty">{student.about}</p>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Passions {shared.length > 0 && <span className="text-primary">· {shared.length} shared with you</span>}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {student.interests.map((id) => (
              <InterestPill key={id} id={id} size="md" highlighted={shared.includes(id)} />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">Currently</h3>
          <dl className="flex flex-col divide-y rounded-lg border bg-card">
            {student.currently.map((item) => (
              <div key={item.label} className="flex gap-4 px-4 py-3 text-sm">
                <dt className="w-24 shrink-0 text-muted-foreground">{item.label}</dt>
                <dd className="font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">Find them</h3>
          <ul className="flex flex-col gap-2 text-sm">
            {student.availability.map((slot) => (
              <li key={slot} className="flex items-center gap-2">
                <Clock className="size-4 text-muted-foreground" aria-hidden="true" />
                {slot}
              </li>
            ))}
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-muted-foreground" aria-hidden="true" />
              {student.hangout}
            </li>
          </ul>
          {theirCircles.length > 0 && (
            <p className="text-sm text-muted-foreground">
              In {theirCircles.map((circle) => circle.name).join(", ")}
            </p>
          )}
        </section>

        <section className="flex flex-col gap-3 rounded-xl border bg-card p-4">
          <h3 className="font-serif text-lg font-semibold">Send an icebreaker note</h3>
          {sentNotes.length > 0 && (
            <ul className="flex flex-col gap-2" aria-label="Notes you sent">
              {sentNotes.map((note) => (
                <li key={note.id} className="ml-8 rounded-lg rounded-br-sm bg-primary px-3 py-2 text-sm text-primary-foreground">
                  {note.text}
                  <span className="mt-1 block font-mono text-[10px] text-primary-foreground/70">Sent {note.sentAt}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-2">
            {prompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => setDraft(prompt)}
                className="rounded-lg border bg-muted/60 px-3 py-2 text-left text-xs leading-relaxed text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {prompt}
              </button>
            ))}
          </div>
          <form onSubmit={handleSend} className="flex flex-col gap-2">
            <Label htmlFor="icebreaker" className="sr-only">
              Note to {firstName}
            </Label>
            <Textarea
              id="icebreaker"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={`Say hi to ${firstName}…`}
              rows={3}
              maxLength={280}
            />
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground">{draft.length}/280</span>
              <Button type="submit" disabled={!draft.trim()}>
                <Send aria-hidden="true" />
                Send note
              </Button>
            </div>
          </form>
        </section>
      </div>
    </>
  )
}
