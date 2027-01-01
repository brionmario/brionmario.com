import type { Metadata } from "next"
import type { ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

import { FlipProvider, PauseButton } from "@/components/about/flip-photo"
import { PhotoGrid } from "@/components/about/photo-grid"
import { Portrait } from "@/components/about/portrait"
import { Travels } from "@/components/about/travels"
import { PairHeading, SplitSection } from "@/components/layout/section-heading"
import { SmartLink } from "@/components/ui/smart-link"
import {
  education,
  experience,
  honors,
  visitedCountries,
  type ExperienceRole,
} from "@/lib/data/about"
import { yearsOfExperience } from "@/lib/experience"
import { instagramAccounts } from "@/lib/data/instagram"

/** Rebuilt once a day, so the years of experience tick over without a deploy. */
export const revalidate = 86400

export function generateMetadata(): Metadata {
  return {
    title: "About",
    description: `Fullstack engineer, ${yearsOfExperience()}+ years, most of it in identity and access management. Based in Colombo, Sri Lanka.`,
  }
}

export default function AboutPage() {
  // Most recent trip first.
  const countries = [...visitedCountries].sort((a, b) =>
    lastVisit(b.visits).localeCompare(lastVisit(a.visits))
  )

  return (
    <FlipProvider>
      <section className="shell flex flex-wrap items-center gap-x-[clamp(40px,6vw,96px)] gap-y-12 pt-[var(--space-top)] pb-[clamp(72px,8vw,120px)]">
        <div className="min-w-0 flex-[1.35_1_min(100%,420px)]">
          <h1 className="brush page-title m-0">About</h1>
          <p className="mt-9 mb-0 text-[clamp(1.5rem,2.3vw,2.05rem)] leading-[1.42] tracking-[-0.01em] text-pretty">
            I&rsquo;m a fullstack engineer with {yearsOfExperience()}+ years
            building scalable, fast and secure software, most of it in identity
            and access management.
          </p>
          <p className="mt-7 mb-0 max-w-[600px] text-[21px] leading-[1.65] text-pretty text-muted-foreground">
            Today I lead frontend work at Choreo Labs (formerly WSO2) on
            Asgardeo and Choreo Identity Server, where security engineering
            meets developer experience.
          </p>
        </div>
        <Portrait className="m-0 min-w-0 flex-[1_1_min(100%,320px)] lg:order-first" />
      </section>

      <SplitSection
        title="Work"
        blurb="A couple of very different jobs in London, then software."
      >
        {experience.map((entry) => (
          <Group
            key={entry.id}
            logo={entry.logoUrl}
            formerly={entry.formerly}
            title={
              entry.location.endsWith("London")
                ? `${entry.company}, London`
                : entry.company
            }
          >
            <Roles roles={entry.roles} />
          </Group>
        ))}
      </SplitSection>

      <SplitSection title="Education">
        {education.map((entry) => (
          <Group
            key={entry.id}
            title={entry.institution}
            logo={entry.logoUrl}
            logoFills={entry.logoFills}
          >
            <Line
              label={[entry.degree, entry.honor].filter(Boolean).join(", ")}
              note={entry.period}
            />
          </Group>
        ))}
      </SplitSection>

      <SplitSection
        title="Awards"
        blurb="A small pile of hackathon and award silverware."
      >
        <div className="-mt-[22px] [&>div:first-child]:border-t-0">
          {honors
            .filter((honor) => !honor.hidden)
            .map((honor) => (
              <Row
                key={honor.id}
                title={honor.title}
                detail={honor.issuer}
                note={honor.date.slice(-4)}
              />
            ))}
        </div>
      </SplitSection>

      <section className="shell">
        <div className="border-t border-border pt-[clamp(72px,8vw,112px)]">
          <PairHeading
            title="Off the clock."
            sub="Usually behind a camera, or eating my way through a city."
          />
          <PhotoGrid />
          <div className="mt-9 flex flex-wrap gap-x-12 gap-y-4">
            {instagramAccounts.map((account) => (
              <span key={account.handle}>
                <span className="text-muted-foreground">{account.label}</span>{" "}
                <SmartLink href={account.url} className="text-link font-medium">
                  {account.handle}
                </SmartLink>
              </span>
            ))}
            <PauseButton className="sm:ml-auto" />
          </div>
        </div>
      </section>

      <Travels countries={countries} />
    </FlipProvider>
  )
}

/** The latest year in a list like `["2019", "2025"]` or `["2013 to 2015"]`. */
function lastVisit(visits: string[]): string {
  return (visits.join(" ").match(/\d{4}/g) ?? []).sort().at(-1) ?? ""
}

function Group({
  title,
  logo,
  logoFills,
  formerly,
  children,
}: {
  title: string
  logo?: string
  logoFills?: boolean
  formerly?: string
  children: ReactNode
}) {
  return (
    <div className="mt-9 first:mt-0">
      <h3 className="item-title mt-0 mb-2 flex items-center gap-4">
        {logo && (
          // White in both themes: the Choreo Labs mark is navy, and the
          // Zone24x7 file has a white ground of its own.
          <span
            className={cn(
              "flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border",
              !logoFills && "bg-white p-[7px]"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logo}
              alt=""
              width={30}
              height={30}
              className="size-full object-contain"
            />
          </span>
        )}
        <span>
          {title}
          {formerly && (
            <span className="font-normal text-muted-foreground">
              {" "}
              (formerly {formerly})
            </span>
          )}
        </span>
      </h3>
      {/* Under the name rather than the logo: 44px of tile and a 16px gap. */}
      <div className={cn(logo && "pl-[60px]")}>{children}</div>
    </div>
  )
}

/**
 * The jobs held at one company, newest first. More than one makes a timeline:
 * a rail runs down from the middle of the logo, with a dot level with each
 * title, and the current job's dot filled in.
 */
function Roles({ roles }: { roles: ExperienceRole[] }) {
  const timeline = roles.length > 1

  return (
    <ol className="m-0 list-none p-0">
      {roles.map((role, index) => (
        <li key={role.title} className="relative m-0">
          {timeline && (
            <span aria-hidden className="absolute inset-y-0 -left-[38px]">
              <span
                className={cn(
                  "absolute -left-px w-0.5 bg-muted-foreground/35",
                  // The first reaches up over the heading's margin.
                  index === 0 ? "-top-2" : "top-0",
                  index === roles.length - 1 ? "h-[27px]" : "bottom-0"
                )}
              />
              <span
                className={cn(
                  "absolute top-[27px] size-[13px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2",
                  role.isCurrent
                    ? "border-primary bg-primary ring-4 ring-primary/20"
                    : "border-muted-foreground bg-background"
                )}
              />
            </span>
          )}
          <Line
            label={role.title}
            note={role.period}
            current={role.isCurrent}
          />
        </li>
      ))}
    </ol>
  )
}

function Line({
  label,
  note,
  current,
}: {
  label: string
  note: string
  current?: boolean
}) {
  return (
    <div className="flex flex-wrap justify-between gap-x-8 gap-y-0.5 py-2.5">
      <span className="text-[21px]">{label}</span>
      <span className={current ? "text-primary" : "text-muted-foreground"}>
        {note}
      </span>
    </div>
  )
}

function Row({
  title,
  detail,
  note,
}: {
  title: string
  detail?: string
  note: string
}) {
  return (
    <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-border py-[22px]">
      <div className="max-w-[540px] flex-[1_1_min(100%,240px)]">
        <span className="block text-[21px] leading-[1.4]">{title}</span>
        {detail && (
          <span className="block text-muted-foreground">{detail}</span>
        )}
      </div>
      <span className="text-muted-foreground">{note}</span>
    </div>
  )
}
