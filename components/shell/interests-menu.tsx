"use client"

import { SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCampus } from "@/lib/campus-store"
import { FILTER_INTERESTS, getInterest } from "@/lib/mock-data"

export function InterestsMenu() {
  const { filterInterests, toggleFilterInterest, clearFilters } = useCampus()
  const count = filterInterests.length

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-10 rounded-full px-3 md:px-4" aria-label="Filter by interests">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          <span className="hidden md:inline">Interests</span>
          {count > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-primary font-mono text-[11px] text-primary-foreground">
              {count}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel>Filter everything by passion</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {FILTER_INTERESTS.map((id) => (
          <DropdownMenuCheckboxItem
            key={id}
            checked={filterInterests.includes(id)}
            onCheckedChange={() => toggleFilterInterest(id)}
            onSelect={(event) => event.preventDefault()}
          >
            {getInterest(id).label}
          </DropdownMenuCheckboxItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={count === 0} onSelect={clearFilters}>
          Clear all filters
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
