"use client"

import { useTheme } from "next-themes"

/**
 * Sunrise, sunset.
 *
 * A slot of sky cut off at the horizon. The sun and the moon hang off a single
 * element at opposite ends of one diameter, so rotating it 180deg sets one
 * exactly as it raises the other — one transform, not two animations to keep
 * in sync. Whichever body is below the horizon is simply clipped away.
 *
 * The orientation is driven entirely by the `dark` class rather than React
 * state, so there is nothing to hydrate and no flash of the wrong sky on load.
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
      className="sky-toggle inline-flex size-9 items-center justify-center"
    >
      <span className="sky-slot relative block h-6 w-11 overflow-hidden">
        {/* Stars arrive late and staggered, so night settles rather than snaps. */}
        <span
          aria-hidden
          className="sky-star sky-star-1 absolute size-[1.5px] bg-foreground"
          style={{ left: 7, top: 6 }}
        />
        <span
          aria-hidden
          className="sky-star sky-star-2 absolute size-[1.5px] bg-foreground"
          style={{ left: 34, top: 4 }}
        />

        {/* The orbit: origin sits on the horizon, bodies at ±15px. */}
        <span
          aria-hidden
          className="sky-orbit absolute h-0 w-0"
          style={{ left: "50%", top: 24 }}
        >
          <span
            className="absolute"
            style={{ left: 0, top: -15, transform: "translate(-50%, -50%)" }}
          >
            {/* Counter-rotated so the body never arrives upside down. */}
            <span className="sky-anti block">
              <svg
                viewBox="-40 -40 80 80"
                width="19"
                height="19"
                className="block overflow-visible"
              >
                <g
                  className="sky-rays"
                  stroke="var(--bm-accent)"
                  strokeWidth="5"
                  strokeLinecap="round"
                >
                  <line x1="0" y1="-26" x2="0" y2="-36" />
                  <line x1="18" y1="-18" x2="25" y2="-25" />
                  <line x1="26" y1="0" x2="36" y2="0" />
                  <line x1="18" y1="18" x2="25" y2="25" />
                  <line x1="0" y1="26" x2="0" y2="36" />
                  <line x1="-18" y1="18" x2="-25" y2="25" />
                  <line x1="-26" y1="0" x2="-36" y2="0" />
                  <line x1="-18" y1="-18" x2="-25" y2="-25" />
                </g>
                <circle cx="0" cy="0" r="18" fill="var(--bm-accent)" />
              </svg>
            </span>
          </span>

          <span
            className="absolute"
            style={{ left: 0, top: 15, transform: "translate(-50%, -50%)" }}
          >
            <span className="sky-anti block">
              {/* The bite is cut in the page colour, so the crescent reads on
                  whatever the header is sitting over. */}
              <svg viewBox="-24 -24 48 48" width="15" height="15" className="block">
                <circle cx="0" cy="0" r="17" fill="currentColor" />
                <circle cx="-9" cy="-7" r="14" fill="var(--background)" />
              </svg>
            </span>
          </span>
        </span>

        {/* The horizon is the header's own hairline, continued. */}
        <span aria-hidden className="sky-horizon absolute inset-x-0 bottom-0 h-px" />
      </span>
    </button>
  )
}
