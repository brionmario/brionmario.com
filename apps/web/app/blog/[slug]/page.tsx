import { ArrowLeft, ArrowUpRight, Calendar, Clock, User } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { getAllBlogPosts, getAllBlogSlugs, getBlogPost } from "@/lib/blog-local"
import { withTopic } from "@/lib/blog-topics"
import { PostCard } from "@/components/cards/post-card"
import { MarkdownBody } from "@/components/blog/markdown-body"
import { MetaChip, MetaItem, MetaRow } from "@/components/ui/meta-row"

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
    title: post.title,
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

  return (
    <article>
      {/*
        The one page where the measure governs rather than the gutter: a
        centred column with the metadata stacked above it rather than beside,
        so the column never narrows to make room for a rail. 880px rather than
        a tighter prose measure because these posts are mostly technical: code
        blocks and terminal output need the room more than the prose does.
      */}
      <section className="mx-auto max-w-[880px] px-6 pt-[var(--space-block)]">
        <Link
          href="/blog"
          className="meta inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4 shrink-0" aria-hidden />
          All writing
        </Link>

        <MetaRow className="mt-10">
          <MetaChip>{post.topic}</MetaChip>
          <MetaItem icon={Calendar}>
            {post.day}, {post.year}
          </MetaItem>
          <MetaItem icon={User}>Brion Mario</MetaItem>
          {post.readingTime && (
            <MetaItem icon={Clock}>{post.readingTime}</MetaItem>
          )}
        </MetaRow>

        <h1 className="mt-6 text-[clamp(2.125rem,4.6vw,3.375rem)] leading-[1.15] font-medium tracking-[-0.015em] text-pretty">
          {post.title}
        </h1>

        {post.description && (
          <p className="lede mt-7 text-pretty text-muted-foreground">
            {post.description}
          </p>
        )}
      </section>

      <section className="mx-auto max-w-[880px] px-6 pt-[var(--space-block)]">
        <MarkdownBody>{post.content}</MarkdownBody>

        <div className="meta mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-7 text-muted-foreground">
          <span>
            {post.topic} · {post.year}
          </span>
          <a
            href="https://medium.com/@brionmario"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
          >
            Read on Medium
            <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
          </a>
        </div>
      </section>

      {related.length > 0 && (
        /* The same frames as the index this post came from, in the index's
           own container rather than the article measure, since the footer should
           look like going back to the contact sheet, not like a list bolted
           to the end of the prose. */
        <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pt-[var(--space-section)] pb-[var(--space-section)]">
          <div className="mb-12 flex items-baseline gap-5">
            <h2 className="section-title m-0 shrink-0">Keep reading</h2>
            <span aria-hidden className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PostCard
                key={item.slug}
                title={item.title}
                href={`/blog/${item.slug}`}
                image={item.bannerImage}
                date={item.day}
                topic={item.topic}
                fallback={item.topic}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
