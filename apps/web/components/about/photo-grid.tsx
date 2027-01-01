"use client"

import { useRef } from "react"

import { cn } from "@workspace/ui/lib/utils"

import { FlipPhoto, useTicker, type Photo } from "@/components/about/flip-photo"
import { instagramAccounts } from "@/lib/data/instagram"

/**
 * Photographs from an account, newest first. Photographs rather than reels: a
 * reel's thumbnail is a video frame, and it reads as one at this size.
 */
function posts(handle: string): Photo[] {
  const account = instagramAccounts.find((entry) => entry.handle === handle)
  return (account?.posts ?? [])
    .filter((post) => post.type === "post")
    .map((post) => ({
      src: post.image,
      alt: post.alt,
      href: `https://www.instagram.com/p/${post.code}/`,
    }))
}

const camera = posts("@brionmario")
const food = posts("@hungry.dude.dudette")

/** The first six are on show to begin with, and the rest wait their turn. */
const PHOTOS: Photo[] = [
  ...camera.slice(0, 1),
  ...food.slice(0, 1),
  {
    src: "/images/travel/taiwan-02.jpg",
    alt: "Dumplings in a steamer basket in Taiwan",
  },
  ...camera.slice(1, 2),
  {
    src: "/images/travel/uae-05.jpg",
    alt: "Standing in the tunnel of an aquarium in Dubai",
  },
  ...camera.slice(2),
  {
    src: "/images/travel/uae-03.jpg",
    alt: "A desert safari car at sunset outside Dubai",
  },
  {
    src: "/images/travel/taiwan-03.jpg",
    alt: "A crowded covered market in Taiwan",
  },
  ...food.slice(1),
  {
    src: "/images/travel/uae-02.jpg",
    alt: "The Burj Khalifa at night, from below",
  },
]

/**
 * The cells in reading order: when each one turns, and whether it is a large
 * one. Turning them out of order keeps the eye moving around the grid.
 */
const CELLS = [
  { turn: 0, large: true },
  { turn: 3, large: false },
  { turn: 1, large: false },
  { turn: 4, large: true },
  { turn: 2, large: false },
  { turn: 5, large: false },
]

/**
 * Six photos, one turning over at a time. Each turn takes the next photo in
 * the queue, so the six on show are always six in a row, and never repeat.
 */
export function PhotoGrid() {
  const ref = useRef<HTMLDivElement>(null)
  const tick = useTicker(ref, 2200)

  return (
    <div
      ref={ref}
      className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5"
    >
      {CELLS.map(({ turn, large }) => {
        const turns = Math.floor(
          (tick + CELLS.length - 1 - turn) / CELLS.length
        )
        const at = (count: number) =>
          PHOTOS[(turn + count * CELLS.length) % PHOTOS.length]!

        return (
          <FlipPhoto
            key={turn}
            photo={at(turns)}
            next={at(turns + 1)}
            sizes={
              large
                ? "(min-width: 768px) 40vw, 88vw"
                : "(min-width: 768px) 20vw, 44vw"
            }
            className={cn("aspect-square", large && "col-span-2 md:row-span-2")}
          />
        )
      })}
    </div>
  )
}
