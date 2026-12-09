import { getAllBlogPosts } from "@/lib/blog-local"
import { communityEngagements } from "@/lib/data/community"
import { projects, type Project } from "@/lib/data/projects"
import { LatelyBands, type BandItem } from "@/components/home/lately-bands"

/**
 * Lately: one thing from each of the three things Brion actually does.
 *
 * Deliberately not an index. The blog, projects and community pages are the
 * indexes; reprinting the first rows of all three on the home page is what
 * made it read as a template. Instead this is three full-bleed bands: the
 * image runs off the page edge and the text sits in the opposite gutter,
 * sides alternating, so scrolling past them feels like three rooms rather
 * than three rows.
 *
 * The order is fixed (Wrote, Building, Spoke) and the contents are not. Each
 * band is sent a handful of recent candidates and shows one of them, picked on
 * arrival, so a second visit finds a different post, a different repository
 * and a different talk in the same three places.
 *
 * Every candidate is a real item of its kind, gathered at build time. There
 * is no curated list to keep in sync with the pages it points at.
 */

/**
 * How many of each kind are offered to the picker.
 *
 * The section is called Lately, so the window has to stay short: deep enough
 * that a reload is unlikely to repeat itself, shallow enough that nothing
 * five years old surfaces as news.
 */
const CANDIDATES = 6

/**
 * Photographs take their colour as the band scrolls in, so a Medium banner and
 * a meetup photo still read as one set on the way up and arrive as themselves.
 * Colour is the resting state: the drained start lives in `.band-armed`, which
 * only exists once script has armed the band.
 */
function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="band-photo absolute inset-0 size-full object-cover"
    />
  )
}

export function Lately() {
  const groups = [
    recentPosts().map<BandItem>((post) => ({
      key: `wrote-${post.slug}`,
      kind: "Wrote",
      title: plainTitle(post.title),
      blurb:
        post.description ||
        "The newest thing on the blog, with thirty-odd more behind it.",
      meta: formatMonth(post.date),
      action: "Read it",
      href: `/blog/${post.slug}`,
      cover: post.bannerImage ? (
        <Photo src={post.bannerImage} alt="" />
      ) : (
        <TypeCover name={plainTitle(post.title)} facts={["Writing"]} />
      ),
    })),

    leadRepos().map<BandItem>((repo) => ({
      key: `building-${repo.id}`,
      kind: "Building",
      // The repo's own GitHub description is the headline. There is no
      // hand-written line per project, because the lead rotates.
      title: repo.description,
      meta: `Last pushed ${formatMonth(repo.pushedAt ?? "")}`,
      action: "See the repositories",
      href: "/projects",
      // No photograph, because code has not got one. A typeset cover at the
      // same weight is honest where a stock laptop picture is not.
      cover: <TypeCover name={repo.id} facts={repo.tags.slice(0, 3)} />,
    })),

    recentTalks().map<BandItem>((talk) => ({
      key: `spoke-${talk.id}`,
      kind: "Spoke",
      title: talk.talk,
      blurb: talk.description,
      meta: `${talk.event} · ${talk.location}`,
      action: "Watch it",
      href: `/community/${talk.id}`,
      cover: <Photo src={talk.image!} alt="" />,
    })),
  ].filter((group) => group.length > 0)

  /*
   * No heading and no standfirst. The manifesto above ends on a full screen of
   * air, which separates the two far better than a 40px word did; the section
   * now opens on the first accent rule.
   */
  return (
    <section className="pt-[var(--space-section)]">
      <LatelyBands groups={groups} />
    </section>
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
 * The talk band: the most recent engagements photographed on the day.
 *
 * A gallery is what separates a talk someone took pictures of from one that
 * only has a promotional poster, and a poster makes a poor band, because it
 * sets the talk's own title inside the image next to the title beside it.
 * Every entry carrying a gallery has a real photograph for its cover.
 *
 * `monthYear` is a display string and usually just a year, so equal years fall
 * back to the order of the source array, which groups by kind. Sorting a copy
 * keeps `communityEngagements` itself in the order the Community page needs.
 */
function recentTalks() {
  return [...communityEngagements]
    .filter((engagement) => engagement.image && engagement.gallery?.length)
    .sort(
      (a, b) =>
        Number.parseInt(b.monthYear, 10) - Number.parseInt(a.monthYear, 10)
    )
    .slice(0, CANDIDATES)
}

/** The writing band: the most recent posts, newest first. */
function recentPosts() {
  return getAllBlogPosts().slice(0, CANDIDATES)
}

/**
 * The code band: whatever is genuinely being worked on.
 *
 * Tag repos `home-highlight` on GitHub and they are what appears here: the
 * same bargain as `featured-project`, so there is no list in this file to keep
 * in sync. Tag several and the band rotates between them.
 *
 * Untagged, it falls back to the most recently pushed featured repos that are
 * not this website: a site whose lead project is itself says nothing.
 */
function leadRepos() {
  const byPush = (a: Project, b: Project) =>
    (b.pushedAt ?? "").localeCompare(a.pushedAt ?? "")

  const highlighted = projects.filter((project) => project.highlight)
  if (highlighted.length > 0) {
    return [...highlighted].sort(byPush).slice(0, CANDIDATES)
  }

  return [...projects]
    .filter((project) => project.featured && project.id !== "brionmario.com")
    .sort(byPush)
    .slice(0, CANDIDATES)
}

/**
 * Post titles come from Medium front matter, where inline code keeps its
 * backticks, as in "Introducing `Medmark`". At 44px a stray backtick reads as a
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
