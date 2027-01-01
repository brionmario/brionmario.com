"use client"

import Image from "next/image"
import { Pause, Play } from "lucide-react"
import {
  createContext,
  use,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react"

import { cn } from "@workspace/ui/lib/utils"

import { SmartLink } from "@/components/ui/smart-link"

export interface Photo {
  src: string
  alt: string
  caption?: string
  href?: string
}

/** How long one turn takes. Matches the transition on the card below. */
const FLIP_MS = 900

const REDUCED = "(prefers-reduced-motion: reduce)"

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

/** True on the server, so nothing moves until the preference is known. */
function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCED).matches,
    () => true
  )
}

const PauseContext = createContext<{ paused: boolean; toggle: () => void }>({
  paused: false,
  toggle: () => {},
})

/** One pause switch for every photo on the page. */
export function FlipProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false)
  return (
    <PauseContext value={{ paused, toggle: () => setPaused((was) => !was) }}>
      {children}
    </PauseContext>
  )
}

/** Left out when the reader has asked for less motion: nothing moves then. */
export function PauseButton({ className }: { className?: string }) {
  const { paused, toggle } = use(PauseContext)
  if (useReducedMotion()) return null

  const Icon = paused ? Play : Pause
  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center gap-2 py-1 text-[17px] text-muted-foreground hover:text-foreground",
        className
      )}
    >
      <Icon aria-hidden className="size-4" />
      {paused ? "Play photos" : "Pause photos"}
    </button>
  )
}

/** True when photos may change but must not go on turning by themselves. */
export function useStill(): boolean {
  const { paused } = use(PauseContext)
  return useReducedMotion() || paused
}

/**
 * Counts up while `ref` is on screen. It holds while the pointer or keyboard
 * focus is inside, so a photo never turns away from someone looking at it.
 */
export function useTicker(ref: RefObject<HTMLElement | null>, every: number) {
  const still = useStill()
  const [tick, setTick] = useState(0)
  const [inView, setInView] = useState(false)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.2 }
    )
    observer.observe(element)

    // Touch also fires pointerenter, with no leave to match it on some phones.
    const enter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") setHeld(true)
    }
    const hold = () => setHeld(true)
    const release = () => setHeld(false)
    const focus = (event: FocusEvent) => {
      if ((event.target as Element).matches(":focus-visible")) hold()
    }
    element.addEventListener("pointerenter", enter)
    element.addEventListener("pointerleave", release)
    element.addEventListener("focusin", focus)
    element.addEventListener("focusout", release)

    return () => {
      observer.disconnect()
      element.removeEventListener("pointerenter", enter)
      element.removeEventListener("pointerleave", release)
      element.removeEventListener("focusin", focus)
      element.removeEventListener("focusout", release)
    }
  }, [ref])

  const running = inView && !held && !still
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setTick((now) => now + 1), every)
    return () => clearInterval(timer)
  }, [running, every])

  return tick
}

/**
 * A print with two sides. When `photo` changes, the new one goes on the hidden
 * side and the card turns over, once the picture has loaded. `next` is put
 * there ahead of time so the usual turn has nothing to wait for.
 */
export function FlipPhoto({
  photo,
  next,
  sizes,
  priority,
  className,
}: {
  photo: Photo
  next: Photo
  sizes: string
  priority?: boolean
  className?: string
}) {
  const [card, setCard] = useState({
    turns: 0,
    shown: photo,
    leaving: null as Photo | null,
  })
  const [loaded, setLoaded] = useState<readonly string[]>([])

  const { turns, shown, leaving } = card
  const current = photo.src === shown.src
  const hidden = leaving ?? (current ? next : photo)
  const ready = !leaving && !current && loaded.includes(photo.src)

  useEffect(() => {
    if (!ready) return
    const timer = setTimeout(
      () =>
        setCard((was) => ({
          turns: was.turns + 1,
          shown: photo,
          leaving: was.shown,
        })),
      20
    )
    return () => clearTimeout(timer)
  }, [ready, photo])

  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(
      () => setCard((was) => ({ ...was, leaving: null })),
      FLIP_MS
    )
    return () => clearTimeout(timer)
  }, [leaving])

  const frontUp = turns % 2 === 0
  const sides = [
    { id: "front", photo: frontUp ? shown : hidden, up: frontUp },
    { id: "back", photo: frontUp ? hidden : shown, up: !frontUp },
  ]

  return (
    <div className={cn("[perspective:1400px]", className)}>
      <div
        className="relative size-full transition-transform duration-[900ms] ease-[cubic-bezier(0.6,0.05,0.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: `rotateY(${turns * 180}deg)` }}
      >
        {sides.map((side) => {
          const image = (
            <Image
              key={side.photo.src}
              src={side.photo.src}
              alt={side.photo.alt}
              fill
              priority={priority && turns === 0 && side.up}
              sizes={sizes}
              onLoad={() =>
                setLoaded((was) =>
                  was.includes(side.photo.src) ? was : [...was, side.photo.src]
                )
              }
              className="object-cover"
            />
          )
          return (
            <div
              key={side.id}
              inert={!side.up}
              aria-hidden={!side.up}
              className={cn(
                "absolute inset-0 overflow-hidden rounded-lg bg-card [backface-visibility:hidden]",
                side.id === "back" && "[transform:rotateY(180deg)]"
              )}
            >
              {side.photo.href ? (
                <SmartLink
                  href={side.photo.href}
                  className="absolute inset-0 block"
                >
                  {image}
                </SmartLink>
              ) : (
                image
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
