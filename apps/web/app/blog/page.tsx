import type { Metadata } from "next"

import { getAllBlogPosts } from "@/lib/blog-local"
import { withTopic } from "@/lib/blog-topics"
import { externalArticles } from "@/lib/data/articles"
import { BlogIndex } from "@/components/blog/blog-index"
import { PageHeader } from "@/components/layout/section-heading"
import { CompactRow } from "@/components/cards/index-row"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thoughts on engineering, identity & access management, open source, and security.",
}

export default function BlogPage() {
  const posts = getAllBlogPosts().map(withTopic)

  return (
    <>
      <PageHeader
        eyebrow="Index / Writing"
        title="Writing"
        aside={`${posts.length} posts`}
      />

      <BlogIndex posts={posts} />

      {externalArticles.length > 0 && (
        <section className="mx-auto max-w-[1240px] px-6 pb-24 sm:px-7">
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
