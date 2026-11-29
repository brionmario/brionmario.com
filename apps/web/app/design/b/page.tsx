import Link from "next/link"
import { ArrowUp, Paperclip, Plus, Star } from "lucide-react"

export const metadata = { title: "Variant B — Conversation" }

const SUGGESTIONS = [
  "What do you work on?",
  "Show me your projects",
  "What have you written?",
  "Research & talks",
]

const PROJECTS = [
  { repo: "brionmario/opencv", blurb: "Design-first resume builder.", lang: "TypeScript", stars: 1 },
  { repo: "brionmario/brionmario.com", blurb: "This site. Next.js + Turborepo.", lang: "TypeScript", stars: 3 },
  { repo: "brionmario/skills", blurb: "A collection of Agent Skills.", lang: "HTML", stars: 0 },
  { repo: "brionmario/thunderid-samples", blurb: "Integration samples for ThunderID.", lang: "CSS", stars: 0 },
]

/** The small clay mark that stands in for "me" on every assistant turn. */
function Mark() {
  return (
    <span
      className="grid size-8 shrink-0 place-items-center rounded-full text-[16px] text-white"
      style={{ backgroundColor: "var(--cd-clay)" }}
      aria-hidden
    >
      ✳
    </span>
  )
}

export default function VariantB() {
  return (
    <div className="min-h-screen bg-[var(--cd-bg)] text-[var(--cd-ink)]">
      {/* ---- nav: product chrome, not a marketing bar ------------------ */}
      <header className="sticky top-0 z-40 bg-[var(--cd-bg)]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[60px] max-w-[1060px] items-center justify-between gap-4 px-5">
          <div className="flex items-center gap-3">
            <Link href="/design" className="cd-display text-[15px] font-semibold">
              Brion Mario
            </Link>
            {/* Reads as a model picker; it is really the section switcher. */}
            <span className="cd-display inline-flex items-center gap-1.5 rounded-full border border-[var(--cd-line)] px-3 py-1 text-[12.5px] text-[var(--cd-muted)]">
              engineer-v6.1 <span className="text-[var(--cd-faint)]">▾</span>
            </span>
          </div>

          <nav className="cd-display hidden items-center gap-4 text-[14px] text-[var(--cd-muted)] sm:flex">
            {["Blog", "Projects", "Research", "About"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </nav>
        </div>
      </header>

      {/* ---- the transcript -------------------------------------------- */}
      <main className="mx-auto max-w-[760px] px-5 pt-10 pb-6">
        {/* user turn */}
        <div className="flex justify-end">
          <p className="cd-serif max-w-[70%] rounded-[20px] rounded-br-[6px] bg-[var(--cd-surface-2)] px-5 py-3.5 text-[16px] leading-[1.55]">
            Who are you, and what do you actually build?
          </p>
        </div>

        {/* assistant turn */}
        <div className="mt-9 flex gap-4">
          <Mark />
          <div className="min-w-0 flex-1">
            <p className="cd-serif text-[20px] leading-[1.6] font-medium sm:text-[23px]">
              I&rsquo;m Brion — a fullstack engineer, six years deep in identity
              and access management, currently Technical Lead at{" "}
              <span className="underline decoration-[var(--cd-clay)] decoration-2 underline-offset-[5px]">
                WSO2
              </span>
              .
            </p>
            <p className="cd-serif mt-5 text-[17px] leading-[1.7] text-[var(--cd-muted)]">
              My work is the part of software you&rsquo;re supposed to trust:
              login screens, tokens, sessions, consent. Boring when it works,
              front-page news when it doesn&rsquo;t. Alongside that I build
              design systems and SDKs so the secure path is also the fast one —
              mostly in the open, on Asgardeo, WSO2 Identity Server and
              ThunderID.
            </p>

            {/* The caret is the whole conceit: the page reads as still being
                written, which is what makes it feel like Claude rather than a
                static bio. */}
            <p className="cd-serif mt-5 text-[17px] leading-[1.7] text-[var(--cd-muted)]">
              I also write, speak at meetups, and publish the occasional
              security paper
              <span className="cd-caret ml-1 align-baseline" aria-hidden />
            </p>

            {/* ---- artifact panel ------------------------------------- */}
            <div className="mt-8 overflow-hidden rounded-[16px] border border-[var(--cd-line)] bg-[var(--cd-surface)]">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--cd-line)] bg-[var(--cd-surface-2)] px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: "var(--cd-clay)" }} />
                  <span className="cd-display text-[13px] font-medium">selected-work.tsx</span>
                </div>
                <div className="cd-display flex items-center gap-1 text-[12px] text-[var(--cd-faint)]">
                  <span className="rounded-[7px] bg-[var(--cd-bg)] px-2.5 py-1 text-[var(--cd-ink)]">Preview</span>
                  <span className="px-2.5 py-1">Code</span>
                </div>
              </div>

              <div className="grid gap-px bg-[var(--cd-line)] sm:grid-cols-2">
                {PROJECTS.map((project) => (
                  <div key={project.repo} className="bg-[var(--cd-surface)] p-5">
                    <p className="cd-mono text-[13px] font-medium">{project.repo}</p>
                    <p className="cd-serif mt-2 text-[14.5px] leading-[1.55] text-[var(--cd-muted)]">
                      {project.blurb}
                    </p>
                    <div className="cd-mono mt-4 flex items-center gap-4 text-[11.5px] text-[var(--cd-faint)]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="size-1.5 rounded-full" style={{ backgroundColor: "var(--cd-blue)" }} />
                        {project.lang}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Star className="size-3" /> {project.stars}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ---- follow-ups ----------------------------------------- */}
            <div className="mt-7">
              <p className="cd-display text-[12.5px] font-medium tracking-[0.06em] text-[var(--cd-faint)] uppercase">
                Keep going
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUGGESTIONS.map((suggestion) => (
                  <span
                    key={suggestion}
                    className="cd-serif rounded-full border border-[var(--cd-line)] bg-[var(--cd-surface)] px-4 py-2 text-[14.5px] text-[var(--cd-ink-2)] transition-colors hover:border-[var(--cd-clay)]"
                  >
                    {suggestion}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ---- second exchange, kept short so the page has rhythm ------ */}
        <div className="mt-14 flex justify-end">
          <p className="cd-serif max-w-[70%] rounded-[20px] rounded-br-[6px] bg-[var(--cd-surface-2)] px-5 py-3.5 text-[16px] leading-[1.55]">
            What have you written lately?
          </p>
        </div>

        <div className="mt-9 flex gap-4">
          <Mark />
          <ul className="min-w-0 flex-1">
            {[
              { date: "Nov 2024", title: "Does Your Company Need a Design System?" },
              { date: "Sep 2023", title: "Changesets is a game changer" },
              { date: "Feb 2024", title: "Simplify Application Login Flows with Asgardeo's New Visual Editor" },
            ].map((post) => (
              <li key={post.title} className="flex items-baseline gap-5 border-b border-[var(--cd-line)] py-4 first:border-t">
                <span className="cd-mono w-[70px] shrink-0 text-[12px] text-[var(--cd-faint)]">{post.date}</span>
                <span className="cd-serif text-[16.5px] leading-snug">{post.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>

      {/* ---- composer: the page's call to action --------------------- */}
      <div className="sticky bottom-0 bg-gradient-to-t from-[var(--cd-bg)] via-[var(--cd-bg)] to-transparent pt-8 pb-6">
        <div className="mx-auto max-w-[760px] px-5">
          <div className="flex items-center gap-3 rounded-[22px] border border-[var(--cd-line-strong)] bg-[var(--cd-surface)] px-4 py-3.5 shadow-[0_8px_30px_rgba(20,20,19,0.06)]">
            <Plus className="size-5 shrink-0 text-[var(--cd-faint)]" />
            <span className="cd-serif flex-1 text-[16px] text-[var(--cd-faint)]">
              Ask me about OAuth 2.1, passkeys, or design systems…
            </span>
            <Paperclip className="size-[18px] shrink-0 text-[var(--cd-faint)]" />
            <span className="grid size-8 shrink-0 place-items-center rounded-full" style={{ backgroundColor: "var(--cd-clay)" }}>
              <ArrowUp className="size-4 text-white" />
            </span>
          </div>
          <p className="cd-display mt-3 text-center text-[12px] text-[var(--cd-faint)]">
            Brion is a human and occasionally wrong. © 2026
          </p>
        </div>
      </div>
    </div>
  )
}
