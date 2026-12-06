import type { Metadata } from "next"

import { getAllBlogPosts } from "@/lib/blog-local"
import { withTopic } from "@/lib/blog-topics"
import { externalArticles } from "@/lib/data/articles"
import { BlogIndex } from "@/components/blog/blog-index"
import { CompactRow } from "@/components/cards/index-row"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thoughts on engineering, identity & access management, open source, and security.",
}

export default function BlogPage() {
  const posts = getAllBlogPosts().map(withTopic)
  // Posts arrive newest first, so the span of the archive is its two ends.
  const newest = posts[0]?.year ?? ""
  const oldest = posts[posts.length - 1]?.year ?? ""

  return (
    <>
      <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pt-[var(--space-block)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1 className="brush m-0 text-[clamp(3.5rem,9vw,8.25rem)]">
            Writing
          </h1>
          <p className="meta pb-3 text-muted-foreground">
            {posts.length} posts · {oldest}–{newest}
          </p>
        </div>
        <p className="lede mt-8 max-w-[620px] text-muted-foreground">
          Posts on identity, the front end, and the tools in between.
        </p>
      </section>

      <BlogIndex posts={posts} />

      {externalArticles.length > 0 && (
        <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pb-[var(--space-section)]">
          <p className="eyebrow mb-4 text-faint">Published elsewhere</p>
          {externalArticles.map((article) => (
            <CompactRow
              key={article.url}
              lead={article.date}
              title={article.title}
              trail={article.source}
              href={article.url}
              leadWidth="md"
              external
            />
          ))}
        </section>
      )}
    </>
  )
}
