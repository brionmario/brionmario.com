"use client"

import { useTheme } from "next-themes"

/** An inked sun: an irregular blob with eight tapered ticks thrown off it. */
function SunStamp() {
  return (
    <svg
      aria-hidden
      viewBox="-24 -24 48 48"
      className="sky-sun absolute inset-0 block size-full"
      fill="var(--bm-accent)"
    >
      <path d="M0.4,-11.6 C5.6,-12 10.1,-7.6 10.8,-2.3 C11.6,3.5 8.2,9.8 2.2,11.2 C-3.6,12.5 -10,8.8 -11.2,2.8 C-12.4,-3.2 -8.3,-10.3 0.4,-11.6 Z" />
      <path d="M-0.9,-22.3 C0.6,-22.6 1.4,-21.8 1.2,-20.3 C1,-18.9 0.3,-16.6 -0.2,-15.4 C-0.9,-16.8 -1.4,-19.4 -1.6,-20.8 C-1.8,-21.8 -1.6,-22.1 -0.9,-22.3 Z" />
      <path d="M15.4,-16.4 C16.5,-17.3 17.5,-17 17.8,-15.8 C18.1,-14.6 16.9,-12.4 15.9,-11.2 C15.1,-12.2 13.9,-14.1 13.8,-15 C13.7,-15.7 14.6,-15.8 15.4,-16.4 Z" />
      <path d="M21.9,0.6 C22.4,2 21.8,2.9 20.4,2.8 C19,2.7 16.6,1.9 15.4,1.3 C16.7,0.5 19.2,-0.4 20.6,-0.5 C21.4,-0.6 21.7,-0.1 21.9,0.6 Z" />
      <path d="M16.1,16.7 C17.1,17.8 16.8,18.8 15.5,19 C14.3,19.2 12.2,17.9 11.1,16.9 C12.2,16.1 14.2,15 15,14.9 C15.7,14.8 15.6,15.9 16.1,16.7 Z" />
      <path d="M-0.4,22.4 C-1.9,22.7 -2.8,22 -2.7,20.6 C-2.6,19.2 -1.7,16.9 -1.1,15.7 C-0.3,17 0.7,19.4 0.8,20.8 C0.9,21.7 0.3,22.2 -0.4,22.4 Z" />
      <path d="M-16.2,15.9 C-17.3,16.8 -18.3,16.4 -18.5,15.2 C-18.7,14 -17.4,11.9 -16.4,10.8 C-15.6,11.9 -14.5,13.9 -14.4,14.8 C-14.3,15.5 -15.4,15.3 -16.2,15.9 Z" />
      <path d="M-22.4,-0.8 C-22.8,-2.2 -22.1,-3.1 -20.7,-3 C-19.3,-2.9 -17,-2 -15.8,-1.3 C-17.1,-0.6 -19.6,0.3 -21,0.3 C-21.9,0.4 -22.2,-0.1 -22.4,-0.8 Z" />
      <path d="M-15.7,-16.9 C-16.7,-18 -16.3,-19 -15.1,-19.1 C-13.9,-19.2 -11.9,-17.8 -10.9,-16.7 C-12,-16 -14,-15 -14.8,-14.9 C-15.5,-14.9 -15.2,-16.1 -15.7,-16.9 Z" />
    </svg>
  )
}

/** An inked crescent, with one accent speck left beside it. */
function MoonStamp() {
  return (
    <svg
      aria-hidden
      viewBox="-24 -24 48 48"
      className="sky-moon absolute inset-0 block size-full"
    >
      <path
        fill="currentColor"
        d="M6.2,-18.4 C-2.8,-17.2 -10.4,-10.2 -11.8,-1.4 C-13.4,8.4 -6.6,17.6 3.2,19 C8.2,19.7 12.6,18.4 16.1,15.8 C10.4,16.9 4.4,15.6 0.1,11.8 C-6.9,5.6 -7.2,-5.4 -0.6,-12 C1.3,-13.9 3.6,-15.4 6.2,-18.4 Z"
      />
      <path
        fill="var(--bm-accent)"
        d="M15.2,-13.6 C16.7,-14 17.6,-13.3 17.4,-11.9 C17.2,-10.6 16.2,-9.4 14.9,-9.1 C13.6,-8.8 12.8,-9.7 13,-11 C13.2,-12.2 14,-13.3 15.2,-13.6 Z"
      />
    </svg>
  )
}

/**
 * A gull: two strokes meeting at the body, and nothing else.
 *
 * The only bird shape that survives at eight pixels, because the eye reads the
 * silhouette rather than any detail. The stroke is left unscaled so it stays a
 * true hairline whatever the slot is scaled to.
 */
function Gull() {
  return (
    <svg
      aria-hidden
      viewBox="-6 -3 12 6"
      width="8"
      height="4"
      className="block overflow-visible"
    >
      <path
        d="M-5,0.9 Q-2.5,-2.3 0,0.1 Q2.5,-2.3 5,0.9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

/**
 * The theme control, as a brush stamp.
 *
 * An inked sun and an inked crescent in the same hand as the wordmark, swapped
 * with a short turn: the mark that is leaving twists away and shrinks as the
 * other twists in, so it reads as one stamp struck a second time rather than
 * two icons cross-fading. Ink flecks scatter outward on every strike, and the
 * stars arrive late and staggered once night has settled.
 *
 * It is never quite still: the stars go on twinkling for as long as it stays
 * night, and by day two gulls cross behind the mark. Both stop dead under
 * prefers-reduced-motion.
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
        {/* Square stars, not round ones, because the site carries no radius anywhere
            else, and at two pixels the difference still registers. */}
        <span
          aria-hidden
          className="sky-star sky-star-1 absolute size-[2px] bg-foreground"
          style={{ left: 4, top: 9 }}
        />
        <span
          aria-hidden
          className="sky-star sky-star-2 absolute size-[2px] bg-foreground"
          style={{ left: 34, top: 7 }}
        />
        <span
          aria-hidden
          className="sky-star sky-star-3 absolute size-[1.5px] bg-foreground"
          style={{ left: 33, top: 32 }}
        />

        {/* Ink thrown off the stamp. */}
        <span
          aria-hidden
          className="sky-fleck sky-fleck-1 absolute size-[1.5px] bg-primary"
          style={{ left: 11, top: 3 }}
        />
        <span
          aria-hidden
          className="sky-fleck sky-fleck-2 absolute size-[2px] bg-primary"
          style={{ left: 30, top: 34 }}
        />
        <span
          aria-hidden
          className="sky-fleck sky-fleck-3 absolute size-[1.5px] bg-primary"
          style={{ left: 35, top: 20 }}
        />
        <span
          aria-hidden
          className="sky-fleck sky-fleck-4 absolute size-[1.5px] bg-primary"
          style={{ left: 5, top: 26 }}
        />

        {/* Two gulls crossing the day sky, behind the mark. Gone at night,
            where the stars have the slot to themselves. */}
        <span aria-hidden className="sky-bird sky-bird-1 text-foreground/70">
          <span className="sky-flap">
            <Gull />
          </span>
        </span>
        <span aria-hidden className="sky-bird sky-bird-2 text-foreground/70">
          <span className="sky-flap">
            <Gull />
          </span>
        </span>

        <span
          className="sky-mark absolute block size-[28px] text-foreground"
          style={{ left: 6, top: 6 }}
        >
          <SunStamp />
          <MoonStamp />
        </span>
      </span>
    </button>
  )
}
