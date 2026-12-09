import { ArrowUpRight } from "lucide-react"

import { projectTech } from "@/lib/data/projects"
import { siblingLabel, type ShelfEntry } from "@/lib/project-shelves"
import { TechIcon } from "@/components/icons/tech-icon"

/**
 * One entry on a shelf.
 *
 * The repo link is an overlay stretched across the row rather than a wrapper,
 * so the homepage link and the SDK chips can be links of their own, since nesting
 * an anchor inside an anchor is invalid and the inner one never fires.
 *
 * There are no star counts. The real ones run 0–3 across the whole index, and
 * a row that prints "0" says less than a row that prints nothing.
 */
export function ShelfRow({ entry }: { entry: ShelfEntry }) {
  const { lead, name, siblings } = entry
  const tech = projectTech(lead)

  return (
    <div className="group relative grid grid-cols-1 gap-x-10 gap-y-5 border-b border-border py-8 transition-colors duration-200 hover:border-border-strong md:grid-cols-[minmax(0,1fr)_210px]">
      <a
        href={lead.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0"
        aria-label={name}
      />

      <div className="pointer-events-none min-w-0">
        <h3 className="card-title m-0 text-[clamp(1.25rem,2.2vw,1.5rem)] [overflow-wrap:anywhere] transition-colors duration-200 group-hover:text-primary">
          {name}
        </h3>
        <p className="mt-2 max-w-[640px] text-[16px] leading-[1.6] text-pretty text-muted-foreground">
          {lead.description}
        </p>

        {siblings.length > 0 && (
          /* The family, as its own row of links: this is the reason the entry
             exists, so it gets to be clickable rather than decorative. */
          <div className="pointer-events-auto relative mt-4 flex flex-wrap gap-2.5">
            {siblings.map((sibling) => (
              <a
                key={sibling.id}
                href={sibling.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow-sm inline-flex items-center gap-2 border border-border px-3 py-1.5 text-muted-foreground transition-colors duration-200 hover:border-foreground hover:text-foreground"
              >
                <TechIcon
                  name={projectTech(sibling)}
                  className="size-3.5 shrink-0"
                />
                {siblingLabel(sibling)}
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="meta flex shrink-0 flex-col gap-2.5 text-muted-foreground md:items-end">
        <span className="pointer-events-none inline-flex items-center gap-2 whitespace-nowrap">
          <TechIcon name={tech} className="size-4 shrink-0" />
          {tech}
        </span>

        {lead.homepage && (
          /* Eight of the eighteen repos have something running. The index
             never linked to any of them. */
          <a
            href={lead.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto relative inline-flex items-center gap-1.5 text-primary transition-opacity duration-200 hover:opacity-70"
          >
            Live
            <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
          </a>
        )}
      </div>
    </div>
  )
}
