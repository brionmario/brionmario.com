"use client"

import { useTheme } from "next-themes"

/**
 * Eclipse.
 *
 * One disc, and a second disc in the page colour that slides across it. Clear
 * of the first, the mark is a full orange sun; driven home, it carves a
 * crescent moon out of it, and the disc beneath cools from orange to bone on
 * the way. Two circles and one translate: no frame, nothing to clip, and the
 * whole idea carried by the silhouette, so it still reads at 26px.
 *
 * Stars fade in around it, staggered, once night has arrived.
 *
 * The state is driven entirely by the `dark` class rather than React state, so
 * there is nothing to hydrate and no flash of the wrong mark on load.
 *
 * The timings live in globals.css as `.sky-*`, because next-themes kills every
 * transition for a frame while it swaps that class and only an important rule
 * with a real selector survives it.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle light and dark theme"
      className="sky-toggle inline-flex size-10 items-center justify-center"
    >
      <span className="sky-slot relative block size-10 rounded-full">
        {/* Square stars, not round ones — the site has no radius anywhere
            else, and at two pixels the difference still registers. */}
        <span
          aria-hidden
          className="sky-star sky-star-1 absolute size-[2px] bg-foreground"
          style={{ left: 5, top: 9 }}
        />
        <span
          aria-hidden
          className="sky-star sky-star-2 absolute size-[2px] bg-foreground"
          style={{ left: 33, top: 7 }}
        />
        <span
          aria-hidden
          className="sky-star sky-star-3 absolute size-[1.5px] bg-foreground"
          style={{ left: 32, top: 32 }}
        />

        <svg
          aria-hidden
          viewBox="-24 -24 48 48"
          width="26"
          height="26"
          className="sky-mark absolute block"
          style={{ left: 7, top: 7 }}
        >
          <g className="sky-turn">
            <circle className="sky-disc" cx="0" cy="0" r="18" />
            {/* The bite is cut in the page colour, so the crescent reads on
                whatever the header is sitting over. */}
            <circle className="sky-bite" cx="-9" cy="-8" r="15" />
          </g>
        </svg>
      </span>
    </button>
  )
}
