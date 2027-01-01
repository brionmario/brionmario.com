import type { Metadata } from "next"

import { BlogIndex } from "@/components/blog/blog-index"
import { PostRow } from "@/components/blog/post-row"
import { PageHeader, SplitSection } from "@/components/layout/section-heading"
import { getAllBlogPosts } from "@/lib/blog-local"
import { withTopic } from "@/lib/blog-topics"
import { externalArticles } from "@/lib/data/articles"
import { formatDate, plainTitle } from "@/lib/format"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thoughts on engineering, identity & access management, open source, and security.",
}

export default function BlogPage() {
  const posts = getAllBlogPosts()
  const index = posts.map(withTopic).map((post, position) => ({
    slug: post.slug,
    title: plainTitle(post.title),
    topic: post.topic,
    meta: [
      formatDate(post.date, { month: "long", day: "numeric", year: "numeric" }),
      post.readingTime,
    ]
      .filter(Boolean)
      .join(" · "),
    description: position === 0 ? post.description : undefined,
    image: post.bannerImage,
    coverFills: post.coverFills,
  }))

  return (
    <>
      <PageHeader
        title="Writing"
        lede="Posts on identity, the front end, and the tools in between."
      />

      <BlogIndex posts={index} />

      {externalArticles.length > 0 && (
        <div className="pt-24">
          <SplitSection title="Published elsewhere">
            <div className="-mt-6 [&>a:first-child]:border-t-0">
              {externalArticles.map((article) => (
                <PostRow
                  key={article.url}
                  title={article.title.replace(/'/g, "’")}
                  note={`${article.source}, ${article.date}`}
                  href={article.url}
                />
              ))}
            </div>
          </SplitSection>
        </div>
      )}
      <div className="h-12" />
    </>
  )
}
