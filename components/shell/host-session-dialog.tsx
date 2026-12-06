"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { useCampus } from "@/lib/campus-store"
import { INTERESTS, type InterestId, type MeetupCategory } from "@/lib/mock-data"

const DAYS = [
  { day: "Mon", date: "Dec 7" },
  { day: "Tue", date: "Dec 8" },
  { day: "Wed", date: "Dec 9" },
  { day: "Thu", date: "Dec 10" },
  { day: "Fri", date: "Dec 11" },
  { day: "Sat", date: "Dec 12" },
  { day: "Sun", date: "Dec 13" },
]

const OUTDOOR: InterestId[] = ["hiking", "surfing", "trailrunning", "bouldering"]
const TECH: InterestId[] = ["cs", "design", "robotics"]

function categoryFor(interest: InterestId): MeetupCategory {
  if (OUTDOOR.includes(interest)) return "outdoor"
  if (TECH.includes(interest)) return "tech"
  return "arts"
}

function formatTime(value: string) {
  const [h, m] = value.split(":").map(Number)
  const suffix = h >= 12 ? "PM" : "AM"
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`
}

export function HostSessionDialog() {
  const router = useRouter()
  const { hostOpen, setHostOpen, addMeetup, myInterests } = useCampus()
  const [interest, setInterest] = React.useState<InterestId>(myInterests[0] ?? "cs")
  const [dayIndex, setDayIndex] = React.useState("2")
  const [free, setFree] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const title = String(form.get("title") ?? "").trim()
    const location = String(form.get("location") ?? "").trim()
    const time = String(form.get("time") ?? "")
    const capacity = Number(form.get("capacity"))
    const description = String(form.get("description") ?? "").trim()

    if (title.length < 4) return setError("Give your session a title of at least 4 characters.")
    if (!location) return setError("Add a campus spot so people know where to go.")
    if (!Number.isInteger(capacity) || capacity < 2 || capacity > 200)
      return setError("Spots should be a whole number between 2 and 200.")

    const { day, date } = DAYS[Number(dayIndex)]
    addMeetup({
      title,
      interest,
      category: categoryFor(interest),
      free,
      thisWeek: date !== "Dec 13",
      day,
      date,
      time: formatTime(time || "18:00"),
      location,
      capacity,
      description: description || "Hosted by a fellow student. Come as you are.",
    })
    setError(null)
    setHostOpen(false)
    toast.success("Session posted", { description: `${title} · ${day} ${date}. You're marked as going.` })
    router.push("/meetups")
  }

  return (
    <Dialog open={hostOpen} onOpenChange={(open) => { setHostOpen(open); if (!open) setError(null) }}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Host a session</DialogTitle>
          <DialogDescription>
            Post a casual meetup. It shows up in Meetups and the Happening Soon strip right away.
          </DialogDescription>
        </DialogHeader>
        <form id="host-session" onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-2">
            <Label htmlFor="host-title">Title</Label>
            <Input id="host-title" name="title" placeholder="Golden hour photo walk" maxLength={80} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="host-interest">Passion</Label>
              <Select value={interest} onValueChange={(value) => setInterest(value as InterestId)}>
                <SelectTrigger id="host-interest" className="w-full">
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
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="host-day">Day</Label>
              <Select value={dayIndex} onValueChange={setDayIndex}>
                <SelectTrigger id="host-day" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DAYS.map((item, index) => (
                    <SelectItem key={item.date} value={String(index)}>
                      {item.day}, {item.date}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="host-time">Start time</Label>
              <Input id="host-time" name="time" type="time" defaultValue="18:00" className="font-mono" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="host-capacity">Spots</Label>
              <Input id="host-capacity" name="capacity" type="number" min={2} max={200} defaultValue={12} className="font-mono" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="host-location">Where</Label>
            <Input id="host-location" name="location" placeholder="Main Library steps" maxLength={80} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="host-description">What to expect</Label>
            <Textarea id="host-description" name="description" rows={3} maxLength={240} placeholder="Bring a camera, any camera. We'll loop the quad and end at the cafe." />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex flex-col">
              <Label htmlFor="host-free">Free / open to all</Label>
              <span className="text-xs text-muted-foreground">Turn off if there's a materials or rental fee.</span>
            </div>
            <Switch id="host-free" checked={free} onCheckedChange={setFree} />
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={() => setHostOpen(false)}>
            Cancel
          </Button>
          <Button type="submit" form="host-session">
            Post session
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
