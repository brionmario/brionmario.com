import { ArrowRight, ArrowUpRight, Calendar, MapPin, Users } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import {
  communityEngagements,
  engagementGroups,
  featuredEngagement,
  thumbnailUrl,
  type CommunityEngagement,
} from "@/lib/data/community"
import { LiftCard } from "@/components/cards/lift-card"
import { TalkPlayer } from "@/components/community/talk-player"
import { Reveal } from "@/components/motion/reveal"
import { MetaChip, MetaItem, MetaRow } from "@/components/ui/meta-row"

export const metadata: Metadata = {
  title: "Community",
  description:
    "Talks, workshops and judging panels — mostly on identity, security and frontend engineering.",
}

/**
 * Card cover: an explicit photo if the engagement has one, otherwise the talk's
 * video still. Engagements with neither simply render without a cover.
 */
function cover(engagement: CommunityEngagement): string | null {
  return engagement.image ?? thumbnailUrl(engagement)
}

export default function CommunityPage() {
  return (
    <>
      <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pt-[var(--space-block)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1 className="brush m-0 text-[clamp(3.5rem,9vw,8.25rem)]">
            On stage
          </h1>
          <p className="meta max-w-[340px] text-muted-foreground">
            {communityEngagements.length} talks, workshops and panels across
            four countries
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pt-[var(--space-section)]">
        <Reveal>
          <div className="grid grid-cols-1 bg-card md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <div className="relative aspect-video bg-black">
              <TalkPlayer engagement={featuredEngagement} />
            </div>
            <div className="flex flex-col justify-between gap-7 p-9">
              <div>
                <MetaRow className="mb-4">
                  <MetaChip>Featured talk</MetaChip>
                </MetaRow>
                <h2 className="section-title m-0 text-pretty">
                  {featuredEngagement.talk}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-pretty text-muted-foreground">
                  {featuredEngagement.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
                <MetaRow>
                  <MetaItem icon={Users}>{featuredEngagement.event}</MetaItem>
                  <MetaItem icon={MapPin}>
                    {featuredEngagement.location}
                  </MetaItem>
                </MetaRow>
                <Link
                  href={`/community/${featuredEngagement.id}`}
                  className="eyebrow inline-flex items-center gap-2 text-foreground transition-colors hover:text-primary"
                >
                  Event details
                  <ArrowRight className="size-4 shrink-0" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pt-[var(--space-section)] pb-[var(--space-section)]">
        {engagementGroups.map((group) => (
          <div key={group.label} className="pb-11">
            <div className="mb-6 flex items-baseline gap-4 pb-3">
              <h2 className="eyebrow m-0 text-muted-foreground">
                {group.label}
              </h2>
              <span className="eyebrow-sm text-faint">
                {group.items.length}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((engagement, index) => (
                <Reveal key={engagement.id} delay={Math.min(index, 6) * 55}>
                  <LiftCard
                    href={`/community/${engagement.id}`}
                    className="h-full"
                  >
                    {/* Column wrapper so the body grows into what the cover
                        leaves over. Without it the body's h-full resolves to
                        the full card height and the card overflows by exactly
                        the cover's height. */}
                    <div className="flex h-full flex-col">
                      {cover(engagement) && (
                        <div className="relative aspect-[4/3] overflow-hidden">
                          {/* Greyscale is what makes a wall of mismatched event
                              photos read as one set; colour returning on hover
                              is then the clearest possible "this one". */}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={cover(engagement)!}
                            alt=""
                            loading="lazy"
                            className="size-full object-cover contrast-[1.05] grayscale transition-[filter] duration-[420ms] ease-out group-hover:contrast-100 group-hover:grayscale-0"
                          />
                        </div>
                      )}
                      <div className="flex min-h-[280px] flex-1 flex-col justify-between gap-5 p-6">
                        <MetaRow className="justify-between">
                          <MetaChip>{engagement.type}</MetaChip>
                          <MetaItem icon={Calendar}>
                            {engagement.monthYear}
                          </MetaItem>
                        </MetaRow>
                        <div>
                          <h3 className="card-title m-0 text-pretty transition-colors duration-200 group-hover:text-primary">
                            {engagement.talk}
                          </h3>
                          <p className="mt-3 text-sm leading-[1.6] text-pretty text-muted-foreground">
                            {engagement.description}
                          </p>
                        </div>
                        <div className="flex items-end justify-between gap-3">
                          <div className="eyebrow-sm flex flex-col gap-2 text-muted-foreground">
                            <MetaItem icon={Users}>{engagement.event}</MetaItem>
                            <MetaItem icon={MapPin}>
                              {engagement.location}
                            </MetaItem>
                          </div>
                          <ArrowRight
                            aria-hidden
                            className="size-4 shrink-0 text-primary"
                          />
                        </div>
                      </div>
                    </div>
                  </LiftCard>
                </Reveal>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-5 bg-card p-7">
          <div>
            <p className="eyebrow-sm mb-2 text-primary">Organiser</p>
            <h3 className="card-title m-0">JavaScript Colombo</h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-muted-foreground">
              Running the community meetup for JavaScript engineers in Colombo.
            </p>
          </div>
          <a
            href="https://www.javascriptcolombo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow inline-flex items-center gap-2 border border-border-strong px-6 py-3.5 transition-colors hover:border-primary hover:text-foreground"
          >
            javascriptcolombo.com
            <ArrowUpRight className="size-4 shrink-0" aria-hidden />
          </a>
        </div>
      </section>
    </>
  )
}
