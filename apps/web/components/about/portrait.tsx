"use client"

import { useRef } from "react"

import {
  FlipPhoto,
  PauseButton,
  useTicker,
  type Photo,
} from "@/components/about/flip-photo"

const PHOTOS: Photo[] = [
  {
    src: "/images/people/hero-02-ella.jpg",
    alt: "Two people seen from behind, looking out over the Ella valley",
    caption: "With my wife, above the Ella valley",
  },
  {
    src: "/images/people/hero-01-speaking.jpg",
    alt: "Brion Mario speaking into a microphone in front of a slide",
    caption: "Speaking at a meetup",
  },
  {
    src: "/images/people/hero-03-aydan.jpg",
    alt: "Silhouette of Brion Mario throwing a child in the air at dusk",
    caption: "Throwing my son in the air at dusk",
  },
  {
    src: "/images/people/hero-04-family.jpg",
    alt: "Brion Mario with his wife, holding their son",
    caption: "The three of us, dressed up",
  },
]

/** The photo beside the introduction, turning through four of them. */
export function Portrait({ className }: { className?: string }) {
  const ref = useRef<HTMLElement>(null)
  const index = useTicker(ref, 3500) % PHOTOS.length
  const photo = PHOTOS[index]!

  return (
    <figure ref={ref} className={className}>
      <FlipPhoto
        photo={photo}
        next={PHOTOS[(index + 1) % PHOTOS.length]!}
        sizes="(min-width: 900px) 36vw, 90vw"
        priority
        className="aspect-[4/5]"
      />
      <figcaption className="mt-4 flex items-start justify-between gap-6 text-[17px] text-muted-foreground">
        <span className="py-1">{photo.caption}</span>
        <PauseButton />
      </figcaption>
    </figure>
  )
}
