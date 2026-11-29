import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const metadata = { title: "Design variants" }

const VARIANTS = [
  {
    href: "/design/a",
    id: "A",
    name: "Warm editorial",
    note: "Claude's marketing voice. Warm paper, serif display type, soft rounded cards, generous air. Calm and premium — the safest read of \"Claude design\".",
  },
  {
    href: "/design/b",
    id: "B",
    name: "Conversation",
    note: "The page is a Claude transcript: a question, a streaming answer, an artifact panel holding your projects, follow-up pills and a composer. Most distinctive, most opinionated.",
  },
  {
    href: "/design/c",
    id: "C",
    name: "Docs & console",
    note: "Claude's docs and console surfaces. Left rail, numbered sections, spec table, syntax-coloured sample, tag pills. Densest and the most obviously engineer-made.",
  },
]

export default function DesignIndex() {
  return (
    <div className="min-h-screen bg-[var(--cd-bg)] px-6 py-20 text-[var(--cd-ink)]">
      <div className="mx-auto max-w-[760px]">
        <p className="cd-mono text-[12.5px] text-[var(--cd-clay-ink)]">brionmario.com / design exploration</p>
        <h1 className="cd-display mt-4 text-[clamp(2rem,4.5vw,2.9rem)] leading-[1.1] font-semibold">
          Claude design — three directions
        </h1>
        <p className="cd-serif mt-5 text-[17.5px] leading-[1.7] text-[var(--cd-muted)]">
          All three share one palette and type system: warm ivory and ink, clay
          orange with blue and green support, Poppins for structure and Lora for
          prose. They differ in how the page is composed.
        </p>

        <div className="mt-12 space-y-4">
          {VARIANTS.map((variant) => (
            <Link
              key={variant.href}
              href={variant.href}
              className="group block rounded-[18px] border border-[var(--cd-line)] bg-[var(--cd-surface)] p-7 transition-colors hover:border-[var(--cd-clay)]"
            >
              <div className="flex items-center gap-3">
                <span
                  className="cd-mono grid size-7 place-items-center rounded-[8px] text-[13px] font-medium text-white"
                  style={{ backgroundColor: "var(--cd-clay)" }}
                >
                  {variant.id}
                </span>
                <h2 className="cd-display text-[19px] font-semibold">{variant.name}</h2>
                <ArrowRight className="ml-auto size-4 text-[var(--cd-faint)] transition-transform group-hover:translate-x-1" />
              </div>
              <p className="cd-serif mt-3.5 text-[15.5px] leading-[1.65] text-[var(--cd-muted)]">
                {variant.note}
              </p>
            </Link>
          ))}
        </div>

        <p className="cd-mono mt-12 text-[12.5px] text-[var(--cd-faint)]">
          Scoped to /design — the live site is untouched.
        </p>
      </div>
    </div>
  )
}
