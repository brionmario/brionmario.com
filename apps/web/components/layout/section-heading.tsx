import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

interface PairHeadingProps {
  title: string
  /** The second line, set quieter than the first. */
  sub: string
  action?: ReactNode
}

/** A section heading in two lines: what this is, then a word about it. */
export function PairHeading({ title, sub, action }: PairHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
      <h2 className="section-title m-0 max-w-[760px] flex-[1_1_420px]">
        {title}
        <br />
        <span className="text-muted-foreground">{sub}</span>
      </h2>
      {action}
    </div>
  )
}

/** The brush title and lede that open every index page. */
export function PageHeader({ title, lede }: { title: string; lede: string }) {
  return (
    <section className="shell pt-[var(--space-top)]">
      <h1 className="brush page-title m-0">{title}</h1>
      <p className="lede mt-7 mb-0 max-w-[660px]">{lede}</p>
    </section>
  )
}

interface SplitSectionProps {
  title: string
  blurb?: string
  children: ReactNode
}

/** A ruled block: its name on the left, its contents on the right. */
export function SplitSection({ title, blurb, children }: SplitSectionProps) {
  return (
    <section className="shell">
      <div className="flex flex-wrap gap-x-[clamp(40px,6vw,96px)] gap-y-7 border-t border-border py-[var(--space-block)]">
        <div className="flex-[1_1_260px]">
          <h2 className="item-title m-0">{title}</h2>
          {blurb && <p className="mt-2 mb-0 text-muted-foreground">{blurb}</p>}
        </div>
        <div className="min-w-0 flex-[2.4_1_min(100%,460px)]">{children}</div>
      </div>
    </section>
  )
}

/** The way back up to an index, above the title of a detail page. */
export function BackLink({
  href,
  children,
  className,
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-3 font-medium text-muted-foreground hover:text-primary",
        className
      )}
    >
      <ArrowLeft className="size-5 shrink-0" aria-hidden />
      {children}
    </Link>
  )
}
