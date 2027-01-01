import Image from "next/image"
import Link from "next/link"

import { PairHeading } from "@/components/layout/section-heading"
import { ArrowLink } from "@/components/ui/arrow-link"
import { communityEngagements } from "@/lib/data/community"
import { countWord } from "@/lib/format"

/**
 * Chosen by hand, because it is the photographs that carry this section and
 * each one needs its own crop. Titles and events still come from the data.
 */
const picks = [
  {
    id: "sliit-cssc-intern-ready-3",
    image: "/images/community/sliit-cssc-intern-ready-3-02-talk.jpg",
    alt: "Brion Mario presenting to students at SLIIT",
    position: "50% 50%",
  },
  {
    id: "react-delhi-2025",
    image: "/images/community/react-delhi-2025-03-hands.jpg",
    alt: "Brion Mario with a hand raised in front of a full room at React Delhi",
    position: "64% 50%",
  },
  {
    id: "javascript-colombo-1",
    image: "/images/community/javascript-colombo-1-03-wso2.jpg",
    alt: "The audience watching the design systems talk at JavaScript Colombo",
    position: "30% 50%",
  },
]

export function Speaking() {
  return (
    <section className="shell pt-[var(--space-section)]">
      <PairHeading
        title="Where I’ve been speaking."
        sub={`${countWord(communityEngagements.length)} talks, workshops and panels so far.`}
        action={<ArrowLink href="/community">See every talk</ArrowLink>}
      />

      <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-x-7 gap-y-12">
        {picks.map((pick) => {
          const talk = communityEngagements.find(({ id }) => id === pick.id)
          if (!talk) return null

          return (
            <Link
              key={pick.id}
              href={`/community/${pick.id}`}
              className="flex flex-col"
            >
              <Image
                src={pick.image}
                alt={pick.alt}
                width={800}
                height={1000}
                sizes="(min-width: 1024px) 28vw, (min-width: 700px) 42vw, 90vw"
                className="aspect-[4/5] w-full rounded-lg object-cover"
                style={{ objectPosition: pick.position }}
              />
              <span className="mt-6 text-muted-foreground">
                {talk.event}, {talk.monthYear}
              </span>
              <h3 className="mt-1.5 mb-0 text-[25px] leading-[1.3] font-medium">
                {talk.talk}
              </h3>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
