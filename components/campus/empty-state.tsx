import type { LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="font-serif text-xl font-semibold text-balance">{title}</h3>
      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">{description}</p>
      {actionLabel && onAction && (
        <Button variant="outline" onClick={onAction} className="mt-2">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string
  title: React.ReactNode
  description: string
  action?: React.ReactNode
}) {
  return (
    <header className="flex flex-col gap-4 border-b pb-6 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">{eyebrow}</p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-balance md:text-5xl">{title}</h1>
        <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">{description}</p>
      </div>
      {action}
    </header>
  )
}
