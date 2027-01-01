"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@workspace/ui/lib/utils"

import {
  FlipPhoto,
  useStill,
  useTicker,
  type Photo,
} from "@/components/about/flip-photo"
import { PairHeading } from "@/components/layout/section-heading"
import type { VisitedCountry } from "@/lib/data/about"
import { countWord } from "@/lib/format"

/** How long each photo stays up while its country is pointed at. */
const LINGER_MS = 1900

function photosIn(country: VisitedCountry): Photo[] {
  return (country.images ?? []).map((image) => ({
    src: image.url,
    alt: image.alt ?? country.name,
  }))
}

/** Two photos a country at most, going round the countries twice. */
function tourOf(countries: VisitedCountry[]) {
  return [0, 1].flatMap((round) =>
    countries.flatMap((country) => {
      const photo = photosIn(country)[round]
      return photo ? [{ country, photo }] : []
    })
  )
}

/**
 * The countries beside a photo that tours them. The country on show is marked
 * in the list. Pointing at one, or reaching it by keyboard, turns through all
 * of its own photos until you move off, and then the tour goes on from there.
 */
export function Travels({ countries }: { countries: VisitedCountry[] }) {
  const ref = useRef<HTMLElement>(null)
  const tick = useTicker(ref, 3800)
  const still = useStill()
  const [offset, setOffset] = useState(0)
  /** The country picked out of the tour, until the tour's next turn. */
  const [picked, setPicked] = useState<{
    country: VisitedCountry
    step: number
    tick: number
  } | null>(null)
  const [lingering, setLingering] = useState(false)

  const tour = tourOf(countries)
  const index = (tick + offset) % tour.length
  const stop = tour[index]!

  const pick = picked?.tick === tick ? picked : null
  const country = pick?.country ?? stop.country
  const own = photosIn(country)
  const step = pick
    ? pick.step % own.length
    : own.findIndex((photo) => photo.src === stop.photo.src)
  const photo = own[step]!
  const next =
    pick && lingering
      ? own[(step + 1) % own.length]!
      : tour[(index + 1) % tour.length]!.photo

  const show = (target: VisitedCountry) => {
    // Already up: turn to its next photo, so pointing at it still does something.
    setPicked({
      country: target,
      step: target === country ? step + 1 : 0,
      tick,
    })
    if (target !== stop.country) {
      const at = tour.findIndex((entry) => entry.country === target)
      setOffset((was) => was + tour.length + at - index)
    }
  }
  const linger = (target: VisitedCountry) => {
    show(target)
    setLingering(true)
  }
  const leave = () => setLingering(false)

  const turning = lingering && !still && own.length > 1
  useEffect(() => {
    if (!turning) return
    const timer = setInterval(
      () => setPicked((was) => was && { ...was, step: was.step + 1 }),
      LINGER_MS
    )
    return () => clearInterval(timer)
  }, [turning, country])

  return (
    <section
      ref={ref}
      className="shell flex flex-wrap items-center gap-x-[clamp(40px,6vw,96px)] gap-y-12 py-[var(--space-section)]"
    >
      <div className="min-w-0 flex-[1.35_1_min(100%,420px)]">
        <PairHeading
          title="Where I’ve been."
          sub={`${countWord(countries.length)} countries, and still counting.`}
        />
        <ul className="m-0 mt-8 list-none border-b border-border p-0">
          {countries.map((entry) => {
            const active = entry === country
            const name = cn(
              "block text-[21px] leading-[1.4] transition-colors",
              active && "text-primary"
            )
            return (
              <li
                key={entry.isoCode}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && entry.images?.length)
                    linger(entry)
                }}
                onPointerLeave={leave}
                className="relative m-0 flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-border py-[22px]"
              >
                <div className="max-w-[540px] flex-[1_1_min(100%,240px)]">
                  {entry.images?.length ? (
                    <button
                      type="button"
                      aria-pressed={active}
                      onFocus={(event) => {
                        if (event.target.matches(":focus-visible"))
                          linger(entry)
                      }}
                      onBlur={leave}
                      onClick={() => {
                        if (!active) show(entry)
                      }}
                      className={cn(
                        name,
                        "cursor-pointer text-left after:absolute after:inset-0"
                      )}
                    >
                      <Flag country={entry} />
                      {entry.name}
                    </button>
                  ) : (
                    <span className={name}>
                      <Flag country={entry} />
                      {entry.name}
                    </span>
                  )}
                  <span className="block text-muted-foreground">
                    {entry.note}
                  </span>
                </div>
                <span className="text-muted-foreground">
                  {entry.visits.join(", ")}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
      <figure className="m-0 min-w-0 flex-[1_1_min(100%,320px)]">
        <FlipPhoto
          photo={photo}
          next={next}
          sizes="(min-width: 900px) 36vw, 90vw"
          className="aspect-[4/5]"
        />
        <figcaption className="mt-4 text-[17px] text-muted-foreground">
          {country.name}
        </figcaption>
      </figure>
    </section>
  )
}

/** Decoration beside the name, which already says it. */
function Flag({ country }: { country: VisitedCountry }) {
  return (
    <span aria-hidden className="mr-3">
      {country.flag}
    </span>
  )
}
