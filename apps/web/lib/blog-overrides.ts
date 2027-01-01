/**
 * Hand-written corrections to imported post frontmatter, keyed by slug.
 *
 * medmark overwrites a slug's `index.md` wholesale on every re-import, so
 * anything edited into a post's frontmatter by hand is destroyed the next time
 * the Medium export is pulled. Corrections live here instead, outside the
 * importer's reach, and `blog-local.ts` layers them over what was imported.
 *
 * Descriptions are the usual reason to add an entry: Medium only carried a
 * subtitle on a handful of these posts, so for the rest the site falls back to
 * the opening paragraph. That fallback is serviceable, not good — a line
 * written on purpose beats it every time, and this is where it goes.
 */
export interface BlogOverride {
  description?: string
  /** Overrides the derived estimate, e.g. for a post that is mostly code. */
  readingTime?: string
  /**
   * Lets the cover fill its tall card on the blog index. Only for art that
   * still makes sense with both sides cropped away; the rest is shown whole.
   */
  coverFills?: boolean
}

export const BLOG_OVERRIDES: Record<string, BlogOverride> = {
  "journey-of-my-portfolio-agentic-era": { coverFills: true },
  "journey-of-my-portfolio-rise-of-frameworks": { coverFills: true },
  "journey-of-my-portfolio-wordpress-era": { coverFills: true },
  "journey-of-my-portfolio-where-it-all-started": { coverFills: true },
  // "how-to-add-stylelint-to-a-gatsby-project": {
  //   description: "…",
  // },
}
