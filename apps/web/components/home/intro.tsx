import Image from "next/image"

import { ArrowLink } from "@/components/ui/arrow-link"

export function Intro() {
  return (
    <section className="shell flex flex-wrap items-center gap-x-[clamp(40px,6vw,96px)] gap-y-12 pt-[var(--space-section)]">
      <figure className="m-0 min-w-0 flex-[1_1_min(100%,320px)]">
        <Image
          src="/images/community/react-delhi-2025-02-talk.jpg"
          alt="Brion Mario speaking into a microphone at React Delhi"
          width={960}
          height={1200}
          sizes="(min-width: 900px) 36vw, 90vw"
          className="aspect-[4/5] w-full rounded-lg object-cover object-[64%_50%]"
        />
        <figcaption className="mt-4 text-[17px] text-muted-foreground">
          At React Delhi, 2025
        </figcaption>
      </figure>

      <div className="min-w-0 flex-[1.35_1_min(100%,420px)]">
        <h2 className="section-title m-0">
          Hi, I&rsquo;m Brion. I build the part of software you&rsquo;re
          supposed to trust.
        </h2>
        <div className="mt-7 mb-10 max-w-[580px] space-y-5 text-[clamp(1.25rem,1.6vw,1.375rem)] leading-[1.55] text-muted-foreground">
          <p>
            Login screens, tokens, sessions, consent. Boring when it works,
            front-page news when it doesn&rsquo;t.
          </p>
          <p>
            I&rsquo;m a Technical Lead at Choreo Labs in Colombo, Sri Lanka. I
            write about what I learn, and I speak about it at meetups.
          </p>
        </div>
        <ArrowLink href="/about">More about me</ArrowLink>
      </div>
    </section>
  )
}
