import Link from "next/link"
import type { ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

/**
 * Marks each "/" as a break opportunity, so `owner/repo` wraps after the owner
 * instead of wherever the character happens to fall. Returns the string
 * untouched when there is no slash in it.
 */
function breakOnSlash(text: string) {
  if (!text.includes("/")) return text

  return text.split("/").map((part, index, parts) => (
    <span key={index}>
      {part}
      {index < parts.length - 1 && (
        <>
          /
          <wbr />
        </>
      )}
    </span>
  ))
}

const rowClass =
  "group grid grid-cols-[48px_1fr] gap-x-6 border-b border-border py-10 transition-colors duration-[250ms] hover:border-border-strong sm:grid-cols-[64px_1fr]"

interface IndexRowProps {
  /** Two-digit counter shown in the gutter. */
  num: string
  title: string
  description?: string
  meta?: ReactNode
  href: string
  external?: boolean
  /**
   * A second line under the description that may contain its own links, such
   * as a fork's upstream repo. It sits above the row's own overlay link, so
   * anything interactive here wins the click.
   */
  aside?: ReactNode
}

/**
 * The big numbered list row used for the Projects index.
 *
 * The row's link is an overlay stretched across the whole row rather than a
 * wrapper around it, so that `aside` can hold a link of its own, since nesting one
 * anchor inside another is invalid and the inner one would never fire.
 */
export function IndexRow({
  num,
  title,
  description,
  meta,
  href,
  external = false,
  aside,
}: IndexRowProps) {
  const overlayClass = "absolute inset-0"

  return (
    <div className={cn(rowClass, "relative")}>
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={overlayClass}
          aria-label={title}
        />
      ) : (
        <Link href={href} className={overlayClass} aria-label={title} />
      )}

      <span className="meta pointer-events-none pt-2.5 text-muted-foreground">
        {num}
      </span>
      <div className="flex flex-wrap items-baseline justify-between gap-x-7 gap-y-3">
        <div className="pointer-events-none min-w-0 flex-[1_1_420px]">
          {/* Titles are full `owner/repo` names, which carry no space to break
              at: without help, `brionmario/brionmario.com` runs 70px past the
              right edge of a 375px viewport. `anywhere` is the safety net; the
              <wbr> offers the slash first so it breaks owner-from-repo rather
              than mid-word. */}
          <h3 className="card-title m-0 text-[clamp(1.375rem,3vw,2rem)] [overflow-wrap:anywhere] transition-colors duration-200 group-hover:text-primary">
            {breakOnSlash(title)}
          </h3>
          {description && (
            <p className="mt-3 max-w-[640px] text-[17px] leading-[1.65] text-pretty text-muted-foreground">
              {description}
            </p>
          )}
          {aside && (
            <div className="pointer-events-auto relative mt-2.5">{aside}</div>
          )}
        </div>
        {meta && (
          <div className="meta pointer-events-none flex shrink-0 flex-col items-end gap-2 text-muted-foreground">
            {meta}
          </div>
        )}
      </div>
    </div>
  )
}

interface CompactRowProps {
  /** Left gutter label: a date, month/year or publisher. */
  lead: string
  title: string
  /** One line under the title. */
  description?: string
  /** Right-hand accent marker, usually a topic or an arrow. */
  trail?: ReactNode
  href: string
  external?: boolean
  /** Widen the gutter for longer leads like "Chennai React Meetup". */
  leadWidth?: "sm" | "md" | "lg"
  className?: string
}

const leadWidths = {
  sm: "sm:grid-cols-[150px_minmax(0,1fr)_auto]",
  md: "sm:grid-cols-[170px_minmax(0,1fr)_auto]",
  lg: "sm:grid-cols-[200px_minmax(0,1fr)_auto]",
}

/**
 * The index row used for post lists, articles and related links.
 *
 * A hairline rule and generous padding rather than a filled card: at the
 * rhythm the rest of the site now runs at, a list of cards reads as clutter
 * where a ruled list reads as an index.
 */
export function CompactRow({
  lead,
  title,
  description,
  trail,
  href,
  external = false,
  leadWidth = "sm",
  className,
}: CompactRowProps) {
  const rowClasses = cn(
    "group grid grid-cols-1 items-baseline gap-x-10 gap-y-2.5 border-b border-border py-9 transition-colors duration-200 hover:border-border-strong",
    leadWidths[leadWidth],
    className
  )

  const body = (
    <>
      <span className="meta text-muted-foreground">{lead}</span>
      <span className="min-w-0">
        <h3 className="card-title m-0 text-pretty transition-colors duration-200 group-hover:text-primary">
          {title}
        </h3>
        {description && (
          <p className="mt-2.5 max-w-[640px] text-[17px] leading-[1.65] text-pretty text-muted-foreground">
            {description}
          </p>
        )}
      </span>
      {/* The trail leans in the direction the row goes, since a small nudge reads
          as "this is a link" without needing a background to light up. */}
      {trail && (
        <span className="meta text-muted-foreground transition-transform duration-200 group-hover:translate-x-1">
          {trail}
        </span>
      )}
    </>
  )

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={rowClasses}
      >
        {body}
      </a>
    )
  }

  return (
    <Link href={href} className={rowClasses}>
      {body}
    </Link>
  )
}
