import type { Metadata } from "next"
import { ProfileView } from "@/components/profile/profile-view"

export const metadata: Metadata = {
  title: "My Passion Profile",
  description: "Edit your passions and see your circles, RSVPs, and connections.",
}

export default function Page() {
  return <ProfileView />
}
