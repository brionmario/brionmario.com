import { ghProjects } from "./autogen/gh-projects"

export interface Project {
  id: string
  name: string
  org: string
  description: string
  githubUrl: string
  homepage?: string
  tags: string[]
  stars?: number
  forks?: number
  language?: string | null
  /** ISO timestamp of the repo's last push, from the seeder. */
  pushedAt?: string | null
  featured?: boolean
  /** Carries the `home-highlight` GitHub topic — the home page leads with it. */
  highlight?: boolean
  /** True when the repo is a fork of someone else's work. */
  fork?: boolean
  /** Where a fork came from — the root of the chain, not the immediate parent. */
  upstream?: { repo: string; url: string }
}

/**
 * Sites that repos still link to but that no longer load. Listed by address, so
 * giving a repo a working website on GitHub brings its link back by itself.
 */
const DEAD_SITES = new Set([
  "https://identity-apps.vercel.app",
  "https://gatsbystartermain82236.gatsbyjs.io/",
  "https://php-starter-seed.herokuapp.com",
  "https://html-starter.netlify.com",
  "https://jquery-mobile-starter.herokuapp.com/",
])

/**
 * The projects index, straight from GitHub.
 *
 * Membership is the `featured-project` topic and nothing else: tag a repo on
 * GitHub, run `pnpm dataseed`, and it shows up here — untag it and it leaves.
 * Names and blurbs are the repo's own, so a project reads on the site exactly
 * as well as its GitHub description reads. There is deliberately no curated
 * list to keep in sync; the repo is the single source of truth.
 */
export const projects: Project[] = (ghProjects as Project[]).map((project) =>
  project.homepage && DEAD_SITES.has(project.homepage)
    ? { ...project, homepage: undefined }
    : project
)
