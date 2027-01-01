import type { Metadata } from "next"

import { PageHeader, SplitSection } from "@/components/layout/section-heading"
import { FeatureCard } from "@/components/projects/feature-card"
import { ShelfRow } from "@/components/projects/shelf-row"
import { SmartLink } from "@/components/ui/smart-link"
import {
  SHELF_BLURBS,
  shelvedProjects,
  siblingLabel,
  type Shelf,
} from "@/lib/project-shelves"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Identity, security and developer tooling. Mostly the unglamorous plumbing that other people's logins depend on.",
}

/** The order on the page. ThunderID leads above it, in its own card. */
const ORDER: Array<{ shelf: Shelf; title: string }> = [
  { shelf: "Apps", title: "Apps" },
  { shelf: "Developer tools", title: "Developer tools" },
  { shelf: "Identity & access", title: "More identity work" },
  { shelf: "Starters & boilerplates", title: "Starters" },
  { shelf: "This site", title: "This site" },
]

export default function ProjectsPage() {
  const shelves = shelvedProjects()
  const thunder = shelves
    .flatMap((group) => group.entries)
    .find((entry) => entry.name === "ThunderID")

  return (
    <>
      <PageHeader
        title="Projects"
        lede="Identity, security and developer tooling, sorted by what each thing is for."
      />

      <section className="shell pt-14 pb-[clamp(56px,6vw,88px)]">
        <FeatureCard
          heading="h2"
          description="An open-source identity stack, written in Go, for people, AI agents and workloads. You put sign-in flows together from small pieces, then use the SDK for your platform."
        >
          {thunder && (
            <div className="flex flex-wrap gap-2.5">
              {thunder.siblings.map((sibling) => (
                <SmartLink
                  key={sibling.id}
                  href={sibling.upstream?.url ?? sibling.githubUrl}
                  className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-border-strong px-[18px] text-[17px] font-medium transition-colors duration-200 hover:border-primary"
                >
                  {siblingLabel(sibling)}
                </SmartLink>
              ))}
            </div>
          )}
        </FeatureCard>
      </section>

      {ORDER.map(({ shelf, title }) => {
        const entries = shelves
          .find((group) => group.shelf === shelf)
          ?.entries.filter((entry) => entry !== thunder)
        if (!entries?.length) return null

        return (
          <SplitSection key={shelf} title={title} blurb={SHELF_BLURBS[shelf]}>
            {entries.map((entry) => (
              <ShelfRow key={entry.lead.id} project={entry.lead} />
            ))}
          </SplitSection>
        )
      })}
      <div className="h-12" />
    </>
  )
}
