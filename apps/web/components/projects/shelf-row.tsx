import { ArrowUpRight } from "lucide-react"

import { TechIcon } from "@/components/icons/tech-icon"
import type { Project } from "@/lib/data/projects"
import { repoName } from "@/lib/project-shelves"
import { technologiesOf } from "@/lib/project-tech"

/** Repo descriptions are GitHub's own, minus the emoji some of them open on. */
function plainDescription(project: Project): string {
  return project.description
    .replace(/^[^\p{L}\p{N}[]+/u, "")
    .replace(/\s+,/g, ",")
    .trim()
}

/**
 * One repository, in three columns: what it is, its site, what it is built
 * with. The columns are fixed so they line up from row to row, and they stack
 * when the list itself gets narrow.
 *
 * The repo link is an overlay stretched across the row rather
 * than a wrapper, so the live site can be a link of its own: nesting an anchor
 * inside an anchor is invalid and the inner one never fires.
 */
export function ShelfRow({ project }: { project: Project }) {
  const name = repoName(project)

  return (
    <div className="@container border-t border-border py-7 first:border-t-0 first:pt-0 last:pb-0">
      <div className="group relative grid gap-x-8 gap-y-4 @xl:grid-cols-[minmax(0,1fr)_104px_148px]">
        <a
          href={project.upstream?.url ?? project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0"
          aria-label={`${name} on GitHub`}
        />
        <div>
          <h3 className="m-0 text-[25px] leading-[1.3] font-medium [overflow-wrap:anywhere] transition-colors duration-200 group-hover:text-primary">
            {name}
          </h3>
          <p className="mt-2 mb-0 text-muted-foreground">
            {plainDescription(project)}
          </p>
        </div>
        {/* Placed by number, so the logos keep their column with no site. */}
        {project.homepage && (
          <a
            href={project.homepage}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name}, live site`}
            className="relative inline-flex items-center gap-1 self-start justify-self-start text-muted-foreground hover:text-foreground @xl:col-start-2 @xl:pt-1"
          >
            <span className="text-link">Live site</span>
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        )}
        <ul
          aria-label="Built with"
          className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1.5 self-start p-0 text-muted-foreground @xl:col-start-3 @xl:flex-col @xl:pt-1"
        >
          {technologiesOf(project).map((tech) => (
            <li key={tech} className="m-0 flex items-center gap-2.5">
              <TechIcon name={tech} className="size-[18px] shrink-0" />
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
