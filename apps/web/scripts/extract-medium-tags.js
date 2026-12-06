/**
 * Pull the tags Medium kept out of a Medium export and into the repo.
 *
 * Medium's export footer carries them — `<p class="p-tags">Tagged in <a
 * class="p-tag">…</a>` — but medmark does not parse that footer, so every post
 * it writes lands with no tags at all. That is why `lib/blog-topics.ts` has to
 * infer a topic from a regex over the slug and the title.
 *
 * Posts are matched to slugs by normalised title rather than by filename,
 * because medmark derives its slug from `titleForSlug` and the export's
 * filename carries a trailing Medium id that no slug ever has.
 *
 * The result is written beside the posts rather than into their frontmatter,
 * because medmark overwrites a slug's index.md wholesale on every re-import.
 *
 *   node scripts/extract-medium-tags.js <path-to-medium-export>
 */
import fs from "fs"
import path from "path"

const exportDir = process.argv[2]
if (!exportDir) {
  console.error("usage: node scripts/extract-medium-tags.js <medium-export>")
  process.exit(1)
}

const postsDir = fs.existsSync(path.join(exportDir, "posts"))
  ? path.join(exportDir, "posts")
  : exportDir

/** Strip entities, case and punctuation so two spellings of a title meet. */
function normalise(title) {
  return title
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;|’/g, "'")
    .replace(/&quot;|“|”/g, '"')
    .replace(/&[a-z]+;/g, " ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
}

function decode(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim()
}

// --- what the export holds -------------------------------------------------
const fromExport = new Map()

for (const file of fs
  .readdirSync(postsDir)
  .filter((n) => n.endsWith(".html"))) {
  const html = fs.readFileSync(path.join(postsDir, file), "utf-8")

  const titleMatch =
    html.match(/<h1[^>]*class="[^"]*p-name[^"]*"[^>]*>([\s\S]*?)<\/h1>/) ??
    html.match(/<title>([\s\S]*?)<\/title>/)
  if (!titleMatch) continue

  const title = decode(titleMatch[1].replace(/<[^>]+>/g, ""))

  const footer = html.match(/<p class="p-tags">([\s\S]*?)<\/p>/)
  if (!footer) continue

  const tags = [
    ...footer[1].matchAll(/class="p-tag"[^>]*>([\s\S]*?)<\/a>/g),
  ].map((m) => decode(m[1].replace(/<[^>]+>/g, "")))
  if (tags.length === 0) continue

  fromExport.set(normalise(title), tags)
}

// --- what the repo holds ---------------------------------------------------
const blogDir = path.join(process.cwd(), "content/blog")
const out = {}
const missing = []

for (const slug of fs.readdirSync(blogDir)) {
  const file = path.join(blogDir, slug, "index.md")
  if (!fs.existsSync(file)) continue

  const title = (fs.readFileSync(file, "utf-8").match(/^title:\s*"(.*)"/m) ??
    [])[1]
  if (!title) continue

  const tags = fromExport.get(normalise(title))
  if (tags) out[slug] = tags
  else missing.push(slug)
}

const target = path.join(process.cwd(), "content/blog-tags.json")
fs.writeFileSync(
  target,
  JSON.stringify(Object.fromEntries(Object.entries(out).sort()), null, 2) + "\n"
)

console.log(`tagged ${Object.keys(out).length} posts -> content/blog-tags.json`)
if (missing.length) {
  console.log(`no tags found for ${missing.length}:`)
  for (const slug of missing) console.log(`  ${slug}`)
}
