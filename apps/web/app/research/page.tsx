import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { publications } from "@/lib/data/publications"
import { PageHeader } from "@/components/layout/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { MetaChip } from "@/components/ui/meta-row"

export const metadata: Metadata = {
  title: "Research",
  description: "Peer-reviewed research in XR and IoT medical systems.",
}

export default function ResearchPage() {
  return (
    <>
      <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pt-[var(--space-block)] pb-[var(--space-block)]">
        <PageHeader
          eyebrow="Index / Peer reviewed"
          title="Research"
          lede="Two published papers, from before identity took over. Both full texts are hosted here."
        />
      </section>

      {/*
        A paper is a long abstract, not a card. Each entry runs as a
        bibliographic record — publisher, year and place hold a left rail while
        the title and abstract take the measure — so the page reads like a
        bibliography rather than a feed.
      */}
      <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pb-[var(--space-section)]">
        <div className="border-t border-border">
          {publications.map((publication, index) => (
            <Reveal key={publication.id} delay={index * 55}>
              <article className="group grid grid-cols-1 gap-x-14 gap-y-6 border-b border-border py-14 md:grid-cols-[220px_minmax(0,1fr)]">
                <div>
                  <MetaChip>{publication.publisher}</MetaChip>
                  <p className="meta mt-4 text-muted-foreground">
                    {publication.year}
                  </p>
                  {publication.location && (
                    <p className="meta mt-1 text-muted-foreground">
                      {publication.location}
                    </p>
                  )}
                </div>

                <div className="min-w-0">
                  <h2 className="m-0 max-w-[820px] text-[clamp(1.5rem,2.8vw,2.125rem)] leading-[1.25] font-medium tracking-[-0.005em] text-pretty">
                    <Link
                      href={`/research/${publication.id}`}
                      className="transition-colors group-hover:text-primary"
                    >
                      {publication.title}
                    </Link>
                  </h2>
                  <p className="meta mt-4 text-muted-foreground">
                    {publication.conference}
                  </p>
                  <p className="mt-6 max-w-[760px] text-[17px] leading-[1.65] text-pretty text-muted-foreground">
                    {publication.abstract}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2.5">
                    {publication.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="meta border border-border px-3.5 py-1.5 text-muted-foreground"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[17px] font-medium">
                    <Link
                      href={`/research/${publication.id}`}
                      className="inline-flex items-center gap-2 border-b-2 border-primary pb-0.5"
                    >
                      Read the paper
                      <ArrowRight className="size-4 shrink-0" aria-hidden />
                    </Link>
                    {publication.pdf && (
                      <a
                        href={publication.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        Full text (PDF)
                      </a>
                    )}
                    <a
                      href={publication.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      View on {publication.publisher}
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
