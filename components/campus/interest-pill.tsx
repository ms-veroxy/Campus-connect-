import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { getInterest, type InterestId, type Tone } from "@/lib/mock-data"

export const toneClasses: Record<Tone, string> = {
  tech: "bg-tone-tech text-tone-tech-foreground",
  sage: "bg-tone-sage text-tone-sage-foreground",
  ocean: "bg-tone-ocean text-tone-ocean-foreground",
  sand: "bg-tone-sand text-tone-sand-foreground",
  clay: "bg-tone-clay text-tone-clay-foreground",
}

interface InterestPillProps {
  id: InterestId
  highlighted?: boolean
  dimmed?: boolean
  size?: "sm" | "md"
  className?: string
}

export function InterestPill({ id, highlighted, dimmed, size = "sm", className }: InterestPillProps) {
  const interest = getInterest(id)
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-medium whitespace-nowrap transition-opacity",
        size === "sm" ? "h-6 px-2.5 text-xs" : "h-7 px-3 text-sm",
        toneClasses[interest.tone],
        highlighted && "ring-1 ring-current ring-inset",
        dimmed && "opacity-55",
        className,
      )}
    >
      {highlighted && <Check className="size-3" aria-hidden="true" />}
      {interest.label}
    </span>
  )
}
