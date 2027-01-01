import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { PageHeader } from "@/components/layout/section-heading"
import { ActionLink } from "@/components/ui/action-link"
import {
  communityEngagements,
  engagementGroups,
  featuredEngagement,
  type CommunityEngagement,
} from "@/lib/data/community"
import { cityOf, countWord } from "@/lib/format"

export const metadata: Metadata = {
  title: "Community",
  description:
    "Talks, workshops and judging panels, mostly on identity, security and frontend engineering.",
}

/** "React Delhi Meetup #9, Delhi, 2025" */
function whereAndWhen(engagement: CommunityEngagement): string {
  const { event, location, monthYear } = engagement
  // Some events carry their year in the name already.
  const parts = event.endsWith(monthYear)
    ? [event, cityOf(location)]
    : [event, cityOf(location), monthYear]
  return parts.join(", ")
}

export default function CommunityPage() {
  const featuredPhoto = featuredEngagement.gallery?.[0]

  return (
    <>
      <PageHeader
        title="On stage"
        lede={`${countWord(communityEngagements.length)} talks, workshops and panels so far. Mostly identity, security and front-end engineering.`}
      />

      <section className="shell pt-14">
        <Link href={`/community/${featuredEngagement.id}`} className="block">
          {featuredPhoto && (
            <Image
              src={featuredPhoto.url}
              alt={featuredPhoto.alt}
              width={1600}
              height={800}
              priority
              sizes="(min-width: 1800px) 1512px, 90vw"
              className="aspect-[3/2] w-full rounded-lg object-cover object-[50%_60%] md:aspect-[2/1]"
            />
          )}
          <div className="mt-7 flex flex-wrap gap-x-16 gap-y-3">
            <div className="flex-[1_1_min(100%,400px)]">
              <p className="m-0 text-muted-foreground">
                {whereAndWhen(featuredEngagement)}
              </p>
              <h2 className="section-title mt-1.5 mb-0">
                {featuredEngagement.talk}
              </h2>
            </div>
            <p className="m-0 flex-[1_1_min(100%,400px)] text-[21px] leading-[1.55] text-muted-foreground">
              {featuredEngagement.summary}
            </p>
          </div>
        </Link>
      </section>

      {engagementGroups.map((group) => (
        <section key={group.label} className="shell pt-[clamp(72px,8vw,112px)]">
          <h2 className="section-title mt-0 mb-8">{group.label}</h2>
          <div className="border-b border-border">
            {group.items.map((engagement) => (
              <EngagementRow key={engagement.id} engagement={engagement} />
            ))}
          </div>
        </section>
      ))}

      <section className="shell pt-[clamp(72px,8vw,112px)] pb-[var(--space-section)]">
        <div className="meetup-card flex flex-col justify-between gap-10 rounded-lg p-[clamp(32px,4vw,56px)] md:flex-row md:items-center lg:gap-16">
          <div>
            <h2 className="section-title m-0">
              I also help run JavaScript Colombo.
            </h2>
            <p className="mt-4 mb-9 text-[21px] leading-[1.55]">
              It&rsquo;s the community meetup for JavaScript engineers in
              Colombo.
            </p>
            <ActionLink
              href="https://www.javascriptcolombo.com/"
              variant="solid"
              className="bg-white text-[#1b1c20] hover:text-[#1b1c20]"
            >
              Visit JavaScript Colombo
            </ActionLink>
          </div>
          <Image
            src="/images/community/javascript-colombo.svg"
            alt=""
            width={398}
            height={501}
            unoptimized
            className="h-auto w-[clamp(170px,24vw,300px)] shrink-0 max-md:order-first"
          />
        </div>
      </section>
    </>
  )
}

function EngagementRow({ engagement }: { engagement: CommunityEngagement }) {
  return (
    <Link
      href={`/community/${engagement.id}`}
      className="flex flex-wrap justify-between gap-x-12 gap-y-6 border-t border-border py-9"
    >
      <div className="max-w-[580px] flex-[1_1_min(100%,340px)]">
        <p className="m-0 text-muted-foreground">{whereAndWhen(engagement)}</p>
        <h3 className="item-title mt-2 mb-0">{engagement.talk}</h3>
        <p className="mt-3 mb-0 text-muted-foreground">
          {engagement.summary}
          {engagement.videoId && " There’s a video of this one."}
        </p>
      </div>
      {engagement.image && (
        <Image
          src={engagement.image}
          alt=""
          width={520}
          height={390}
          sizes="520px"
          className="aspect-[4/3] w-[260px] self-start rounded-md object-cover"
          style={{ objectPosition: engagement.imagePosition }}
        />
      )}
    </Link>
  )
}
