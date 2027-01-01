import type { Metadata } from "next"
import Link from "next/link"

import { PageHeader } from "@/components/layout/section-heading"
import { ArrowLink } from "@/components/ui/arrow-link"
import { SmartLink } from "@/components/ui/smart-link"
import { publications } from "@/lib/data/publications"
import { fullLocation } from "@/lib/format"

export const metadata: Metadata = {
  title: "Research",
  description: "Peer-reviewed research in XR and IoT medical systems.",
}

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        title="Research"
        lede="Two published papers, from before identity took over. Both full texts are hosted here."
      />

      <div className="pt-[clamp(56px,6vw,88px)] pb-8">
        {publications.map((publication) => (
          <article key={publication.id} className="shell">
            <div className="flex flex-wrap gap-x-[clamp(40px,6vw,96px)] gap-y-5 border-t border-border py-[clamp(56px,6vw,88px)]">
              <p className="m-0 flex-[1_1_220px] text-muted-foreground">
                {publication.publisher}, {publication.year}
                {publication.location && (
                  <>
                    <br />
                    {fullLocation(publication.location)}
                  </>
                )}
              </p>

              <div className="min-w-0 flex-[3_1_min(100%,460px)]">
                <h2 className="section-title m-0 max-w-[800px]">
                  <Link href={`/research/${publication.id}`}>
                    {publication.title}
                  </Link>
                </h2>
                <p className="mt-6 mb-9 max-w-[700px] text-[21px] leading-[1.65] text-pretty text-muted-foreground">
                  {publication.summary}
                </p>
                <div className="flex flex-wrap items-center gap-x-9 gap-y-6">
                  <ArrowLink href={`/research/${publication.id}`}>
                    Read the paper
                  </ArrowLink>
                  {publication.pdf && (
                    <SmartLink
                      href={publication.pdf}
                      className="text-link font-medium"
                    >
                      Full text (PDF)
                    </SmartLink>
                  )}
                  <SmartLink
                    href={publication.url}
                    className="text-link font-medium"
                  >
                    View on {publication.publisher}
                  </SmartLink>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
