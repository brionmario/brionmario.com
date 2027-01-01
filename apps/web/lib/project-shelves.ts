import { projects, type Project } from "./data/projects"

/**
 * The projects index files repos by what the thing is for, not by the order
 * GitHub returns them in. Shelves are derived with ordered rules over the
 * repo's name, topics and description — the same approach `blog-topics.ts`
 * takes for writing — so a new repo lands on a shelf by itself and there is no
 * curated list to keep in sync.
 */
/**
 * Display order, which is not the matching order: `RULES` below decides which
 * shelf a repo lands on and has to run most-specific-first, while this decides
 * what a visitor reads first. Current work leads, the archive closes.
 */
export const SHELVES = [
  "Identity & access",
  "Apps",
  "Developer tools",
  "Starters & boilerplates",
  "This site",
] as const

export type Shelf = (typeof SHELVES)[number]

/** One line under each shelf heading, saying what the shelf is. */
export const SHELF_BLURBS: Record<Shelf, string> = {
  "This site": "The one you are reading.",
  "Identity & access": "The day job, in public.",
  Apps: "Things I made to use at home.",
  "Starters & boilerplates":
    "Earlier work, and still the most-forked things here.",
  "Developer tools": "Small things built to scratch an itch.",
}

/**
 * Order matters, most specific first. `Developer tools` is deliberately absent:
 * it is the fallback, so a repo that matches nothing still has a home.
 */
const RULES: Array<{ shelf: Shelf; match: RegExp }> = [
  { shelf: "This site", match: /^brionmario\.com$/ },
  // By name, since nothing else a repo says tells an app from a tool.
  { shelf: "Apps", match: /^(den|mike-eka)$/ },
  // `-starter` as a suffix, plus the topics GitHub carries for this kind of
  // repo. jquery-mobile-starter has none of those topics, so the name matters.
  {
    shelf: "Starters & boilerplates",
    match: /-starter$|starter-kit|boilerplate|\bseed\b/,
  },
  {
    shelf: "Identity & access",
    match:
      /thunder|identity|oxygen|oauth|oidc|saml|\bauth\b|asgardeo|wso2|choreo/,
  },
]

export function shelfFor(project: Project): Shelf {
  const name = (project.name.split("/").pop() ?? project.name).toLowerCase()
  // Everything the repo says about itself, for the loose rules.
  const haystack = [
    project.upstream?.repo ?? "",
    ...project.tags,
    project.description,
  ]
    .join(" ")
    .toLowerCase()

  for (const rule of RULES) {
    // The name is tested on its own so a rule can anchor to it: against the
    // joined string `^...$` would have to match every topic and the
    // description too, which is never true.
    if (rule.match.test(name) || rule.match.test(haystack)) return rule.shelf
  }

  return "Developer tools"
}

/**
 * A project as the index shows it: usually one repo, but sometimes a family of
 * them standing as a single entry.
 */
export interface ShelfEntry {
  /** The repo the entry is named and described by. */
  lead: Project
  /** Display name — the family's name when this entry is a family. */
  name: string
  /**
   * The rest of the family, if any. These are siblings rather than children:
   * the SDKs of a stack, not sub-repos of the lead.
   */
  siblings: Project[]
}

/** The bare repo name, without the owner. */
export function repoName(project: Project): string {
  return project.name.split("/").pop() ?? project.name
}

/**
 * Turns `android-sdks` into `Android SDK` and `thunderid-samples` into
 * `Samples`, for the chips under a family entry.
 */
export function siblingLabel(project: Project): string {
  const name = repoName(project)
  if (name.endsWith("-samples")) return "Samples"

  const base = name.replace(/-sdks?$/, "")
  const pretty: Record<string, string> = {
    ios: "iOS",
    javascript: "JavaScript",
  }

  return `${pretty[base] ?? base.charAt(0).toUpperCase() + base.slice(1)} SDK`
}

/**
 * Folds forks that share an upstream owner into one entry.
 *
 * Six of the eighteen repos are ThunderID — a Go core and five language SDKs,
 * each forked from `thunder-id`. Listed flat they read as six unrelated repos
 * and six apologies for forking; folded, the polyglot SDK suite is the point.
 *
 * A rule rather than a list: any upstream owner with more than one repo
 * collapses, so a new SDK joins its family on the next dataseed. The lead is
 * the repo whose name matches the owner (`thunder-id` -> `thunderid`), else
 * the first one seen.
 */
export function foldFamilies(list: Project[]): ShelfEntry[] {
  const families = new Map<string, Project[]>()

  for (const project of list) {
    const owner = project.upstream?.repo.split("/")[0]
    if (!owner) continue
    families.set(owner, [...(families.get(owner) ?? []), project])
  }

  // Only an owner with more than one repo is a family; a lone fork is just a
  // project that happens to be a fork.
  const folded = new Set<string>()
  for (const [owner, members] of families) {
    if (members.length > 1) {
      for (const member of members) folded.add(member.name)
    } else {
      families.delete(owner)
    }
  }

  const entries: ShelfEntry[] = []
  const seen = new Set<string>()

  for (const project of list) {
    if (!folded.has(project.name)) {
      entries.push({ lead: project, name: repoName(project), siblings: [] })
      continue
    }

    const owner = project.upstream!.repo.split("/")[0]!
    if (seen.has(owner)) continue
    seen.add(owner)

    const members = families.get(owner)!
    const key = owner.replace(/-/g, "")
    const lead = members.find((m) => repoName(m) === key) ?? members[0]!

    entries.push({
      lead,
      // The family is named for the stack, not for one of its repos.
      name: key === "thunderid" ? "ThunderID" : owner,
      siblings: members
        .filter((m) => m.name !== lead.name)
        // Alphabetical, with the samples repo last: it is the thing you reach
        // for after picking an SDK, not another SDK.
        .sort((a, b) => {
          const label = (p: Project) => siblingLabel(p)
          const aLast = label(a) === "Samples" ? 1 : 0
          const bLast = label(b) === "Samples" ? 1 : 0
          return aLast - bLast || label(a).localeCompare(label(b))
        }),
    })
  }

  return entries
}

/** The whole index, grouped and folded, in shelf order. */
export function shelvedProjects(): Array<{
  shelf: Shelf
  entries: ShelfEntry[]
}> {
  return SHELVES.map((shelf) => ({
    shelf,
    entries: foldFamilies(projects.filter((p) => shelfFor(p) === shelf)),
  })).filter((group) => group.entries.length > 0)
}
