"use client"

import { Check, UserPlus } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InterestPill } from "@/components/campus/interest-pill"
import { StudentAvatar } from "@/components/campus/student-avatar"
import { getMatchScore, getSharedInterests, useCampus } from "@/lib/campus-store"
import { getInterest, type Student } from "@/lib/mock-data"

export function StudentCard({ student }: { student: Student }) {
  const { myInterests, filterInterests, connections, toggleConnection, openStudent } = useCampus()
  const connected = connections.has(student.id)
  const shared = getSharedInterests(myInterests, student.interests)
  const score = getMatchScore(myInterests, student.interests)
  const highlightSet = filterInterests.length ? filterInterests : shared

  function handleConnect() {
    const nowConnected = toggleConnection(student.id)
    toast(nowConnected ? `Connected with ${student.name}` : `Removed ${student.name} from connections`, {
      description: nowConnected ? "They'll see your profile in their requests." : undefined,
    })
  }

  return (
    <article className="flex flex-col gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-foreground/20">
      <div className="flex items-start gap-3">
        <StudentAvatar student={student} />
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="font-serif text-lg font-semibold leading-tight">{student.name}</h3>
          <p className="truncate text-sm text-muted-foreground">
            {student.major} <span className="font-mono text-xs">{"'"}{String(student.gradYear).slice(2)}</span>
          </p>
        </div>
        <MatchMeter score={score} />
      </div>

      <p className="text-sm leading-relaxed text-pretty">{student.bio}</p>

      <div className="flex flex-wrap gap-1.5">
        {student.interests.map((id) => (
          <InterestPill
            key={id}
            id={id}
            highlighted={highlightSet.includes(id)}
            dimmed={filterInterests.length > 0 && !filterInterests.includes(id)}
          />
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        {shared.length > 0 ? (
          <>
            <span className="font-medium text-primary">
              {shared.length} shared {shared.length === 1 ? "passion" : "passions"}
            </span>
            {" · "}
            {shared.map((id) => getInterest(id).label).join(", ")}
          </>
        ) : (
          "No shared passions yet — could be a fresh perspective."
        )}
      </p>

      <div className="mt-auto flex gap-2">
        <Button
          onClick={handleConnect}
          variant={connected ? "outline" : "default"}
          className="h-10 flex-1"
          aria-pressed={connected}
        >
          {connected ? <Check aria-hidden="true" /> : <UserPlus aria-hidden="true" />}
          {connected ? "Connected" : "Connect"}
        </Button>
        <Button variant="ghost" className="h-10 flex-1" onClick={() => openStudent(student.id)}>
          View profile
          <span className="sr-only">{` of ${student.name}`}</span>
        </Button>
      </div>
    </article>
  )
}

function MatchMeter({ score }: { score: number }) {
  const filled = Math.round(score / 25)
  return (
    <div className="flex shrink-0 flex-col items-end gap-1" aria-label={`${score}% match`}>
      <span className="font-mono text-sm font-semibold leading-none">{score}%</span>
      <span className="flex gap-0.5" aria-hidden="true">
        {[0, 1, 2, 3].map((index) => (
          <span
            key={index}
            className={cn("h-1.5 w-2.5 rounded-full", index < filled ? "bg-primary" : "bg-muted")}
          />
        ))}
      </span>
    </div>
  )
}
