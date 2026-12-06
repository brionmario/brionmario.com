import { ArrowRight } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

import { getAllBlogPosts } from "@/lib/blog-local"
import { communityEngagements } from "@/lib/data/community"
import { projects, type Project } from "@/lib/data/projects"
import { publications } from "@/lib/data/publications"
import { Reveal } from "@/components/motion/reveal"

/**
 * Lately — one thing from each of the three things Brion actually does.
 *
 * Deliberately not an index. The blog, projects and community pages are the
 * indexes; reprinting the first rows of all three on the home page is what
 * made it read as a template. Instead this is three full-bleed bands: the
 * image runs off the page edge and the text sits in the opposite gutter,
 * sides alternating, so scrolling past them feels like three rooms rather
 * than three rows.
 *
 * Everything here is the newest real item of its kind, picked at build time —
 * there is no curated list to keep in sync with the pages it points at.
 */

const GRID = "grid grid-cols-1 items-center gap-y-10 md:gap-y-0"

interface BandProps {
  kind: string
  title: string
  blurb?: string
  meta: string
  action: string
  href: string
  /** Cover on the left rather than the right. */
  flip?: boolean
  cover: ReactNode
}

function Band({
  kind,
  title,
  blurb,
  meta,
  action,
  href,
  flip = false,
  cover,
}: BandProps) {
  return (
    <Link
      href={href}
      className={cn(
        GRID,
        // The narrow column is whichever side holds the words: the
        // photograph is the thing worth the extra width.
        flip ? "md:grid-cols-[1.1fr_0.9fr]" : "md:grid-cols-[0.9fr_1.1fr]",
        "group"
      )}
    >
      {/* Text first in the DOM so it is read before the picture, then moved
          to the far side on wide screens when the band is flipped. */}
      <div
        className={cn(
          "px-[var(--gutter)]",
          flip ? "md:order-2 md:pl-[7vw]" : "md:pr-[7vw]"
        )}
      >
        <span aria-hidden className="block h-0.5 w-12 bg-primary" />
        <p className="meta mt-5 font-medium text-primary">{kind}</p>
        <h3 className="m-0 mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.01em] text-pretty transition-colors duration-200 group-hover:text-primary">
          {title}
        </h3>
        {blurb && (
          <p className="lede mt-5 max-w-[440px] text-pretty text-muted-foreground">
            {blurb}
          </p>
        )}
        <span className="meta mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-faint">
          <span>{meta}</span>
          <span className="inline-flex items-center gap-2 text-primary">
            {action}
            <ArrowRight
              aria-hidden
              className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            />
          </span>
        </span>
      </div>

      <div
        className={cn(
          // Stacked, the cover keeps a wide aspect rather than a tall minimum:
          // object-cover on a 375px-wide portrait box crops a landscape
          // banner down to an empty sliver of its middle.
          "relative aspect-[16/10] overflow-hidden bg-card md:aspect-auto md:min-h-[620px]",
          flip && "md:order-1"
        )}
      >
        {cover}
      </div>
    </Link>
  )
}

/** Photographs carry the site's treatment, so a Medium banner and a meetup
 *  photo read as one set rather than two stock sources. */
function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="absolute inset-0 size-full object-cover contrast-[1.05] grayscale transition-[filter] duration-[420ms] ease-out group-hover:contrast-100 group-hover:grayscale-0"
    />
  )
}

export function Lately() {
  const posts = getAllBlogPosts()
  const post = posts[0]
  const talk = newestTalk()
  const repo = leadRepo()

  return (
    <section className="pt-[var(--space-section)]">
      <div className="mx-auto mb-[clamp(56px,7vw,88px)] flex max-w-[1800px] flex-wrap items-baseline justify-between gap-6 px-[var(--gutter)]">
        <h2 className="section-title m-0">Lately</h2>
        <p className="lede m-0 text-faint">
          Three things, one from each thing I do
        </p>
      </div>

      {post && (
        <Reveal>
          <Band
            kind="Wrote"
            title={plainTitle(post.title)}
            blurb={
              post.description ||
              "The newest thing on the blog — thirty-odd more behind it."
            }
            meta={formatMonth(post.date)}
            action="Read it"
            href={`/blog/${post.slug}`}
            cover={
              post.bannerImage ? (
                <Photo src={post.bannerImage} alt="" />
              ) : (
                <TypeCover name={post.title} facts={["Writing"]} />
              )
            }
          />
        </Reveal>
      )}

      <div className="h-[clamp(72px,9vw,120px)]" />

      {repo && (
        <Reveal>
          <Band
            flip
            kind="Building"
            /* The repo's own GitHub description is the headline. There is no
               hand-written line per project, because the lead rotates. */
            title={repo.description}
            meta={`Last pushed ${formatMonth(repo.pushedAt ?? "")}`}
            action="See the repositories"
            href="/projects"
            /* No photograph, because code has not got one. A typeset cover at
               the same weight is honest where a stock laptop picture is not. */
            cover={<TypeCover name={repo.id} facts={repo.tags.slice(0, 3)} />}
          />
        </Reveal>
      )}

      <div className="h-[clamp(72px,9vw,120px)]" />

      {talk && (
        <Reveal>
          <Band
            kind="Spoke"
            title={talk.talk}
            blurb={talk.description}
            meta={`${talk.event} · ${talk.location}`}
            action="Watch it"
            href={`/community/${talk.id}`}
            cover={<Photo src={talk.image!} alt="" />}
          />
        </Reveal>
      )}

      <div className="mx-auto mt-[clamp(64px,8vw,96px)] flex max-w-[1800px] flex-wrap gap-x-10 gap-y-4 px-[var(--gutter)] text-[18px] font-medium">
        <IndexLink href="/blog" label={`${posts.length} posts`} />
        <IndexLink href="/projects" label={`${projects.length} repositories`} />
        <IndexLink
          href="/community"
          label={`${communityEngagements.length} talks`}
        />
        <IndexLink href="/research" label={`${publications.length} papers`} />
      </div>
    </section>
  )
}

function IndexLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-muted-foreground transition-colors duration-200 hover:text-foreground"
    >
      {label}
      <ArrowRight
        aria-hidden
        className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
      />
    </Link>
  )
}

/**
 * The stand-in for a photograph. An ember bloom in the corner and the name at
 * display weight, so a band without a picture still carries the same mass as
 * the two that have one.
 */
function TypeCover({ name, facts }: { name: string; facts: string[] }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-end overflow-hidden p-10 sm:p-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [--bloom:0.08] dark:[--bloom:0.16]"
        style={{
          background:
            "radial-gradient(closest-side ellipse at 22% 18%, rgb(255 92 53 / var(--bloom)) 0%, rgb(255 92 53 / 0) 78%)",
        }}
      />
      <p className="relative m-0 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] font-black tracking-[-0.03em]">
        {name}
        <span className="text-primary">.</span>
      </p>
      <p className="meta relative mt-7 flex flex-wrap gap-x-7 gap-y-2 text-muted-foreground">
        {facts.map((fact) => (
          <span key={fact}>{fact}</span>
        ))}
      </p>
    </div>
  )
}

/**
 * The talk band: the most recent engagement photographed on the day.
 *
 * A gallery is what separates a talk someone took pictures of from one that
 * only has a promotional poster — and a poster makes a poor band, because it
 * sets the talk's own title inside the image next to the title beside it.
 * Every entry carrying a gallery has a real photograph for its cover.
 *
 * `monthYear` is a display string and usually just a year, so equal years fall
 * back to the order of the source array, which groups by kind. Sorting a copy
 * keeps `communityEngagements` itself in the order the Community page needs.
 */
function newestTalk() {
  return [...communityEngagements]
    .filter((engagement) => engagement.image && engagement.gallery?.length)
    .sort(
      (a, b) =>
        Number.parseInt(b.monthYear, 10) - Number.parseInt(a.monthYear, 10)
    )[0]
}

/**
 * The code band: whatever is genuinely being worked on.
 *
 * Tag a repo `home-highlight` on GitHub and it leads here — the same bargain
 * as `featured-project`, so there is no list in this file to keep in sync.
 * Several may carry it; the most recently pushed wins, so a highlighted set
 * rotates on its own as work moves between them.
 *
 * Untagged, it falls back to the most recently pushed featured repo that is
 * not this website: a site whose lead project is itself says nothing.
 */
function leadRepo() {
  const byPush = (a: Project, b: Project) =>
    (b.pushedAt ?? "").localeCompare(a.pushedAt ?? "")

  const highlighted = projects.filter((project) => project.highlight)
  if (highlighted.length > 0) return [...highlighted].sort(byPush)[0]

  return [...projects]
    .filter((project) => project.featured && project.id !== "brionmario.com")
    .sort(byPush)[0]
}

/**
 * Post titles come from Medium front matter, where inline code keeps its
 * backticks — "Introducing `Medmark`". At 44px a stray backtick reads as a
 * rendering fault, so the fences come off. (The blog index still shows them;
 * that is older than this section.)
 */
function plainTitle(title: string): string {
  return title.replace(/`/g, "")
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

function formatMonth(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}
