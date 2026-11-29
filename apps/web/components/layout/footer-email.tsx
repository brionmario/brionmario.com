"use client"

import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics"

interface FooterEmailProps {
  email: string
}

/**
 * The footer address, split out as a client component only so the click can be
 * counted. With no contact form anywhere on the site, this is the one place a
 * visitor can act on wanting to get in touch, and GA4's enhanced measurement
 * ignores `mailto:` links — it counts outbound clicks to other sites only.
 *
 * A `mailto:` hand-off does not unload the page, so the event is pushed before
 * the mail client opens and no beacon transport is needed.
 */
export function FooterEmail({ email }: FooterEmailProps) {
  return (
    <a
      href={`mailto:${email}`}
      onClick={() => trackEvent(ANALYTICS_EVENTS.emailClick)}
      className="border-b-2 border-primary pb-1 text-[22px] font-extrabold tracking-[-0.02em] transition-colors hover:text-primary"
    >
      {email}
    </a>
  )
}
