import fs from "fs"
import path from "path"
import matter from "gray-matter"

import { BLOG_OVERRIDES } from "./blog-overrides"
import { readingTimeFor, summaryFrom } from "./blog-reading"

export interface LocalBlogPost {
  slug: string
  title: string
  date: string
  description: string
  bannerImage?: string
  tags: string[]
  readingTime?: string
  content: string
}

const BLOG_DIR = path.join(process.cwd(), "content/blog")
const TAGS_FILE = path.join(process.cwd(), "content/blog-tags.json")

/**
 * Tags lifted out of the Medium export by `scripts/extract-medium-tags.js`.
 *
 * Medium's export footer carries them, medmark does not parse it, and a
 * re-import would wipe them out of frontmatter anyway — so they are kept
 * beside the posts and merged back in here. Read once: this runs for every
 * post at build time and the file cannot change mid-build.
 */
let tagCache: Record<string, string[]> | null = null

function tagsFor(slug: string): string[] {
  if (!tagCache) {
    try {
      tagCache = JSON.parse(fs.readFileSync(TAGS_FILE, "utf-8"))
    } catch {
      tagCache = {}
    }
  }

  return tagCache?.[slug] ?? []
}

/**
 * medmark re-states the post title as a top-level heading at the start of the
 * body, which the Medium export needs but this template does not: the page
 * already renders the title in its header. Drop that leading `# ...` when it
 * matches the frontmatter title, so the post does not open by saying its own
 * name twice. Anything else at the top is left alone.
 */
function stripLeadingTitleHeading(content: string, title: string): string {
  if (!title) return content

  const normalise = (value: string) =>
    value.replace(/\s+/g, " ").trim().toLowerCase()

  const match = content.match(/^\s*#\s+(.+?)\s*(?:\r?\n|$)/)
  const heading = match?.[1]
  if (!match || !heading || normalise(heading) !== normalise(title)) {
    return content
  }

  return content.slice(match[0].length).replace(/^\s*\r?\n/, "")
}

function getBlogDir(): string[] {
  try {
    return fs
      .readdirSync(BLOG_DIR)
      .filter((name) => fs.statSync(path.join(BLOG_DIR, name)).isDirectory())
  } catch {
    return []
  }
}

export function getBlogPost(slug: string): LocalBlogPost | null {
  const filePath = path.join(BLOG_DIR, slug, "index.md")
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, "utf-8")
  const { data, content } = matter(raw)
  const title: string = data.title ?? ""
  const body = stripLeadingTitleHeading(content, title)

  // Three of these fields arrive empty from the importer. Each falls back in
  // the same order: a hand-written override first, because it is the only one
  // a person chose; then whatever the import actually carried; then what can
  // honestly be derived from the body.
  const override = BLOG_OVERRIDES[slug] ?? {}
  const importedTags = Array.isArray(data.tags) ? data.tags : []

  return {
    slug,
    title,
    date: data.date ?? "",
    description: override.description || data.description || summaryFrom(body),
    bannerImage: data.bannerImage ?? data.ogImage ?? undefined,
    tags: importedTags.length > 0 ? importedTags : tagsFor(slug),
    readingTime:
      override.readingTime || data.readingTime || readingTimeFor(body),
    content: body,
  }
}

export function getAllBlogPosts(): LocalBlogPost[] {
  return getBlogDir()
    .map(getBlogPost)
    .filter((p): p is LocalBlogPost => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getAllBlogSlugs(): string[] {
  return getBlogDir()
}
