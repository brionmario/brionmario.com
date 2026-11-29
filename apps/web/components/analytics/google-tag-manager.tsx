import Script from "next/script"

import { GTM_CONTAINER_ID } from "@/lib/analytics"

/**
 * Loads the Google Tag Manager container.
 *
 * The container holds the GA4 tags, so this is the only measurement script the
 * site ships — see `lib/analytics.ts` for why a `gtag.js` snippet must not sit
 * beside it. Renders nothing when `NEXT_PUBLIC_GTM_CONTAINER_ID` is unset,
 * which is how local development and previews stay out of the reports.
 *
 * `afterInteractive` lets the page paint first and still runs the loader before
 * hydration settles, which is early enough for the container's "All Pages" tag.
 * The `dataLayer` is seeded in the same inline script so events pushed by the
 * app during the first render are queued rather than dropped.
 */
function GoogleTagManager() {
  if (!GTM_CONTAINER_ID) {
    return null
  }

  return (
    <>
      <Script id="gtm-loader" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');`}
      </Script>
      <noscript>
        {/*
          The no-JavaScript fallback. `next/image` does not apply, and the
          iframe is the shape Google documents for the container.
        */}
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  )
}

export { GoogleTagManager }
