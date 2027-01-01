import { FeatureCard } from "@/components/projects/feature-card"
import { PairHeading } from "@/components/layout/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { ArrowLink } from "@/components/ui/arrow-link"
import { SmartLink } from "@/components/ui/smart-link"

/** Three small tools, described the way you would to a friend. */
const tools = [
  {
    name: "Medmark",
    blurb: "Moves your Medium posts to Markdown, with one command.",
    kind: "TypeScript",
    href: "https://github.com/brionmario/medmark",
  },
  {
    name: "opencv",
    blurb: "A design-first resume builder for modern professionals.",
    kind: "TypeScript",
    href: "https://github.com/brionmario/opencv",
  },
  {
    name: "Skills",
    blurb: "My personal collection of agent skills.",
    kind: "Agent Skills",
    href: "https://github.com/brionmario/skills",
  },
]

export function Building() {
  return (
    <section className="shell pt-[var(--space-section)]">
      <PairHeading
        title="What I’m building."
        sub="Open-source tools, mostly about signing in."
        action={<ArrowLink href="/projects">See all projects</ArrowLink>}
      />

      <Reveal className="mt-12">
        <FeatureCard
          heading="h3"
          description="An open-source identity stack for people, AI agents and workloads. You put sign-in flows together from small pieces, then use the SDK for your platform."
        >
          <p className="m-0">JavaScript, iOS, Android and Flutter</p>
        </FeatureCard>
      </Reveal>

      <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-7">
        {tools.map((tool) => (
          <SmartLink
            key={tool.name}
            href={tool.href}
            className="flex flex-col gap-3 rounded-lg bg-card p-8"
          >
            <h3 className="m-0 text-2xl leading-[1.3] font-medium">
              {tool.name}
            </h3>
            <p className="m-0 text-muted-foreground">{tool.blurb}</p>
            <p className="mt-auto mb-0 pt-3 text-[17px] text-muted-foreground">
              {tool.kind}
            </p>
          </SmartLink>
        ))}
      </div>
    </section>
  )
}
