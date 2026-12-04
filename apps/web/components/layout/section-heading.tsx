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
    <div className={cn("flex items-baseline gap-5", className)}>
      {index && <span className="meta text-primary">{index}</span>}
      <h2 className="section-title m-0">{title}</h2>
    </div>
  )
}

interface PageHeaderProps {
  eyebrow?: string
  title: string
  lede?: string
  aside?: string
  className?: string
}

/** The oversized page title block that opens Projects / Writing / Research. */
export function PageHeader({
  eyebrow,
  title,
  lede,
  aside,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-6",
        className
      )}
    >
      <div className="min-w-0">
        {eyebrow && <p className="meta mb-5 text-primary">{eyebrow}</p>}
        {/* The page title is the brush, same voice as the hero — one display
            moment at the top, one at the close, and nothing in between. */}
        <h1 className="brush m-0 text-[clamp(3.5rem,9vw,8.25rem)]">{title}</h1>
        {lede && (
          <p className="lede mt-8 max-w-[560px] text-pretty text-muted-foreground">
            {lede}
          </p>
        )}
      </div>
      {aside && (
        <p className="meta max-w-[340px] text-muted-foreground">{aside}</p>
      )}
    </div>
  )
}
