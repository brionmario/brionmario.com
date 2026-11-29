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
 * A single `dataLayer` entry. GTM accepts arbitrary keys, and the shape is only
 * ever read by the container, so the value side stays deliberately loose.
 */
export type DataLayerEvent = {
  event: string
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
 */
export function trackEvent(
  event: string,
  payload: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined" || !isAnalyticsEnabled) {
    return
  }

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...payload } satisfies DataLayerEvent)
}
