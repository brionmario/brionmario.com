import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Star } from "lucide-react"

export const metadata = { title: "Variant A — Warm editorial" }

const NAV = ["Blog", "Projects", "Community", "Research", "About"]

const FOCUS = [
  {
    tint: "var(--cd-clay)",
    soft: "var(--cd-clay-soft)",
    title: "Identity & access",
    copy: "OAuth 2.1, OIDC, passkeys, consent. The flows every product leans on and nobody wants to think about.",
  },
  {
    tint: "var(--cd-blue)",
    soft: "var(--cd-blue-soft)",
    title: "Developer experience",
    copy: "SDKs, design systems and docs that make the secure path the obvious one — and the fastest one.",
  },
  {
    tint: "var(--cd-green)",
    soft: "var(--cd-green-soft)",
    title: "Open source",
    copy: "Asgardeo, WSO2 Identity Server, ThunderID and a shelf of smaller things built in public.",
  },
]

const WORK = [
  {
    repo: "brionmario/opencv",
    blurb: "Open-source, design-first resume builder for modern professionals.",
    lang: "TypeScript",
    stars: 1,
  },
  {
    repo: "brionmario/brionmario.com",
    blurb: "The source for this site — Next.js, Turborepo, a design system of its own.",
    lang: "TypeScript",
    stars: 3,
  },
  {
    repo: "brionmario/skills",
    blurb: "A personal collection of Agent Skills, versioned and shared.",
    lang: "HTML",
    stars: 0,
  },
  {
    repo: "brionmario/thunderid-samples",
    blurb: "Runnable samples for developers integrating ThunderID.",
    lang: "CSS",
    stars: 0,
  },
]

const WRITING = [
  { date: "Nov 2024", title: "Does Your Company Need a Design System?" },
  { date: "Sep 2023", title: "Changesets is a game changer" },
  { date: "Jul 2022", title: "Branding On Steroids" },
]

export default function VariantA() {
  return (
    <div className="min-h-screen bg-[var(--cd-bg)] text-[var(--cd-ink)]">
      {/* ---- nav ------------------------------------------------------- */}
      <header className="sticky top-0 z-40 border-b border-[var(--cd-line)] bg-[var(--cd-bg)]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-6">
          <Link href="/design" className="cd-display flex items-center gap-2.5 text-[17px] font-semibold">
            <span
              className="grid size-7 place-items-center rounded-[9px] text-[15px] text-white"
              style={{ backgroundColor: "var(--cd-clay)" }}
            >
              ✳
            </span>
            Brion Mario
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <span
                key={item}
                className="cd-display rounded-full px-3.5 py-2 text-[14px] font-medium text-[var(--cd-muted)] transition-colors hover:bg-[var(--cd-surface-2)] hover:text-[var(--cd-ink)]"
              >
                {item}
              </span>
            ))}
          </nav>

          <span className="cd-display rounded-full bg-[var(--cd-ink)] px-4 py-2 text-[14px] font-medium text-[var(--cd-bg)]">
            Get in touch
          </span>
        </div>
      </header>

      {/* ---- hero ------------------------------------------------------ */}
      <section className="mx-auto grid max-w-[1180px] items-center gap-12 px-6 pt-16 pb-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:pt-24">
        <div>
          <span className="cd-display inline-flex items-center gap-2 rounded-full border border-[var(--cd-line)] bg-[var(--cd-surface)] py-1.5 pr-4 pl-2.5 text-[13px] font-medium text-[var(--cd-muted)]">
            <span className="size-1.5 rounded-full" style={{ backgroundColor: "var(--cd-green)" }} />
            Technical Lead at WSO2 · Sri Lanka
          </span>

          <h1 className="cd-serif mt-7 text-[clamp(2.5rem,5.6vw,4.3rem)] leading-[1.06] font-medium text-balance">
            I build the parts of software you&rsquo;re{" "}
            <em className="font-normal text-[var(--cd-clay-ink)]">supposed to trust</em>.
          </h1>

          <p className="cd-serif mt-7 max-w-[54ch] text-[18px] leading-[1.68] text-[var(--cd-muted)]">
            Fullstack engineer, six years deep in identity and access management. Login
            screens, tokens, sessions, consent — boring when they work, front-page news
            when they don&rsquo;t. I spend the rest of my time making that work pleasant
            for the next engineer.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <span className="cd-display inline-flex items-center gap-2 rounded-full px-5 py-3 text-[15px] font-medium text-white" style={{ backgroundColor: "var(--cd-clay)" }}>
              See selected work <ArrowRight className="size-4" />
            </span>
            <span className="cd-display inline-flex items-center gap-2 rounded-full border border-[var(--cd-line-strong)] px-5 py-3 text-[15px] font-medium">
              Read the blog
            </span>
          </div>
        </div>

        {/* Portrait sits in a card rather than bleeding off the page — this
            variant is calm and contained by design. */}
        <div className="relative mx-auto w-full max-w-[340px] overflow-hidden rounded-[28px] border border-[var(--cd-line)] bg-[var(--cd-surface-2)]">
          <Image
            src="/images/people/brion-headshot.png"
            alt="Brion Mario"
            width={542}
            height={586}
            priority
            className="h-auto w-full"
          />
        </div>
      </section>

      {/* ---- focus chips ---------------------------------------------- */}
      <div className="mx-auto max-w-[1180px] px-6 py-10">
        <div className="flex flex-wrap gap-2">
          {["Identity", "OAuth 2.1", "Passkeys", "Design systems", "Developer experience", "Open source"].map((tag) => (
            <span key={tag} className="cd-mono rounded-full border border-[var(--cd-line)] px-3.5 py-1.5 text-[12.5px] text-[var(--cd-faint)]">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ---- what I work on ------------------------------------------- */}
      <section className="mx-auto max-w-[1180px] px-6 py-14">
        <h2 className="cd-display text-[13px] font-semibold tracking-[0.1em] text-[var(--cd-faint)] uppercase">
          What I work on
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {FOCUS.map((item) => (
            <div key={item.title} className="rounded-[20px] border border-[var(--cd-line)] bg-[var(--cd-surface)] p-7">
              <span className="block size-9 rounded-[12px]" style={{ backgroundColor: item.soft, boxShadow: `inset 0 0 0 1.5px ${item.tint}` }} />
              <h3 className="cd-display mt-6 text-[19px] font-semibold">{item.title}</h3>
              <p className="cd-serif mt-3 text-[15.5px] leading-[1.65] text-[var(--cd-muted)]">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- selected work -------------------------------------------- */}
      <section className="mx-auto max-w-[1180px] px-6 py-14">
        <div className="flex items-baseline justify-between gap-6">
          <h2 className="cd-display text-[13px] font-semibold tracking-[0.1em] text-[var(--cd-faint)] uppercase">
            Selected work
          </h2>
          <span className="cd-display text-[14px] font-medium text-[var(--cd-clay-ink)]">All projects →</span>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {WORK.map((project) => (
            <div key={project.repo} className="group rounded-[20px] border border-[var(--cd-line)] bg-[var(--cd-surface)] p-6 transition-colors hover:border-[var(--cd-line-strong)]">
              <div className="flex items-start justify-between gap-4">
                <p className="cd-mono text-[14px] font-medium">{project.repo}</p>
                <ArrowUpRight className="size-4 shrink-0 text-[var(--cd-faint)]" />
              </div>
              <p className="cd-serif mt-3 text-[15.5px] leading-[1.6] text-[var(--cd-muted)]">{project.blurb}</p>
              <div className="cd-mono mt-5 flex items-center gap-5 text-[12.5px] text-[var(--cd-faint)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ backgroundColor: "var(--cd-blue)" }} />
                  {project.lang}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star className="size-3" /> {project.stars}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- writing --------------------------------------------------- */}
      <section className="mx-auto max-w-[1180px] px-6 py-14">
        <h2 className="cd-display text-[13px] font-semibold tracking-[0.1em] text-[var(--cd-faint)] uppercase">
          Writing
        </h2>
        <ul className="mt-6 border-t border-[var(--cd-line)]">
          {WRITING.map((post) => (
            <li key={post.title} className="flex items-baseline gap-6 border-b border-[var(--cd-line)] py-5">
              <span className="cd-mono w-[72px] shrink-0 text-[12.5px] text-[var(--cd-faint)]">{post.date}</span>
              <span className="cd-serif text-[18px] leading-snug">{post.title}</span>
              <ArrowRight className="ml-auto size-4 shrink-0 text-[var(--cd-faint)]" />
            </li>
          ))}
        </ul>
      </section>

      {/* ---- closing panel -------------------------------------------- */}
      <section className="mx-auto max-w-[1180px] px-6 pt-10 pb-24">
        <div className="rounded-[32px] px-8 py-16 text-center sm:px-16" style={{ backgroundColor: "var(--cd-clay-soft)" }}>
          <h2 className="cd-serif mx-auto max-w-[22ch] text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.14] font-medium text-balance">
            Let&rsquo;s build something worth trusting.
          </h2>
          <p className="cd-serif mx-auto mt-5 max-w-[46ch] text-[17px] leading-[1.6] text-[var(--cd-muted)]">
            Always up for talking identity, design systems, or a stubborn bug at
            two in the morning.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="cd-display rounded-full px-5 py-3 text-[15px] font-medium text-white" style={{ backgroundColor: "var(--cd-clay)" }}>
              Say hello
            </span>
            <span className="cd-display rounded-full border border-[var(--cd-clay)] px-5 py-3 text-[15px] font-medium text-[var(--cd-clay-ink)]">
              Browse the writing
            </span>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--cd-line)]">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-6 py-8">
          <span className="cd-display text-[14px] text-[var(--cd-faint)]">© 2026 Brion Mario</span>
          <div className="cd-display flex flex-wrap gap-5 text-[14px] text-[var(--cd-muted)]">
            {["GitHub", "LinkedIn", "X", "Medium", "ResearchGate"].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
