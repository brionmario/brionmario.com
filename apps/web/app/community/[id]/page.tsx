import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"

import { TalkPlayer } from "@/components/community/talk-player"
import { BackLink } from "@/components/layout/section-heading"
import { ActionLink } from "@/components/ui/action-link"
import { SmartLink } from "@/components/ui/smart-link"
import {
  communityEngagements,
  type EngagementPhoto,
} from "@/lib/data/community"
import { fullLocation } from "@/lib/format"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return communityEngagements.map((engagement) => ({ id: engagement.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const engagement = communityEngagements.find(
    (candidate) => candidate.id === id
  )
  if (!engagement) return {}

  return { title: engagement.talk, description: engagement.description }
}

export default async function CommunityDetailPage({ params }: Props) {
  const { id } = await params
  const engagement = communityEngagements.find(
    (candidate) => candidate.id === id
  )
  if (!engagement) notFound()

  const facts = [
    { key: "Event", value: engagement.event },
    { key: "Type", value: engagement.type },
    { key: "Where", value: fullLocation(engagement.location) },
    { key: "When", value: engagement.monthYear },
  ]
  const action = engagement.slides
    ? { href: engagement.slides, label: "Grab the slides" }
    : { href: engagement.url, label: engagement.linkLabel }
  // Only worth a second link when it points somewhere the button doesn't.
  const elsewhere = engagement.url !== action.href

  // The recording leads if there is one, otherwise the first photo does.
  const gallery = engagement.gallery ?? []
  const lead = engagement.videoId ? undefined : gallery[0]
  const photos = lead ? gallery.slice(1) : gallery

  return (
    <div className="pb-[var(--space-section)]">
      <section className="shell pt-[var(--space-top)]">
        <BackLink href="/community">All talks</BackLink>
        <h1 className="detail-title mt-8 mb-0">{engagement.talk}</h1>
        <p className="lede mt-5 mb-0">
          {engagement.event.endsWith(engagement.monthYear)
            ? engagement.event
            : `${engagement.event}, ${engagement.monthYear}`}
        </p>

        {engagement.videoId && (
          <div className="relative mt-12 aspect-video overflow-hidden rounded-lg bg-black">
            <TalkPlayer engagement={engagement} />
          </div>
        )}
        {lead && (
          <div className="mt-12">
            <Photo photo={lead} fallbackAspect={2} wide priority />
          </div>
        )}
      </section>

      <section className="shell flex flex-wrap gap-x-[clamp(48px,7vw,112px)] gap-y-12 pt-[clamp(56px,6vw,88px)]">
        <div className="min-w-0 flex-[2_1_min(100%,440px)]">
          <p className="m-0 text-[clamp(1.4375rem,1.9vw,1.6875rem)] leading-[1.5] text-pretty">
            {engagement.description}
          </p>
          {engagement.body.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-6 mb-0 text-[21px] leading-[1.7] text-pretty text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
          <ActionLink href={action.href} variant="solid" className="mt-10">
            {action.label}
          </ActionLink>
        </div>

        <dl className="m-0 flex-[1_1_min(100%,280px)] self-start border-b border-border">
          {facts.map((fact) => (
            <Fact key={fact.key} name={fact.key}>
              {fact.value}
            </Fact>
          ))}
          {elsewhere && (
            <Fact name="Elsewhere">
              <SmartLink
                href={engagement.url}
                className="text-link font-medium"
              >
                {engagement.linkLabel}
              </SmartLink>
            </Fact>
          )}
        </dl>
      </section>

      {photos.length > 0 && (
        <section className="shell grid grid-cols-1 gap-7 pt-[clamp(56px,6vw,88px)] md:grid-cols-2">
          {photos.map((photo, index) => {
            // A photo that declares its own aspect cannot be cropped without
            // losing the content, so it gets a full row. So does the last one
            // when it would otherwise sit beside a gap.
            const wide =
              photo.aspect !== undefined ||
              (index === photos.length - 1 &&
                photos.filter((item) => item.aspect === undefined).length %
                  2 ===
                  1)
            return (
              <div key={photo.url} className={wide ? "md:col-span-2" : ""}>
                <Photo
                  photo={photo}
                  fallbackAspect={wide ? 3 / 2 : 4 / 3}
                  wide={wide}
                />
              </div>
            )
          })}
        </section>
      )}
    </div>
  )
}

function Fact({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="border-t border-border py-[18px]">
      <dt className="text-[17px] text-muted-foreground">{name}</dt>
      <dd className="mt-0.5 mb-0 ml-0 text-[20px]">{children}</dd>
    </div>
  )
}

function Photo({
  photo,
  fallbackAspect,
  wide,
  priority,
}: {
  photo: EngagementPhoto
  fallbackAspect: number
  wide?: boolean
  priority?: boolean
}) {
  return (
    <div
      className="relative overflow-hidden rounded-lg bg-card"
      style={{ aspectRatio: photo.aspect ?? fallbackAspect }}
    >
      <Image
        src={photo.url}
        alt={photo.alt}
        fill
        priority={priority}
        sizes={
          wide
            ? "(min-width: 1800px) 1512px, 90vw"
            : "(min-width: 768px) 40vw, 90vw"
        }
        className="object-cover"
      />
    </div>
  )
}
