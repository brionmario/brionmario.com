/**
 * Analytics wiring for the site.
 *
 * Measurement is delegated entirely to Google Tag Manager: the container
 * (`NEXT_PUBLIC_GTM_CONTAINER_ID`) already owns the GA4 tags, the measurement
 * ID and the triggers, so the app ships the container loader and nothing
 * else. Adding a `gtag.js` snippet alongside it would double-count every page
 * view, because the container's own "All Pages" tag already sends one.
 *
 * Nothing loads unless the container ID is set. Note that the Vercel project
 * sets it on development and preview too, so a `vercel env pull` will report
 * local traffic into the live property.
 */

/** The GTM container to load, or `undefined` when analytics is switched off. */
export const GTM_CONTAINER_ID =
  process.env.NEXT_PUBLIC_GTM_CONTAINER_ID?.trim() || undefined

/** Whether this environment should load the container at all. */
export const isAnalyticsEnabled = Boolean(GTM_CONTAINER_ID)

/**
 * The custom events the container has triggers for.
 *
 * These names are a contract with Google Tag Manager: each one is matched by a
 * Custom Event trigger in the container, which fires a GA4 event tag of the
 * same name. Renaming one here without renaming the trigger there stops the
 * tag firing silently, so the two sides change together.
 *
 * Only interactions GA4 cannot see for itself are listed. Outbound clicks on
 * the social and source links, scroll depth and page views are all covered by
 * enhanced measurement already, and sending them again would double-count.
 */
export const ANALYTICS_EVENTS = {
  /**
   * A click-to-play talk facade was activated. Nothing loads from YouTube
   * until that click, so this is the only evidence a talk was ever watched.
   */
  talkPlay: "talk_play",
  /**
   * A topic chip on the blog index was chosen. The filter lives in React
   * state and changes no URL, so no page view follows it.
   */
  blogFilter: "blog_filter",
  /**
   * The footer address was clicked. GA4 does not treat `mailto:` as an
   * outbound link, and the site has no contact form, so nothing else records
   * the intent to get in touch.
   */
  emailClick: "email_click",
} as const

/** One of the event names the container knows how to handle. */
export type AnalyticsEvent =
  (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS]

/**
 * A single `dataLayer` entry. GTM accepts arbitrary keys, and the shape is only
 * ever read by the container, so the value side stays deliberately loose.
 */
export type DataLayerEvent = {
  event: AnalyticsEvent
  [key: string]: unknown
}

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

/**
 * Push a custom event onto the `dataLayer` for a GTM trigger to pick up.
 *
 * Safe to call from anywhere in the client: it no-ops during server rendering
 * and when the container was never loaded, so callers do not have to guard.
 * The queue is created on demand, so events pushed before the container
 * finishes loading are replayed once it does.
 *
 * The event name is restricted to `ANALYTICS_EVENTS`, so an event can never be
 * pushed without a matching trigger waiting for it in the container.
 */
export function trackEvent(
  event: AnalyticsEvent,
  payload: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined" || !isAnalyticsEnabled) {
    return
  }

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...payload } satisfies DataLayerEvent)
}
