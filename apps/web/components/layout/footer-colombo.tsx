"use client"

import { useSyncExternalStore, type CSSProperties } from "react"

import { ColomboSkyline } from "@/components/layout/colombo-skyline"
import { colomboMinutes, colomboScene } from "@/lib/colombo-time"

/**
 * The minute in Colombo, or null on the server and for the first render: the
 * pages are built ahead of time, so any time written into them would be wrong.
 */
function useColomboScene() {
  const minutes = useSyncExternalStore<number | null>(
    subscribe,
    () => colomboMinutes(),
    () => null
  )

  return minutes === null ? null : colomboScene(minutes)
}

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 5000)
  return () => clearInterval(timer)
}

export function ColomboClock() {
  const scene = useColomboScene()

  return (
    <h2 className="m-0 text-[clamp(1.75rem,3.05vw,2.75rem)] leading-[1.2] font-normal tracking-[-0.012em]">
      {scene ? `It’s ${scene.time} in Colombo.` : "Hello from Colombo."}
      <span className="block text-balance text-muted-foreground">
        {scene ? scene.line : "The city by the sea."}
      </span>
    </h2>
  )
}

/** The skyline under the sun or the moon, wherever it is over Colombo now. */
export function ColomboNow() {
  const scene = useColomboScene()

  return (
    // Below 1080px the drawing stops shrinking and is cropped instead, keeping
    // the Lotus Tower in view.
    <div className="footer-sky pointer-events-none">
      <ColomboSkyline
        className="ml-[calc((100%-max(100%,1080px))*0.75)] block h-auto w-[max(100%,1080px)] max-w-none overflow-visible"
        lit={scene?.lit ?? 0}
        sky={scene ? <Sky {...scene} /> : <></>}
        street={<TukTuk />}
      />
    </div>
  )
}

function Sky({ isDay, progress }: { isDay: boolean; progress: number }) {
  const height = 190 - 140 * Math.sin(Math.PI * progress)

  return (
    <g style={{ "--sky-progress": progress } as CSSProperties}>
      <defs>
        <radialGradient id="footer-glow">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0.38" />
          <stop offset="0.45" stopColor="var(--primary)" stopOpacity="0.13" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        className="footer-sky-glow"
        cy="236"
        rx="430"
        ry="200"
        fill="url(#footer-glow)"
      />
      <g
        className="footer-sky-body"
        style={{ "--sky-height": `${height}px` } as CSSProperties}
      >
        {isDay ? (
          <circle r="19" fill="var(--primary)" />
        ) : (
          <path
            d="M6-17A17 17 0 1 0 15 9 14 14 0 0 1 6-17z"
            fill="var(--foreground)"
          />
        )}
      </g>
    </g>
  )
}

function TukTuk() {
  return (
    <g className="footer-tuk">
      <g transform="translate(0 215)">
        <path
          d="M3 17V6q0-4 5-4h15q4 0 6 4l3 6q2 1 2 5z"
          fill="var(--primary)"
        />
        <path d="M8 5h7v6H8zM18 5h5q2 0 3 2l2 4H18z" fill="var(--background)" />
        <circle cx="9" cy="18" r="3.4" fill="var(--foreground)" />
        <circle cx="28" cy="18" r="3.4" fill="var(--foreground)" />
      </g>
    </g>
  )
}
