/**
 * Reading time and summaries derived from a post's body.
 *
 * Neither value survives the trip from Medium: medmark writes `readingTime`
 * empty for every post, and Medium only ever held a subtitle for the few posts
 * published with one. Rather than store a lie in frontmatter, both are
 * computed from the markdown at build time.
 */

/** Fenced code, images, link targets and headings are not prose. */
function prose(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`\n]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+.*$/gm, " ")
    .replace(/[*_>#|-]+/g, " ")
}

/**
 * Minutes at 200 words a minute, counting prose only.
 *
 * Code is skipped rather than counted: these posts are mostly technical, and
 * a long terminal dump would otherwise claim twenty minutes of reading that
 * nobody spends reading it.
 */
export function readingTimeFor(markdown: string): string {
  const words = prose(markdown).split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.round(words / 200))} min read`
}

/**
 * The opening paragraph, trimmed to roughly a meta-description.
 *
 * Used only when nothing better exists — an override, or the subtitle Medium
 * actually carried. Cut at a word boundary so it never ends mid-word.
 */
export function summaryFrom(markdown: string, limit = 158): string {
  const paragraph = prose(markdown)
    .split(/\n\s*\n/)
    .map((block) => block.replace(/\s+/g, " ").trim())
    .find((block) => block.length > 60)

  if (!paragraph) return ""
  if (paragraph.length <= limit) return paragraph

  const cut = paragraph.slice(0, limit)
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "")}…`
}
