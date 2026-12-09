import type { Metadata } from "next"

import {
  SHELF_BLURBS,
  shelvedProjects,
  type Shelf,
} from "@/lib/project-shelves"
import { PageHeader } from "@/components/layout/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { ShelfRow } from "@/components/projects/shelf-row"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Identity, security and developer tooling. Mostly the unglamorous plumbing that other people's logins depend on.",
}

export default function ProjectsPage() {
  const shelves = shelvedProjects()
  const total = shelves.reduce((sum, group) => sum + group.entries.length, 0)

  return (
    <>
      <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pt-[var(--space-block)] pb-[var(--space-block)]">
        <PageHeader
          eyebrow="Index / Open source"
          title="Projects"
          lede="Identity, security and developer tooling, filed by what the thing is for rather than by the order GitHub returns it in."
          aside={`${total} projects across ${shelves.length} shelves`}
        />
      </section>

      <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pb-[var(--space-section)]">
        {shelves.map((group) => (
          <div key={group.shelf} className="pt-[var(--space-block)] first:pt-0">
            {/* The shelf head says what the shelf is in one line, so the
                grouping never needs explaining further down. */}
            <div className="mb-8 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-b border-border pb-6">
              <h2 className="section-title m-0">{group.shelf}</h2>
              <span className="meta text-muted-foreground">
                {group.entries.length}
              </span>
              <span className="meta ml-auto text-muted-foreground">
                {SHELF_BLURBS[group.shelf as Shelf]}
              </span>
            </div>

            {group.entries.map((entry, index) => (
              <Reveal key={entry.lead.id} delay={Math.min(index, 5) * 55}>
                <ShelfRow entry={entry} />
              </Reveal>
            ))}
          </div>
        ))}
      </section>
    </>
  )
}
