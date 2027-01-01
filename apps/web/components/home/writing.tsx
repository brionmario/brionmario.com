import Link from "next/link"

import { PairHeading } from "@/components/layout/section-heading"
import { ArrowLink } from "@/components/ui/arrow-link"
import { getAllBlogPosts } from "@/lib/blog-local"
import { formatDate, plainTitle } from "@/lib/format"

export function Writing() {
  const posts = getAllBlogPosts()

  return (
    <section className="shell pt-[var(--space-section)]">
      <PairHeading
        title="What I’ve been writing."
        sub={`${posts.length} posts on identity, front ends and tooling.`}
        action={<ArrowLink href="/blog">Read the blog</ArrowLink>}
      />

      <div className="mt-12 border-b border-border">
        {posts.slice(0, 3).map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="flex flex-wrap justify-between gap-x-12 gap-y-2 border-t border-border py-8"
          >
            <div className="max-w-[700px] flex-[1_1_min(100%,420px)]">
              <h3 className="m-0 text-[25px] leading-[1.3] font-medium tracking-[-0.005em]">
                {plainTitle(post.title)}
              </h3>
              {post.description && (
                <p className="mt-2 mb-0 text-muted-foreground">
                  {post.description}
                </p>
              )}
            </div>
            <span className="pt-1 text-muted-foreground">
              {formatDate(post.date, { month: "long", year: "numeric" })}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
