"use client"

import { FilterChip } from "@/components/campus/filter-chip"
import { useCampus } from "@/lib/campus-store"
import { FILTER_INTERESTS, getInterest } from "@/lib/mock-data"

export function InterestStrip() {
  const { filterInterests, toggleFilterInterest, clearFilters, students } = useCampus()

  return (
    <div role="group" aria-label="Filter by passion" className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
      <div className="flex w-max gap-2 pb-1 md:w-auto md:flex-wrap">
        <FilterChip active={filterInterests.length === 0} onClick={clearFilters}>
          All Passions
        </FilterChip>
        {FILTER_INTERESTS.map((id) => (
          <FilterChip
            key={id}
            active={filterInterests.includes(id)}
            count={students.filter((student) => student.interests.includes(id)).length}
            onClick={() => toggleFilterInterest(id)}
          >
            {getInterest(id).label}
          </FilterChip>
        ))}
      </div>
    </div>
  )
}
