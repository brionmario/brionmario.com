"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

export interface BandItem {
  key: string
  kind: string
  title: string
  blurb?: string
  meta: string
  action: string
  href: string
  cover: ReactNode
}

/**
 * The three bands: Wrote, Building, Spoke, always in that order.
 *
 * What changes between visits is WHICH item each band shows: the server sends
 * the handful of recent candidates for every kind, and one of each is picked
 * on arrival. So the shape of the page is constant and the contents are not,
 * which is the opposite bargain from shuffling the order.
 *
 * It cannot happen during render: the home page is prerendered, and a random
 * pick on the server would not match the client. So the newest of each kind
 * ships in the HTML and the pick is made once after mount, long before the
 * section is scrolled to.
 */
export function LatelyBands({ groups }: { groups: BandItem[][] }) {
  const [picks, setPicks] = useState<number[] | null>(null)

  useEffect(() => {
    setPicks(groups.map((group) => Math.floor(Math.random() * group.length)))
  }, [groups])

  return (
    <>
      {groups.map((group, slot) => {
        const item = group[picks?.[slot] ?? 0]
        if (!item) return null

        return (
          // Keyed by slot, not by item: when the pick lands, the band updates
          // in place rather than unmounting and starting its entry again.
          <div key={slot}>
            {slot > 0 && <div className="h-[clamp(72px,9vw,120px)]" />}
            {/* The side a cover sits on belongs to the slot, so the zig-zag
                holds whichever item is showing. */}
            <Band item={item} flip={slot === 1} />
          </div>
        )
      })}
    </>
  )
}

function Band({ item, flip }: { item: BandItem; flip: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [state, setState] = useState<"idle" | "armed" | "in">("idle")

  /*
   * Arming happens here rather than in the markup so that content is never
   * stranded invisible: without JS, or if IntersectionObserver is missing,
   * the band simply renders in its final position and nothing animates.
   */
  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === "undefined") return

    // Already on screen at mount, so no point hiding it just to reveal it.
    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.85) {
      setState("in")
      return
    }

    setState("armed")

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setState("in")
        observer.disconnect()
      },
      { rootMargin: "0px 0px -15% 0px" }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Link
      ref={ref}
      href={item.href}
      className={cn(
        "group grid grid-cols-1 items-center gap-y-10 md:gap-y-0",
        // The narrow column is whichever side holds the words: the
        // photograph is the thing worth the extra width.
        flip ? "md:grid-cols-[1.1fr_0.9fr]" : "md:grid-cols-[0.9fr_1.1fr]",
        flip && "band-flip",
        state === "armed" && "band-armed",
        state === "in" && "band-in"
      )}
    >
      {/* Text first in the DOM so it is read before the picture, then moved
          to the far side on wide screens when the band is flipped. */}
      <div
        className={cn(
          "px-[var(--gutter)]",
          flip ? "md:order-2 md:pl-[7vw]" : "md:pr-[7vw]"
        )}
      >
        <span aria-hidden className="band-rule block h-0.5 w-12 bg-primary" />
        <p className="band-kind meta mt-5 font-medium text-primary">
          {item.kind}
        </p>
        <h3 className="band-title m-0 mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.01em] text-pretty transition-colors duration-200 group-hover:text-primary">
          {item.title}
        </h3>
        {item.blurb && (
          <p className="band-blurb lede mt-5 max-w-[440px] text-pretty text-muted-foreground">
            {item.blurb}
          </p>
        )}
        <span className="band-foot meta mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-faint">
          <span>{item.meta}</span>
          <span className="inline-flex items-center gap-2 text-primary">
            {item.action}
            <ArrowRight
              aria-hidden
              className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            />
          </span>
        </span>
      </div>

      <div
        className={cn(
          // Stacked, the cover keeps a wide aspect rather than a tall minimum:
          // object-cover on a 375px-wide portrait box crops a landscape
          // banner down to an empty sliver of its middle.
          "band-cover relative aspect-[16/10] overflow-hidden bg-card md:aspect-auto md:min-h-[620px]",
          flip && "md:order-1"
        )}
      >
        {item.cover}
      </div>
    </Link>
  )
}
