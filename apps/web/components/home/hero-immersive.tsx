import { ArrowDown } from "lucide-react"
import Image from "next/image"

export function HeroImmersive() {
  return (
    <section className="relative flex min-h-[calc(100vh-76px)] flex-col items-center px-6 pt-14">
      <h1 className="brush m-0 text-center text-[clamp(3.5rem,14vw,9rem)]">
        Frontend
        <br />
        Engineer
      </h1>

      {/*
        leading-[normal] rather than text-lg's paired 28px, matching the design.
        The gap is the Choreo Labs clear-space rule: at least the height of the
        wordmark's C on every side, which is ~14px at this lockup size.
      */}
      <p className="mt-[26px] flex flex-wrap items-center justify-center gap-x-[14px] text-center text-[18px] leading-[normal] text-muted-foreground">
        <span>Currently at</span>
        <a
          href="https://choreolabs.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Choreo Labs"
          className="inline-flex shrink-0"
        >
          {/*
            The supplied lockups, not one recoloured: the white version carries
            thinner strokes to hold up on a dark ground. next/image would need
            dangerouslyAllowSVG, and these are fixed-size local files.
          */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/companies/choreo-labs-horizontal-navy.svg"
            alt="Choreo Labs"
            width={129}
            height={24}
            className="block h-6 w-auto dark:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/companies/choreo-labs-horizontal-white.svg"
            alt=""
            aria-hidden="true"
            width={130}
            height={24}
            className="hidden h-6 w-auto dark:block"
          />
        </a>
        {/* No leading punctuation: the gap above is the lockup's clear-space
            rule, so a comma here would float 14px off the wordmark. */}
        <span>where I build interfaces that matter.</span>
      </p>

      {/* Grayscale portrait blended into the canvas and faded out at the bottom. */}
      <div className="relative mt-10 w-[400px] max-w-[86vw] [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)] mix-blend-multiply grayscale [-webkit-mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)] dark:mix-blend-lighten">
        <Image
          src="/images/people/brion-headshot.png"
          alt="Brion Mario"
          width={542}
          height={586}
          priority
          className="block h-auto w-full"
        />
      </div>

      <div className="eyebrow-sm absolute inset-x-0 bottom-[26px] flex animate-[bm-scrollhint_2.2s_ease-in-out_infinite] flex-col items-center gap-2 text-faint motion-reduce:animate-none">
        <span>Scroll</span>
        <ArrowDown className="size-4" aria-hidden />
      </div>
    </section>
  )
}
