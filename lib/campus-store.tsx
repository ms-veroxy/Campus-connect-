"use client"

import * as React from "react"
import {
  CIRCLES,
  CURRENT_USER,
  INITIAL_CONNECTIONS,
  INITIAL_JOINED_CIRCLES,
  INITIAL_RSVPS,
  MEETUPS,
  STUDENTS,
  type Circle,
  type InterestId,
  type Meetup,
  type Student,
} from "@/lib/mock-data"

export interface IcebreakerNote {
  id: string
  studentId: string
  text: string
  sentAt: string
}

interface CampusState {
  me: Student
  myInterests: InterestId[]
  toggleMyInterest: (id: InterestId) => void
  updateBio: (bio: string) => void

  filterInterests: InterestId[]
  toggleFilterInterest: (id: InterestId) => void
  setFilterInterests: (ids: InterestId[]) => void
  clearFilters: () => void
  isFiltering: boolean

  students: Student[]
  circles: Circle[]
  meetups: Meetup[]

  connections: Set<string>
  toggleConnection: (studentId: string) => boolean
  joinedCircles: Set<string>
  toggleCircle: (circleId: string) => boolean
  rsvps: Set<string>
  toggleRsvp: (meetupId: string) => boolean
  addCircle: (circle: Omit<Circle, "id" | "members" | "memberIds" | "hostId">) => Circle
  addMeetup: (meetup: Omit<Meetup, "id" | "attendees" | "hostId">) => Meetup

  activeStudentId: string | null
  openStudent: (studentId: string | null) => void
  notes: IcebreakerNote[]
  sendNote: (studentId: string, text: string) => void

  hostOpen: boolean
  setHostOpen: (open: boolean) => void
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
}

const CampusContext = React.createContext<CampusState | null>(null)

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

function toggleInSet(set: Set<string>, value: string) {
  const next = new Set(set)
  if (next.has(value)) next.delete(value)
  else next.add(value)
  return next
}

export function CampusProvider({ children }: { children: React.ReactNode }) {
  const [me, setMe] = React.useState<Student>(CURRENT_USER)
  const [myInterests, setMyInterests] = React.useState<InterestId[]>(CURRENT_USER.interests)
  const [filterInterests, setFilterInterestsState] = React.useState<InterestId[]>([])
  const [isFiltering, setIsFiltering] = React.useState(false)
  const [circles, setCircles] = React.useState<Circle[]>(CIRCLES)
  const [meetups, setMeetups] = React.useState<Meetup[]>(MEETUPS)
  const [connections, setConnections] = React.useState(() => new Set(INITIAL_CONNECTIONS))
  const [joinedCircles, setJoinedCircles] = React.useState(() => new Set(INITIAL_JOINED_CIRCLES))
  const [rsvps, setRsvps] = React.useState(() => new Set(INITIAL_RSVPS))
  const [activeStudentId, setActiveStudentId] = React.useState<string | null>(null)
  const [notes, setNotes] = React.useState<IcebreakerNote[]>([])
  const [hostOpen, setHostOpen] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const filterTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const pulseFiltering = React.useCallback(() => {
    setIsFiltering(true)
    if (filterTimer.current) clearTimeout(filterTimer.current)
    filterTimer.current = setTimeout(() => setIsFiltering(false), 320)
  }, [])

  React.useEffect(() => {
    return () => {
      if (filterTimer.current) clearTimeout(filterTimer.current)
    }
  }, [])

  const setFilterInterests = React.useCallback(
    (ids: InterestId[]) => {
      setFilterInterestsState(ids)
      pulseFiltering()
    },
    [pulseFiltering],
  )

  const toggleFilterInterest = React.useCallback(
    (id: InterestId) => {
      setFilterInterestsState((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      )
      pulseFiltering()
    },
    [pulseFiltering],
  )

  const clearFilters = React.useCallback(() => setFilterInterests([]), [setFilterInterests])

  const toggleMyInterest = React.useCallback((id: InterestId) => {
    setMyInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }, [])

  const updateBio = React.useCallback((bio: string) => {
    setMe((prev) => ({ ...prev, bio }))
  }, [])

  const toggleConnection = React.useCallback(
    (studentId: string) => {
      const willConnect = !connections.has(studentId)
      setConnections((prev) => toggleInSet(prev, studentId))
      return willConnect
    },
    [connections],
  )

  const toggleCircle = React.useCallback(
    (circleId: string) => {
      const willJoin = !joinedCircles.has(circleId)
      setJoinedCircles((prev) => toggleInSet(prev, circleId))
      return willJoin
    },
    [joinedCircles],
  )

  const toggleRsvp = React.useCallback(
    (meetupId: string) => {
      const willGo = !rsvps.has(meetupId)
      setRsvps((prev) => toggleInSet(prev, meetupId))
      return willGo
    },
    [rsvps],
  )

  const addCircle: CampusState["addCircle"] = React.useCallback((input) => {
    const circle: Circle = {
      ...input,
      id: `${slugify(input.name)}-${Date.now().toString(36)}`,
      members: 0,
      memberIds: [],
      hostId: CURRENT_USER.id,
    }
    setCircles((prev) => [circle, ...prev])
    setJoinedCircles((prev) => new Set(prev).add(circle.id))
    return circle
  }, [])

  const addMeetup: CampusState["addMeetup"] = React.useCallback((input) => {
    const meetup: Meetup = {
      ...input,
      id: `${slugify(input.title)}-${Date.now().toString(36)}`,
      attendees: 0,
      hostId: CURRENT_USER.id,
    }
    setMeetups((prev) => [meetup, ...prev])
    setRsvps((prev) => new Set(prev).add(meetup.id))
    return meetup
  }, [])

  const sendNote = React.useCallback((studentId: string, text: string) => {
    const sentAt = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
    setNotes((prev) => [
      ...prev,
      { id: `${studentId}-${prev.length + 1}`, studentId, text, sentAt },
    ])
  }, [])

  const value = React.useMemo<CampusState>(
    () => ({
      me,
      myInterests,
      toggleMyInterest,
      updateBio,
      filterInterests,
      toggleFilterInterest,
      setFilterInterests,
      clearFilters,
      isFiltering,
      students: STUDENTS,
      circles,
      meetups,
      connections,
      toggleConnection,
      joinedCircles,
      toggleCircle,
      rsvps,
      toggleRsvp,
      addCircle,
      addMeetup,
      activeStudentId,
      openStudent: setActiveStudentId,
      notes,
      sendNote,
      hostOpen,
      setHostOpen,
      searchOpen,
      setSearchOpen,
    }),
    [
      me,
      myInterests,
      toggleMyInterest,
      updateBio,
      filterInterests,
      toggleFilterInterest,
      setFilterInterests,
      clearFilters,
      isFiltering,
      circles,
      meetups,
      connections,
      toggleConnection,
      joinedCircles,
      toggleCircle,
      rsvps,
      toggleRsvp,
      addCircle,
      addMeetup,
      activeStudentId,
      notes,
      sendNote,
      hostOpen,
      searchOpen,
    ],
  )

  return <CampusContext.Provider value={value}>{children}</CampusContext.Provider>
}

export function useCampus() {
  const context = React.useContext(CampusContext)
  if (!context) throw new Error("useCampus must be used within CampusProvider")
  return context
}

export function getSharedInterests(a: InterestId[], b: InterestId[]) {
  return a.filter((interest) => b.includes(interest))
}

export function getMatchScore(mine: InterestId[], theirs: InterestId[]) {
  if (mine.length === 0 || theirs.length === 0) return 0
  const shared = getSharedInterests(mine, theirs).length
  return Math.round((shared / Math.max(mine.length, theirs.length)) * 100)
}

export function circleMemberCount(circle: Circle, joined: boolean) {
  return circle.members + (joined ? 1 : 0)
}

export function meetupAttendeeCount(meetup: Meetup, going: boolean) {
  return meetup.attendees + (going ? 1 : 0)
}
