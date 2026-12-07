import type { Metadata } from "next"
import { MeetupsView } from "@/components/meetups/meetups-view"

export const metadata: Metadata = {
  title: "Campus Meetups",
  description: "RSVP to student-hosted meetups happening on and around campus this week.",
}

export default function Page() {
  return <MeetupsView />
}
