import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { MarkdownBody } from "@/components/blog/markdown-body"
import { PostRow } from "@/components/blog/post-row"
import { BackLink } from "@/components/layout/section-heading"
import { getAllBlogPosts, getAllBlogSlugs, getBlogPost } from "@/lib/blog-local"
import { withTopic } from "@/lib/blog-topics"
import { formatDate, plainTitle } from "@/lib/format"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}

  return {
    title: plainTitle(post.title),
    description: post.description,
    openGraph: post.bannerImage ? { images: [post.bannerImage] } : undefined,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const raw = getBlogPost(slug)
  if (!raw) notFound()

  const post = withTopic(raw)

  /*
   * Nearest three, by tags first.
   *
   * Topic alone put eleven identity posts in one bucket and then took whatever
   * three came out on top, which is barely better than picking at random. The
   * Medium tags recovered into content/blog-tags.json are far narrower: a
   * post tagged Gatsby and Cypress finds the other testing posts rather than
   * every front-end post ever written, so shared tags lead, topic breaks the
   * tie, and the more recent post wins when neither separates them.
   */
  const related = getAllBlogPosts()
    .map(withTopic)
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      candidate,
      score:
        candidate.tags.filter((tag) => post.tags.includes(tag)).length * 10 +
        (candidate.topic === post.topic ? 1 : 0),
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.candidate.date).getTime() -
          new Date(a.candidate.date).getTime()
    )
    .slice(0, 3)
    .map((entry) => entry.candidate)

  /*
   * The one page where the measure governs rather than the gutter: a single
   * centred column, narrow enough that the eye never loses its line.
   */
  return (
    <>
      <article className="mx-auto max-w-[808px] px-6 pt-[var(--space-top)]">
        <header className="border-b border-border pb-8">
          <BackLink href="/blog">All writing</BackLink>
          <h1 className="mt-10 mb-0 text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.15] font-medium tracking-[-0.018em] text-balance [overflow-wrap:anywhere]">
            {plainTitle(post.title)}
          </h1>
          {post.description && (
            <p className="lede mt-6 mb-0">{post.description}</p>
          )}
          <p className="mt-7 mb-0 text-muted-foreground">
            {formatDate(post.date, {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
            , by Brion Mario
          </p>
        </header>

        <div className="pt-14">
          <MarkdownBody>{post.content}</MarkdownBody>
        </div>

        <footer className="pt-6">
          <a
            href="https://medium.com/@brionmario"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link font-medium"
          >
            Read on Medium
          </a>
        </footer>
      </article>

      {related.length > 0 && (
        <section className="mx-auto max-w-[808px] px-6 pt-24 pb-[var(--space-section)]">
          <h2 className="item-title mt-0 mb-6">Keep reading</h2>
          <div className="border-b border-border">
            {related.map((item) => (
              <PostRow
                key={item.slug}
                title={plainTitle(item.title)}
                note={`${item.day}, ${item.year}`}
                href={`/blog/${item.slug}`}
              />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
