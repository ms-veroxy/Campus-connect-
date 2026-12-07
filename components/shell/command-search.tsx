"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CalendarDays, Hash, UsersRound } from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { StudentAvatar } from "@/components/campus/student-avatar"
import { useCampus } from "@/lib/campus-store"
import { FILTER_INTERESTS, getInterest } from "@/lib/mock-data"

export function CommandSearch() {
  const router = useRouter()
  const { searchOpen, setSearchOpen, students, circles, meetups, openStudent, setFilterInterests } =
    useCampus()

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setSearchOpen(!searchOpen)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [searchOpen, setSearchOpen])

  function run(action: () => void) {
    setSearchOpen(false)
    action()
  }

  return (
    <CommandDialog
      open={searchOpen}
      onOpenChange={setSearchOpen}
      title="Search Campus Connect"
      description="Find students, circles, meetups, and passions"
    >
      <CommandInput placeholder="Search people, circles, meetups…" />
      <CommandList>
        <CommandEmpty>No matches on campus. Try a different word.</CommandEmpty>
        <CommandGroup heading="People">
          {students.map((student) => (
            <CommandItem
              key={student.id}
              value={`${student.name} ${student.major} ${student.handle}`}
              onSelect={() => run(() => openStudent(student.id))}
            >
              <StudentAvatar student={student} size="xs" />
              <span>{student.name}</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground">{student.major}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Circles">
          {circles.map((circle) => (
            <CommandItem
              key={circle.id}
              value={`${circle.name} ${getInterest(circle.interest).label}`}
              onSelect={() => run(() => router.push("/circles"))}
            >
              <UsersRound aria-hidden="true" />
              <span>{circle.name}</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground">{circle.cadence}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Meetups">
          {meetups.map((meetup) => (
            <CommandItem
              key={meetup.id}
              value={`${meetup.title} ${meetup.location}`}
              onSelect={() => run(() => router.push("/meetups"))}
            >
              <CalendarDays aria-hidden="true" />
              <span>{meetup.title}</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground">
                {meetup.day} {meetup.time}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Filter by passion">
          {FILTER_INTERESTS.map((id) => (
            <CommandItem
              key={id}
              value={`passion ${getInterest(id).label}`}
              onSelect={() =>
                run(() => {
                  setFilterInterests([id])
                  router.push("/")
                })
              }
            >
              <Hash aria-hidden="true" />
              <span>{getInterest(id).label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
