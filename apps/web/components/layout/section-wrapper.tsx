import type { ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

interface SectionWrapperProps {
  children: ReactNode
  className?: string
  /** Inverts the canvas: paper on dark, ink on light. */
  invert?: boolean
  /** Constrains the inner column. Prose keeps a readable measure. */
  width?: "default" | "prose"
}

/**
 * The standard column. Held off the window by the proportional gutter rather
 * than a fixed cap, so the page breathes with the viewport; the max-width only
 * bites on very wide displays.
 */
export function SectionWrapper({
  children,
  className,
  invert = false,
  width = "default",
}: SectionWrapperProps) {
  const inner = (
    <div
      className={cn(
        "mx-auto w-full px-[var(--gutter)]",
        width === "prose" ? "max-w-[900px]" : "max-w-[1800px]"
      )}
    >
      {children}
    </div>
  )

  if (invert) {
    return (
      <section
        className={cn("surface-invert py-[var(--space-section)]", className)}
      >
        {inner}
      </section>
    )
  }

  return (
    <section className={cn("py-[var(--space-block)]", className)}>
      {inner}
    </section>
  )
}
