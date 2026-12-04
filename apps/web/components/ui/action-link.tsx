import Link from "next/link"
import type { ComponentProps, ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

type Variant = "solid" | "outline" | "accent"

const base =
  "inline-flex min-w-[172px] items-center justify-center px-7 py-4 text-[16px] font-semibold tracking-[-0.01em] transition-[opacity,background-color,border-color,color] duration-200"

/*
 * Buttons keep the resting accent shadow — it is part of the printed look —
 * but nothing lifts on hover. One hover language across the site: surfaces
 * hold still and only colour changes.
 */
const variants: Record<Variant, string> = {
  solid:
    "bg-foreground text-background shadow-[6px_6px_0_var(--bm-accent)] hover:opacity-85 hover:text-background",
  outline:
    "border border-border-strong text-foreground hover:border-foreground hover:text-foreground",
  // Accent outline that fills on hover — the design's primary CTA on inner pages.
  accent:
    "border border-primary text-primary hover:bg-primary hover:text-primary-foreground",
}

interface ActionLinkProps extends Omit<
  ComponentProps<typeof Link>,
  "className"
> {
  variant?: Variant
  className?: string
  children: ReactNode
}

/** Internal navigation button. */
export function ActionLink({
  variant = "outline",
  className,
  children,
  ...props
}: ActionLinkProps) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      {children}
    </Link>
  )
}

interface ActionAnchorProps extends ComponentProps<"a"> {
  variant?: Variant
}

/** External / mailto variant of the same button. */
export function ActionAnchor({
  variant = "outline",
  className,
  children,
  ...props
}: ActionAnchorProps) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      {children}
    </a>
  )
}
