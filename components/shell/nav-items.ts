import { CalendarDays, Compass, User, UsersRound, type LucideIcon } from "lucide-react"

export interface NavItem {
  href: "/" | "/circles" | "/meetups" | "/profile"
  label: string
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Discover", icon: Compass },
  { href: "/circles", label: "Circles", icon: UsersRound },
  { href: "/meetups", label: "Meetups", icon: CalendarDays },
  { href: "/profile", label: "Profile", icon: User },
]

export function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}
