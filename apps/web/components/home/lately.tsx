import { getAllBlogPosts } from "@/lib/blog-local"
import { communityEngagements } from "@/lib/data/community"
import { projects, type Project } from "@/lib/data/projects"
import { LatelyBands, type BandItem } from "@/components/home/lately-bands"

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

/**
 * Photographs take their colour as the band scrolls in, so a Medium banner and
 * a meetup photo still read as one set on the way up and arrive as themselves.
 * Colour is the resting state — the drained start lives in `.band-armed`, which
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
  const post = getAllBlogPosts()[0]
  const talk = newestTalk()
  const repo = leadRepo()

  const items: BandItem[] = []

  if (post) {
    items.push({
      key: "wrote",
      kind: "Wrote",
      title: plainTitle(post.title),
      blurb:
        post.description ||
        "The newest thing on the blog — thirty-odd more behind it.",
      meta: formatMonth(post.date),
      action: "Read it",
      href: `/blog/${post.slug}`,
      cover: post.bannerImage ? (
        <Photo src={post.bannerImage} alt="" />
      ) : (
        <TypeCover name={post.title} facts={["Writing"]} />
      ),
    })
  }

  if (repo) {
    items.push({
      key: "building",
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
    })
  }

  if (talk) {
    items.push({
      key: "spoke",
      kind: "Spoke",
      title: talk.talk,
      blurb: talk.description,
      meta: `${talk.event} · ${talk.location}`,
      action: "Watch it",
      href: `/community/${talk.id}`,
      cover: <Photo src={talk.image!} alt="" />,
    })
  }

  /*
   * No heading and no standfirst. The manifesto above ends on a full screen of
   * air, which separates the two far better than a 40px word did; the section
   * now opens on the first accent rule.
   */
  return (
    <section className="pt-[var(--space-section)]">
      <LatelyBands items={items} />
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
