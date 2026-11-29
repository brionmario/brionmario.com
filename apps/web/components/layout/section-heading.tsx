import { cn } from "@workspace/ui/lib/utils"

interface SectionHeadingProps {
  /** Two-digit section counter, e.g. "01". */
  index?: string
  title: string
  className?: string
}

/** The numbered section heading used across the site. */
export function SectionHeading({
  index,
  title,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex items-baseline gap-4", className)}>
      {index && <span className="eyebrow text-primary">{index}</span>}
      <h2 className="headline m-0 text-[clamp(1.6rem,4vw,2.6rem)] tracking-[-0.035em]">
        {title}
      </h2>
    </div>
  )
}

interface PageHeaderProps {
  eyebrow?: string
  title: string
  lede?: string
  /** Short count or date line — sits with the eyebrow, under the rule. */
  aside?: string
  className?: string
}

/**
 * The opening block for Writing / Projects / Community / Research.
 *
 * Every inner page used to begin the same way: the 1240px column, 24px of
 * padding, a big headline with a paragraph tucked under it and a note floated
 * to the right. Five pages running the identical block is the thing that makes
 * a site feel generated, however good the block is.
 *
 * So the title now runs far larger, a full-bleed rule cuts under it, and the
 * supporting text sits below that on an uneven two-column rail — label and
 * count on the narrow side, the lede pushed out into the wide one, rather than
 * a paragraph centred under a title. Callers render it directly; it brings its
 * own layout and needs no wrapping section.
 */
export function PageHeader({
  eyebrow,
  title,
  lede,
  aside,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("relative pt-12 pb-10 sm:pt-16", className)}>
      <div className="mx-auto max-w-[1240px] px-6 sm:px-7">
        <h1 className="headline m-0 text-[clamp(3rem,12vw,9.5rem)] leading-[0.82] tracking-[-0.05em]">
          {title}
        </h1>
      </div>

      {/*
        The rule is the only part that leaves the column, running the full
        width of the viewport. A hairline that stops at the same margin as
        everything else is just another box edge; one that runs out of the page
        reads as a printed rule and ties the header to the top of the page.
      */}
      <div aria-hidden className="mt-8 border-t border-border" />

      <div className="mx-auto mt-7 grid max-w-[1240px] gap-x-12 gap-y-5 px-6 sm:px-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)]">
        <div className="min-w-0">
          {eyebrow && <p className="eyebrow m-0 text-primary">{eyebrow}</p>}
          {aside && (
            <p className="eyebrow m-0 mt-2 text-pretty text-faint">{aside}</p>
          )}
        </div>
        {lede && (
          <p className="m-0 max-w-[62ch] text-[17px] leading-[1.6] text-pretty text-muted-foreground">
            {lede}
          </p>
        )}
      </div>
    </header>
  )
}
