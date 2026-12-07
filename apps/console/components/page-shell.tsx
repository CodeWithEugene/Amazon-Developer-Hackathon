import Link from "next/link"

import { cn } from "@workspace/ui/lib/utils"

import { AppHeader } from "@/components/app-header"
import type { Role } from "@/lib/roles"

const PAGE_WIDTH = {
  full: "max-w-7xl",
  wide: "max-w-6xl",
  narrow: "max-w-2xl",
} as const

/** Shared page frame: header, page heading, content, and policy footer. */
export function PageShell({
  role,
  title,
  description,
  width = "wide",
  children,
}: {
  role: Role | null
  title: string
  description?: string
  width?: "full" | "wide" | "narrow"
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      {role ? <AppHeader role={role} /> : null}
      <main
        className={cn(
          "mx-auto w-full flex-1 px-4 py-8",
          PAGE_WIDTH[width]
        )}
      >
        <div className="mb-6 flex flex-col gap-1">
          <h2 className="scroll-m-20 text-3xl font-semibold tracking-tight">{title}</h2>
          {description ? <p className="text-muted-foreground">{description}</p> : null}
        </div>
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-4 text-xs text-muted-foreground">
        <span>VisitProof corroborates visits. It is not an EVV system of record.</span>
        <Link href="/privacy" className="underline underline-offset-4">
          Privacy
        </Link>
        <Link href="/terms" className="underline underline-offset-4">
          Terms
        </Link>
        <a href="https://m8ven.ai/mcp/codewitheugene/amazon-developer-hackathon?s=docs" rel="noopener" className="ml-auto">
          {/* eslint-disable-next-line @next/next/no-img-element -- remote SVG badge; next/image would need SVG opt-in */}
          <img
            src="https://m8ven.ai/badge/mcp/codewitheugene/amazon-developer-hackathon?variant=verified"
            alt="M8ven Verified"
            height={20}
          />
        </a>
      </div>
    </footer>
  )
}
