import { ArrowDown } from "lucide-react"
import Image from "next/image"

export function HeroImmersive() {
  return (
    /*
     * The hero was a centred stack: headline, line of copy, portrait, all on
     * one axis inside the 1240px column. It is now composed rather than
     * stacked — the type is set flush to the viewport edge and staggered, the
     * portrait is anchored bottom-right and runs *behind* the second word, and
     * the supporting copy is pinned to the bottom rail instead of floating
     * under the title. The overlap is the point: nothing on the old page
     * crossed anything else, which is what made it read as assembled.
     */
    <section className="relative isolate flex min-h-[calc(100vh-76px)] flex-col overflow-clip pt-6 pb-7 sm:pt-10">
      {/*
        Portrait, bottom-right and large enough to be an element of the
        composition rather than an illustration under the headline. Grayscale
        and blended into the canvas, faded out at the bottom so it sits in the
        page instead of on it.

        The width is load-bearing: it has to put the head *above* the headline
        so the two lines cross the shoulder and the chest. Shrink it and the
        second line runs straight through his face.
      */}
      <div className="pointer-events-none absolute right-[-14%] bottom-0 z-0 w-[86vw] max-w-[680px] [mask-image:linear-gradient(to_bottom,black_58%,transparent_100%)] mix-blend-multiply grayscale [-webkit-mask-image:linear-gradient(to_bottom,black_58%,transparent_100%)] sm:right-[-6%] sm:w-[74vw] lg:right-[-3%] lg:w-[58vw] dark:mix-blend-lighten">
        <Image
          src="/images/people/brion-headshot.png"
          alt="Brion Mario"
          width={542}
          height={586}
          priority
          className="block h-auto w-full"
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-center px-[5vw] sm:px-[4vw]">
        {/*
          Two words, one flush left and one pushed in. A person setting this by
          hand offsets the second line; a grid centres both.
        */}
        <h1 className="brush m-0 text-[clamp(3.4rem,15.5vw,12.5rem)] leading-[0.84]">
          <span className="block">Frontend</span>
          <span className="block pl-[6vw] sm:pl-[9vw]">Engineer</span>
        </h1>
      </div>

      {/* Bottom rail — the facts, held apart at the two edges of the page. */}
      <div className="relative z-10 flex items-end justify-between gap-6 px-[5vw] sm:px-[4vw]">
        <p className="max-w-[26ch] text-[16px] leading-[1.45] text-muted-foreground sm:max-w-none sm:text-[18px] sm:leading-[normal]">
          Currently at{" "}
          <a
            href="https://wso2.com"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b-2 border-primary font-bold text-foreground"
          >
            WSO2
          </a>{" "}
          — building interfaces that matter.
        </p>

        <div className="eyebrow-sm flex shrink-0 animate-[bm-scrollhint_2.2s_ease-in-out_infinite] flex-col items-center gap-2 text-faint motion-reduce:animate-none">
          <span className="hidden sm:inline">Scroll</span>
          <ArrowDown className="size-4" aria-hidden />
        </div>
      </div>
    </section>
  )
}
