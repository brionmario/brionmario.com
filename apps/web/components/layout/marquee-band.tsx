import { Fragment } from "react"

import { cn } from "@workspace/ui/lib/utils"

interface MarqueeBandProps {
  items: string[]
  /** Seconds for one full lap. Longer list, longer duration. */
  duration?: number
  className?: string
}

/**
 * A running band of words, set in the brush face and inverted against the
 * canvas.
 *
 * It does two jobs. It breaks the page out of its 1240px column — the band is
 * the only thing on the home page that touches both edges of the viewport —
 * and it puts something in motion between two static full-height sections, so
 * the scroll has a beat in the middle rather than three equal stops.
 *
 * The list is rendered twice and the track travels exactly -50%, which puts
 * the second copy where the first began: the loop has no seam and needs no
 * measurement. `aria-hidden` on the duplicate keeps it out of the accessible
 * name. Under prefers-reduced-motion the animation is simply never applied and
 * the band renders as a static row.
 */
export function MarqueeBand({
  items,
  duration = 38,
  className,
}: MarqueeBandProps) {
  const lap = [...items, ...items]

  return (
    <div
      className={cn(
        "marquee surface-invert relative isolate flex overflow-clip py-5 select-none sm:py-7",
        className
      )}
      aria-label={items.join(", ")}
    >
      <div
        className="marquee-track flex shrink-0 items-center gap-10 pr-10 whitespace-nowrap sm:gap-14 sm:pr-14"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {lap.map((item, index) => (
          <Fragment key={`${item}-${index}`}>
            <span
              aria-hidden={index >= items.length}
              className="brush text-[clamp(2.1rem,5.4vw,4rem)] leading-none"
            >
              {item}
            </span>
            {/* Accent lozenge between entries — the beat that keeps two long
                words from running together while the band is moving. */}
            <span
              aria-hidden
              className="size-2.5 shrink-0 rotate-45 bg-primary sm:size-3"
            />
          </Fragment>
        ))}
      </div>
    </div>
  )
}
