"use client"

import { TopBar } from "@/components/shell/top-bar"
import { LeftRail } from "@/components/shell/left-rail"
import { RightRail } from "@/components/shell/right-rail"
import { MobileTabBar } from "@/components/shell/mobile-tab-bar"
import { CommandSearch } from "@/components/shell/command-search"
import { HostSessionDialog } from "@/components/shell/host-session-dialog"
import { StudentProfileSheet } from "@/components/campus/student-profile-sheet"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <TopBar />
      <div className="mx-auto flex w-full max-w-[1440px]">
        <LeftRail />
        <main id="main" className="min-w-0 flex-1 px-4 pt-6 pb-28 md:px-8 md:pt-8 md:pb-10">
          <div className="mx-auto flex max-w-6xl flex-col gap-10">
            {children}
            <footer className="flex flex-wrap items-center justify-between gap-2 border-t pt-5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2 font-mono">
                <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
                Frontend Prototype · Sample Campus Data
              </span>
              <span>Actions are simulated locally and reset on refresh.</span>
            </footer>
          </div>
        </main>
        <RightRail />
      </div>
      <MobileTabBar />
      <CommandSearch />
      <HostSessionDialog />
      <StudentProfileSheet />
    </div>
  )
}
