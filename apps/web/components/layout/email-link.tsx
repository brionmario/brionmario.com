"use client"

import type { ComponentProps } from "react"

import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics"
import { EMAIL } from "@/lib/data/socials"

/**
 * A link to the inbox, split out as a client component only so the click can
 * be counted. With no contact form anywhere on the site, this is how a visitor
 * acts on wanting to get in touch, and GA4's enhanced measurement ignores
 * `mailto:` links: it counts outbound clicks to other sites only.
 *
 * A `mailto:` hand-off does not unload the page, so the event is pushed before
 * the mail client opens and no beacon transport is needed.
 */
export function EmailLink({
  children = EMAIL,
  ...props
}: Omit<ComponentProps<"a">, "href" | "onClick">) {
  return (
    <a
      href={`mailto:${EMAIL}`}
      onClick={() => trackEvent(ANALYTICS_EVENTS.emailClick)}
      {...props}
    >
      {children}
    </a>
  )
}
