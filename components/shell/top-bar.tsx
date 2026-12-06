"use client"

import Link from "next/link"
import { Plus, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Wordmark } from "@/components/campus/brand-mark"
import { StudentAvatar } from "@/components/campus/student-avatar"
import { InterestsMenu } from "@/components/shell/interests-menu"
import { ThemeToggle } from "@/components/shell/theme-toggle"
import { useCampus } from "@/lib/campus-store"
import { getInterest } from "@/lib/mock-data"

const SHORT_LABELS: Record<string, string> = {
  "Computer Science": "CS",
  "Board Games": "Games",
  "Trail Running": "Trails",
}

export function TopBar() {
  const { me, myInterests, setSearchOpen, setHostOpen } = useCampus()
  const tagline = myInterests
    .slice(0, 2)
    .map((id) => {
      const label = getInterest(id).label
      return SHORT_LABELS[label] ?? label
    })
    .join(" & ")

  return (
    <header className="sticky top-0 z-40 h-16 border-b bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center gap-3 px-4 md:px-6">
        <Wordmark className="shrink-0" />

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="ml-4 hidden h-10 w-full max-w-sm items-center gap-2 rounded-full border bg-card px-4 text-sm text-muted-foreground transition-colors outline-none hover:border-foreground/30 focus-visible:ring-3 focus-visible:ring-ring/50 lg:flex"
        >
          <Search className="size-4" aria-hidden="true" />
          <span>Search people, circles, meetups</span>
          <kbd className="ml-auto rounded border bg-muted px-1.5 font-mono text-[11px] text-muted-foreground">
            ⌘K
          </kbd>
        </button>

        <div className="ml-auto flex items-center gap-1 md:gap-2">
          <Button
            variant="ghost"
            size="icon-lg"
            className="size-10 lg:hidden"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
          >
            <Search className="size-5" aria-hidden="true" />
          </Button>
          <InterestsMenu />
          <ThemeToggle />
          <Link
            href="/profile"
            className="hidden h-10 items-center gap-2 rounded-full border bg-card py-1 pr-4 pl-1 text-sm outline-none transition-colors hover:border-foreground/30 focus-visible:ring-3 focus-visible:ring-ring/50 xl:flex"
          >
            <StudentAvatar student={{ name: me.name, interests: myInterests }} size="xs" className="size-8" />
            <span className="font-medium">{me.name}</span>
            <span className="text-muted-foreground">
              {tagline ? `· ${tagline} · ` : "· "}
              {me.classYear}
            </span>
          </Link>
          <Button onClick={() => setHostOpen(true)} className="h-10 rounded-full px-4" aria-label="Host a Session">
            <Plus className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Host a Session</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
