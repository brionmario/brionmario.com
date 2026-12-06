import fs from "fs"
import path from "path"
import matter from "gray-matter"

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
  if (!match || normalise(match[1]) !== normalise(title)) return content

  return content.slice(match[0].length).replace(/^\s*\r?\n/, "")
}

function getBlogDir(): string[] {
  try {
    return fs.readdirSync(BLOG_DIR).filter((name) =>
      fs.statSync(path.join(BLOG_DIR, name)).isDirectory()
    )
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

  return {
    slug,
    title,
    date: data.date ?? "",
    description: data.description ?? "",
    bannerImage: data.bannerImage ?? data.ogImage ?? undefined,
    tags: Array.isArray(data.tags) ? data.tags : [],
    readingTime: data.readingTime ?? undefined,
    content: stripLeadingTitleHeading(content, title),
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
