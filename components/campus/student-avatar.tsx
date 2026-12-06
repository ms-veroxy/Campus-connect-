import { cn } from "@/lib/utils"
import { ALL_PEOPLE, getInterest, type Student } from "@/lib/mock-data"
import { toneClasses } from "@/components/campus/interest-pill"

const sizes = {
  xs: "size-7 text-[11px]",
  sm: "size-9 text-xs",
  md: "size-12 text-sm",
  lg: "size-16 text-lg",
  xl: "size-20 text-2xl",
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

interface StudentAvatarProps {
  student: Pick<Student, "name" | "interests">
  size?: keyof typeof sizes
  className?: string
}

export function StudentAvatar({ student, size = "md", className }: StudentAvatarProps) {
  const tone = getInterest(student.interests[0] ?? "reading").tone
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-serif font-semibold tracking-tight",
        toneClasses[tone],
        sizes[size],
        className,
      )}
    >
      {initials(student.name)}
    </span>
  )
}

export function AvatarStack({
  ids,
  extra = 0,
  max = 4,
  className,
}: {
  ids: string[]
  extra?: number
  max?: number
  className?: string
}) {
  const people = ids
    .map((id) => ALL_PEOPLE.find((person) => person.id === id))
    .filter((person): person is Student => Boolean(person))
  const shown = people.slice(0, max)
  const overflow = Math.max(0, people.length - shown.length + extra)

  return (
    <div className={cn("flex items-center", className)}>
      <div className="flex">
        {shown.map((person) => (
          <StudentAvatar
            key={person.id}
            student={person}
            size="xs"
            className="-ml-2 ring-2 ring-card first:ml-0"
          />
        ))}
      </div>
      {overflow > 0 && (
        <span className="ml-2 font-mono text-xs text-muted-foreground">+{overflow}</span>
      )}
      <span className="sr-only">{`Members include ${shown.map((p) => p.name).join(", ")}`}</span>
    </div>
  )
}
