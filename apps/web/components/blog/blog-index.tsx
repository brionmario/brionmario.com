"use client"

import { useMemo, useState } from "react"

import { cn } from "@workspace/ui/lib/utils"

import { PostCard } from "@/components/blog/post-card"
import { PostFeature } from "@/components/blog/post-feature"
import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics"
import { ALL_TOPICS, type Topic } from "@/lib/blog-topics"

/** Only what a card shows, so the post bodies stay out of the page payload. */
export interface IndexPost {
  slug: string
  title: string
  topic: Topic
  /** "November 29, 2026 · 8 min read" */
  meta: string
  /** Sent for the newest post only, which is the one that shows it. */
  description?: string
  image?: string
  coverFills?: boolean
}

/** The writing index: the newest post large, then the rest as covers. */
export function BlogIndex({ posts }: { posts: IndexPost[] }) {
  const [topic, setTopic] = useState<string>("All")

  // Counts come from the whole archive, not the filtered view, so the chips
  // keep saying how much is behind each one while a filter is on.
  const counts = useMemo(() => {
    const tally = new Map<string, number>([["All", posts.length]])
    for (const post of posts) {
      tally.set(post.topic, (tally.get(post.topic) ?? 0) + 1)
    }
    return tally
  }, [posts])

  // A filter is a search, so its results all sit in the grid as equals.
  const feature = topic === "All" ? posts[0] : undefined
  const shown = posts.filter(
    (post) => post !== feature && (topic === "All" || post.topic === topic)
  )

  return (
    <section className="shell pt-14">
      <div
        role="group"
        aria-label="Filter posts by topic"
        className="flex flex-wrap gap-3"
      >
        {ALL_TOPICS.map((name) => {
          const active = name === topic
          const count = counts.get(name) ?? 0

          // A topic nothing is filed under would filter to an empty page.
          if (count === 0) return null

          return (
            <button
              key={name}
              type="button"
              onClick={() => {
                // Re-clicking the active chip changes nothing, so it is not
                // worth a count.
                if (!active) {
                  trackEvent(ANALYTICS_EVENTS.blogFilter, { blog_topic: name })
                }
                setTopic(name)
              }}
              aria-pressed={active}
              className={cn(
                "min-h-12 rounded-full border-[1.5px] px-[22px] text-[18px] transition-colors duration-200 hover:border-primary",
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border-strong"
              )}
            >
              {name} {count}
            </button>
          )
        })}
      </div>

      {feature && (
        <div className="mt-14">
          <PostFeature
            title={feature.title}
            description={feature.description}
            meta={feature.meta}
            href={`/blog/${feature.slug}`}
            image={feature.image}
          />
        </div>
      )}

      <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((post, index) => (
          <PostCard
            key={post.slug}
            title={post.title}
            meta={post.meta}
            href={`/blog/${post.slug}`}
            image={post.image}
            fill={post.coverFills}
            priority={index < 3}
          />
        ))}
      </div>
    </section>
  )
}
