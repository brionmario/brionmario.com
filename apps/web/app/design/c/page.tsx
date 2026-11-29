import Link from "next/link"
import { ChevronRight, Star } from "lucide-react"

export const metadata = { title: "Variant C — Docs & console" }

const SECTIONS = [
  { label: "Overview", items: ["Who I am", "Focus areas", "Timeline"] },
  { label: "Work", items: ["Selected projects", "Open source", "Talks"] },
  { label: "Writing", items: ["Blog", "Research", "External"] },
  { label: "Reference", items: ["Contact", "Résumé"] },
]

const SPEC = [
  ["role", "Technical Lead"],
  ["org", "WSO2"],
  ["since", "Jul 2019"],
  ["location", "Sri Lanka"],
  ["domain", "Identity & access management"],
]

const PROJECTS = [
  { tag: "lib", tint: "var(--cd-blue)", repo: "brionmario/opencv", blurb: "Open-source, design-first resume builder for modern professionals.", lang: "TypeScript", stars: 1 },
  { tag: "site", tint: "var(--cd-clay)", repo: "brionmario/brionmario.com", blurb: "This site — Next.js 16, Turborepo, a design system of its own.", lang: "TypeScript", stars: 3 },
  { tag: "tool", tint: "var(--cd-green)", repo: "brionmario/skills", blurb: "A personal collection of Agent Skills.", lang: "HTML", stars: 0 },
  { tag: "sample", tint: "var(--cd-blue)", repo: "brionmario/thunderid-samples", blurb: "Runnable samples for developers integrating ThunderID.", lang: "CSS", stars: 0 },
]

export default function VariantC() {
  return (
    <div className="min-h-screen bg-[var(--cd-bg)] text-[var(--cd-ink)]">
      {/* ---- top bar ---------------------------------------------------- */}
      <header className="sticky top-0 z-40 border-b border-[var(--cd-line)] bg-[var(--cd-bg)]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[56px] max-w-[1280px] items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-3">
            <Link href="/design" className="cd-display text-[15px] font-semibold">
              Brion Mario
            </Link>
            <span className="cd-mono hidden items-center gap-2 text-[12.5px] text-[var(--cd-faint)] sm:flex">
              <ChevronRight className="size-3.5" /> overview
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="cd-mono rounded-[7px] border border-[var(--cd-line)] px-2.5 py-1 text-[12px] text-[var(--cd-faint)]">
              ⌘K
            </span>
            <span className="cd-display rounded-[9px] px-3.5 py-1.5 text-[13.5px] font-medium text-white" style={{ backgroundColor: "var(--cd-clay)" }}>
              Contact
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
        {/* ---- left rail ------------------------------------------------ */}
        <aside className="hidden self-start py-12 lg:sticky lg:top-[56px] lg:block">
          <nav className="space-y-7">
            {SECTIONS.map((group, groupIndex) => (
              <div key={group.label}>
                <p className="cd-display text-[11.5px] font-semibold tracking-[0.11em] text-[var(--cd-faint)] uppercase">
                  {group.label}
                </p>
                <ul className="mt-2.5 space-y-0.5 border-l border-[var(--cd-line)]">
                  {group.items.map((item, itemIndex) => {
                    const active = groupIndex === 0 && itemIndex === 0
                    return (
                      <li key={item}>
                        <span
                          className={
                            active
                              ? "cd-display -ml-px block border-l-2 py-1.5 pl-3.5 text-[14px] font-medium text-[var(--cd-clay-ink)]"
                              : "cd-display block py-1.5 pl-3.5 text-[14px] text-[var(--cd-muted)]"
                          }
                          style={active ? { borderColor: "var(--cd-clay)" } : undefined}
                        >
                          {item}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        {/* ---- content -------------------------------------------------- */}
        <main className="max-w-[760px] py-12 pb-24">
          <p className="cd-mono text-[12.5px] tracking-[0.04em] text-[var(--cd-clay-ink)]">01 — OVERVIEW</p>
          <h1 className="cd-display mt-4 text-[clamp(2.1rem,4.4vw,3.1rem)] leading-[1.1] font-semibold">
            Fullstack engineer, identity &amp; access
          </h1>
          <p className="cd-serif mt-5 text-[18px] leading-[1.7] text-[var(--cd-muted)]">
            Six years building scalable, secure software — the login screens,
            tokens, sessions and consent flows every product leans on. Boring
            when they work, front-page news when they don&rsquo;t.
          </p>

          {/* ---- spec table -------------------------------------------- */}
          <dl className="mt-10 overflow-hidden rounded-[14px] border border-[var(--cd-line)]">
            {SPEC.map(([key, value], index) => (
              <div
                key={key}
                className="grid grid-cols-[120px_minmax(0,1fr)] gap-4 px-5 py-3.5"
                style={{
                  borderTop: index === 0 ? undefined : "1px solid var(--cd-line)",
                  backgroundColor: index % 2 ? "var(--cd-surface-2)" : "var(--cd-surface)",
                }}
              >
                <dt className="cd-mono text-[13px] text-[var(--cd-faint)]">{key}</dt>
                <dd className="cd-display text-[14.5px] font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          {/* ---- callout ------------------------------------------------ */}
          <div
            className="mt-9 rounded-[14px] border-l-[3px] px-5 py-4"
            style={{ backgroundColor: "var(--cd-blue-soft)", borderColor: "var(--cd-blue)" }}
          >
            <p className="cd-display text-[13px] font-semibold text-[var(--cd-blue-ink)]">Note</p>
            <p className="cd-serif mt-1.5 text-[15.5px] leading-[1.6] text-[var(--cd-ink-2)]">
              Most of this work ships in the open — Asgardeo, WSO2 Identity
              Server and ThunderID. Issues and PRs welcome.
            </p>
          </div>

          {/* ---- code sample ------------------------------------------- */}
          <h2 className="cd-mono mt-16 text-[12.5px] tracking-[0.04em] text-[var(--cd-clay-ink)]">
            02 — WHAT THAT LOOKS LIKE
          </h2>
          <p className="cd-serif mt-4 text-[16.5px] leading-[1.7] text-[var(--cd-muted)]">
            A fair summary of the day job, in the shape it usually arrives in:
          </p>

          <div className="mt-6 overflow-hidden rounded-[14px] border border-[var(--cd-line)] bg-[var(--cd-surface)]">
            <div className="flex items-center justify-between border-b border-[var(--cd-line)] bg-[var(--cd-surface-2)] px-4 py-2.5">
              <span className="cd-mono text-[12.5px] text-[var(--cd-muted)]">authorize.ts</span>
              <span className="cd-mono text-[11.5px] text-[var(--cd-faint)]">TypeScript</span>
            </div>
            <pre className="cd-mono overflow-x-auto p-5 text-[13px] leading-[1.75]">
              <code>
                <span className="text-[var(--cd-faint)]">{"// PKCE by default — the secure path has to be the easy one.\n"}</span>
                <span style={{ color: "var(--cd-blue-ink)" }}>const</span> session ={" "}
                <span style={{ color: "var(--cd-blue-ink)" }}>await</span>{" "}
                <span style={{ color: "var(--cd-green-ink)" }}>authorize</span>({"{\n"}
                {"  "}scopes: [<span style={{ color: "var(--cd-clay-ink)" }}>&quot;openid&quot;</span>,{" "}
                <span style={{ color: "var(--cd-clay-ink)" }}>&quot;profile&quot;</span>],{"\n"}
                {"  "}method: <span style={{ color: "var(--cd-clay-ink)" }}>&quot;passkey&quot;</span>,{"\n"}
                {"  "}fallback: <span style={{ color: "var(--cd-clay-ink)" }}>&quot;oauth2.1&quot;</span>,{"\n"}
                {"})\n"}
              </code>
            </pre>
          </div>

          {/* ---- projects ---------------------------------------------- */}
          <h2 className="cd-mono mt-16 text-[12.5px] tracking-[0.04em] text-[var(--cd-clay-ink)]">
            03 — SELECTED PROJECTS
          </h2>
          <div className="mt-6 space-y-3">
            {PROJECTS.map((project) => (
              <div key={project.repo} className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[12px] border border-[var(--cd-line)] bg-[var(--cd-surface)] px-5 py-4">
                <span
                  className="cd-mono rounded-[6px] px-2 py-0.5 text-[11.5px] font-medium text-white"
                  style={{ backgroundColor: project.tint }}
                >
                  {project.tag}
                </span>
                <span className="cd-mono text-[13.5px] font-medium">{project.repo}</span>
                <span className="cd-mono ml-auto inline-flex items-center gap-1 text-[12px] text-[var(--cd-faint)]">
                  <Star className="size-3" /> {project.stars}
                </span>
                <p className="cd-serif w-full text-[15px] leading-[1.55] text-[var(--cd-muted)]">
                  {project.blurb}
                </p>
              </div>
            ))}
          </div>

          {/* ---- writing ------------------------------------------------ */}
          <h2 className="cd-mono mt-16 text-[12.5px] tracking-[0.04em] text-[var(--cd-clay-ink)]">
            04 — WRITING
          </h2>
          <ul className="mt-6 border-t border-[var(--cd-line)]">
            {[
              { date: "2024-11-05", title: "Does Your Company Need a Design System?" },
              { date: "2023-09-03", title: "Changesets is a game changer" },
              { date: "2022-07-24", title: "Branding On Steroids" },
            ].map((post) => (
              <li key={post.title} className="flex items-baseline gap-5 border-b border-[var(--cd-line)] py-4">
                <span className="cd-mono w-[88px] shrink-0 text-[12.5px] text-[var(--cd-faint)]">{post.date}</span>
                <span className="cd-serif text-[16.5px] leading-snug">{post.title}</span>
              </li>
            ))}
          </ul>

          <div className="cd-mono mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--cd-line)] pt-7 text-[12.5px] text-[var(--cd-faint)]">
            {["github", "linkedin", "x", "medium", "researchgate"].map((s) => (
              <span key={s}>{s}</span>
            ))}
            <span className="ml-auto">© 2026</span>
          </div>
        </main>
      </div>
    </div>
  )
}
