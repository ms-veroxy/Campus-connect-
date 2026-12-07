"use client"

import * as React from "react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { useCampus } from "@/lib/campus-store"
import { CIRCLE_STYLES, INTERESTS, type CircleStyle, type InterestId } from "@/lib/mock-data"

export function CreateCircleDialog({ onCreated }: { onCreated?: () => void }) {
  const { addCircle, myInterests } = useCampus()
  const [open, setOpen] = React.useState(false)
  const [interest, setInterest] = React.useState<InterestId>(myInterests[0] ?? "reading")
  const [style, setStyle] = React.useState<CircleStyle>("hands-on")
  const [inviteOnly, setInviteOnly] = React.useState(false)
  const [errors, setErrors] = React.useState<Record<string, string>>({})

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name") ?? "").trim()
    const cadence = String(form.get("cadence") ?? "").trim()
    const purpose = String(form.get("purpose") ?? "").trim()

    const nextErrors: Record<string, string> = {}
    if (name.length < 3) nextErrors.name = "Circle names need at least 3 characters."
    if (!cadence) nextErrors.cadence = "Let people know when you meet."
    if (purpose.length < 20) nextErrors.purpose = "Describe the vibe in at least 20 characters."
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    addCircle({ name, interest, style, cadence, purpose, visibility: inviteOnly ? "invite" : "open" })
    toast.success(`${name} is live`, { description: "You're the host. It's at the top of the directory." })
    setOpen(false)
    setInviteOnly(false)
    onCreated?.()
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { setOpen(next); if (!next) setErrors({}) }}>
      <DialogTrigger asChild>
        <Button className="h-10 rounded-full px-4">
          <Plus aria-hidden="true" />
          Create a circle
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Start a circle</DialogTitle>
          <DialogDescription>A recurring group around one passion. You can invite people once it&apos;s live.</DialogDescription>
        </DialogHeader>
        <form id="create-circle" onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <Field id="circle-name" label="Circle name" error={errors.name}>
            <Input id="circle-name" name="name" placeholder="Night Sky Sketchers" maxLength={60} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "circle-name-error" : undefined} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field id="circle-interest" label="Primary interest">
              <Select value={interest} onValueChange={(value) => setInterest(value as InterestId)}>
                <SelectTrigger id="circle-interest" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {INTERESTS.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field id="circle-style" label="Activity style">
              <Select value={style} onValueChange={(value) => setStyle(value as CircleStyle)}>
                <SelectTrigger id="circle-style" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CIRCLE_STYLES.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field id="circle-cadence" label="Cadence" error={errors.cadence}>
            <Input id="circle-cadence" name="cadence" placeholder="Thursdays · 6:00 PM" maxLength={40} className="font-mono" aria-invalid={Boolean(errors.cadence)} aria-describedby={errors.cadence ? "circle-cadence-error" : undefined} />
          </Field>
          <Field id="circle-purpose" label="Vibe / description" error={errors.purpose}>
            <Textarea id="circle-purpose" name="purpose" rows={3} maxLength={260} placeholder="Low-key evenings sketching constellations from the observatory lawn. Bring a blanket." aria-invalid={Boolean(errors.purpose)} aria-describedby={errors.purpose ? "circle-purpose-error" : undefined} />
          </Field>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex flex-col">
              <Label htmlFor="circle-invite">Invite-only</Label>
              <span className="text-xs text-muted-foreground">
                {inviteOnly ? "People request to join and you approve." : "Anyone on campus can join instantly."}
              </span>
            </div>
            <Switch id="circle-invite" checked={inviteOnly} onCheckedChange={setInviteOnly} />
          </div>
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button type="submit" form="create-circle">
            Create circle
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
