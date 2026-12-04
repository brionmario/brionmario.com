import Link from "next/link"
import type { ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

interface LiftCardProps {
  children: ReactNode
  href?: string
  external?: boolean
  className?: string
  /**
   * No longer used: the card does not lift. Kept so the existing call sites
   * need not all change at once.
   * @deprecated
   */
  lift?: "sm" | "lg"
}

/**
 * A panel raised one step off the canvas by its own surface colour.
 *
 * On hover the border takes over: nothing moves and nothing is cast. The site
 * runs one hover language throughout — a rule strengthens, the title takes the
 * accent — so a card behaves like a row that happens to have a picture in it.
 */
export function LiftCard({
  children,
  href,
  external = false,
  className,
}: LiftCardProps) {
  const classes = cn(
    "group block border border-border bg-card transition-colors duration-[220ms]",
    href && "hover:border-border-strong",
    className
  )

  if (!href) {
    return <div className={classes}>{children}</div>
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}
