import type { ReactNode } from "react"

import { PageHeader } from "@/components/layout/section-heading"

export interface LegalSection {
  heading: string
  /** Paragraphs of prose. */
  body?: string[]
  /** Optional bulleted list rendered after the prose. */
  bullets?: string[]
  /** Optional closing paragraph, for prose that needs links. */
  note?: ReactNode
}

interface LegalDocumentProps {
  title: string
  lede: string
  /** Human-readable date, e.g. "22 October 2026". */
  updated: string
  sections: LegalSection[]
  /** Closing note rendered under the last section. */
  footnote?: ReactNode
}

/**
 * The shared frame for the Privacy Policy and Terms of Service.
 *
 * The two documents differ only in their prose, so they share one layout: the
 * brush title the index pages use, then plain sections set on the same measure
 * as a blog post, because long legal copy is still something to read.
 */
export function LegalDocument({
  title,
  lede,
  updated,
  sections,
  footnote,
}: LegalDocumentProps) {
  return (
    <>
      <PageHeader title={title} lede={lede} />

      <section className="shell pt-12 pb-[var(--space-section)]">
        <div className="max-w-[760px]">
          <p className="m-0 text-muted-foreground">Last updated {updated}</p>

          {sections.map((section) => (
            <article key={section.heading} className="space-y-5 pt-14">
              <h2 className="item-title">{section.heading}</h2>
              {section.body?.map((paragraph) => (
                <p key={paragraph} className="text-pretty">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-3 pl-7 marker:text-primary">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="pl-1.5 text-pretty">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
              {section.note && <p className="text-pretty">{section.note}</p>}
            </article>
          ))}

          {footnote && (
            <p className="mt-14 mb-0 border-t border-border pt-8 text-pretty">
              {footnote}
            </p>
          )}
        </div>
      </section>
    </>
  )
}
