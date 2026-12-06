"use client"

import { Check, Clock, Lock, Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { InterestPill } from "@/components/campus/interest-pill"
import { AvatarStack } from "@/components/campus/student-avatar"
import { circleMemberCount, useCampus } from "@/lib/campus-store"
import { CIRCLE_STYLES, CURRENT_USER_ID, type Circle } from "@/lib/mock-data"

export function CircleCard({ circle }: { circle: Circle }) {
  const { joinedCircles, toggleCircle } = useCampus()
  const joined = joinedCircles.has(circle.id)
  const inviteOnly = circle.visibility === "invite"
  const isHost = circle.hostId === CURRENT_USER_ID
  const members = circleMemberCount(circle, joined)
  const style = CIRCLE_STYLES.find((item) => item.id === circle.style)?.label

  const idleLabel = inviteOnly ? "Request to join" : "Join"
  const activeLabel = inviteOnly && !isHost ? "Requested" : "Joined"

  function handleToggle() {
    const nowJoined = toggleCircle(circle.id)
    if (nowJoined) {
      toast.success(inviteOnly ? `Request sent to ${circle.name}` : `You joined ${circle.name}`, {
        description: inviteOnly ? "The host will review it soon." : circle.cadence,
      })
    } else {
      toast(`Left ${circle.name}`)
    }
  }

  const memberIds = joined ? [CURRENT_USER_ID, ...circle.memberIds] : circle.memberIds

  return (
    <article className="flex flex-col gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-foreground/20">
      <div className="flex items-center justify-between gap-2">
        <InterestPill id={circle.interest} />
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          {inviteOnly && <Lock className="size-3" aria-hidden="true" />}
          {inviteOnly ? "Invite-only" : style}
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="font-serif text-xl font-semibold leading-tight text-balance">{circle.name}</h3>
        <p className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
          <Clock className="size-3.5" aria-hidden="true" />
          {circle.cadence}
        </p>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{circle.purpose}</p>
      <div className="mt-auto flex items-center justify-between gap-3 border-t pt-4">
        <div className="flex items-center gap-2">
          {memberIds.length > 0 && <AvatarStack ids={memberIds} max={3} />}
          <span className="font-mono text-xs text-muted-foreground">{members} members</span>
        </div>
        {isHost ? (
          <span className="rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground">
            You host this
          </span>
        ) : (
          <Button
            size="sm"
            variant={joined ? "outline" : "default"}
            onClick={handleToggle}
            aria-pressed={joined}
            className="h-9 px-3"
          >
            {joined ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
            {joined ? activeLabel : idleLabel}
            <span className="sr-only">{` ${circle.name}`}</span>
          </Button>
        )}
      </div>
    </article>
  )
}
