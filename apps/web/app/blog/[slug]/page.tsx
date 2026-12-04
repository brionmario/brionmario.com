import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  User,
} from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { getAllBlogPosts, getAllBlogSlugs, getBlogPost } from "@/lib/blog-local"
import { withTopic } from "@/lib/blog-topics"
import { CompactRow } from "@/components/cards/index-row"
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
  const related = getAllBlogPosts()
    .map(withTopic)
    .filter(
      (candidate) =>
        candidate.slug !== post.slug && candidate.topic === post.topic
    )
    .slice(0, 3)

  return (
    <article>
      {/*
        The one page where the measure governs rather than the gutter: a
        centred column with the metadata stacked above it rather than beside,
        so the column never narrows to make room for a rail. 880px rather than
        a tighter prose measure because these posts are mostly technical — code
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
        <section className="mx-auto max-w-[1040px] px-6 pt-[var(--space-section)] pb-[var(--space-section)]">
          <h2 className="section-title mt-0 mb-12">Keep reading</h2>
          <div className="border-t border-border">
            {related.map((item) => (
              <CompactRow
                key={item.slug}
                lead={item.day}
                title={item.title}
                trail={<ArrowRight className="size-4 shrink-0" aria-hidden />}
                href={`/blog/${item.slug}`}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
