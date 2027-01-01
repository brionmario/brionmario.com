import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"

import { BackLink } from "@/components/layout/section-heading"
import { CitationBlock } from "@/components/research/citation-block"
import { ActionLink } from "@/components/ui/action-link"
import { SmartLink } from "@/components/ui/smart-link"
import { publications } from "@/lib/data/publications"
import { fullLocation } from "@/lib/format"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return publications.map((publication) => ({ id: publication.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const publication = publications.find((candidate) => candidate.id === id)
  if (!publication) return {}

  return { title: publication.title, description: publication.abstract }
}

export default async function PaperPage({ params }: Props) {
  const { id } = await params
  const publication = publications.find((candidate) => candidate.id === id)
  if (!publication) notFound()

  const venue = [
    publication.conference,
    publication.location && fullLocation(publication.location),
    publication.year,
  ]
    .filter(Boolean)
    .join(", ")
  const keywords = publication.keywords.join(", ")

  return (
    <div className="pb-[var(--space-section)]">
      <section className="shell pt-[var(--space-top)]">
        <BackLink href="/research">All research</BackLink>
        <h1 className="detail-title mt-8 mb-0">{publication.title}</h1>
        <p className="lede mt-5 mb-0 max-w-[860px]">
          {publication.authors}. {venue}.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          {publication.pdf && (
            <ActionLink href={publication.pdf} download variant="solid">
              Download the PDF
            </ActionLink>
          )}
          <ActionLink href={publication.url}>
            Read on {publication.publisher}
          </ActionLink>
        </div>
      </section>

      <section className="shell flex flex-wrap items-start gap-x-[clamp(48px,6vw,96px)] gap-y-14 pt-[clamp(56px,6vw,88px)]">
        <div className="min-w-0 flex-[1.25_1_min(100%,440px)]">
          <h2 className="item-title m-0">Abstract</h2>
          <p className="mt-5 mb-0 text-[21px] leading-[1.7] text-pretty text-muted-foreground">
            {publication.abstract}
          </p>

          <h2 className="item-title mt-14 mb-0">Keywords</h2>
          <p className="mt-4 mb-0 text-[21px] text-muted-foreground">
            {keywords.charAt(0).toUpperCase() + keywords.slice(1)}
          </p>

          <h2 className="item-title mt-14 mb-5">Cite this paper</h2>
          <CitationBlock citation={publication.citation} />
        </div>

        {/* A picture of the first page rather than an embedded viewer: phones
            cannot show an inline PDF, and every browser can open a link. */}
        {publication.pdf && publication.preview && (
          <SmartLink
            href={publication.pdf}
            className="block min-w-0 flex-[1_1_min(100%,340px)]"
          >
            <Image
              src={publication.preview.src}
              alt="First page of the paper"
              width={publication.preview.width}
              height={publication.preview.height}
              sizes="(min-width: 900px) 36vw, 90vw"
              className="h-auto w-full rounded-sm border border-border"
            />
            <span className="mt-4 block text-muted-foreground">
              Open the full text
            </span>
          </SmartLink>
        )}
      </section>
    </div>
  )
}
