import type { Metadata } from "next"
import { CirclesView } from "@/components/circles/circles-view"

export const metadata: Metadata = {
  title: "Interest Circles",
  description: "Browse and join recurring student circles around shared passions.",
}

export default function Page() {
  return <CirclesView />
}
