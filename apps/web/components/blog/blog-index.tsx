"use client"

import { useMemo, useState } from "react"

import { cn } from "@workspace/ui/lib/utils"

import { PostCard } from "@/components/cards/post-card"
import { Reveal } from "@/components/motion/reveal"
import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics"
import { ALL_TOPICS, type TopicPost } from "@/lib/blog-topics"

interface BlogIndexProps {
  posts: TopicPost[]
}

/**
 * The writing index, as a contact sheet.
 *
 * Every post arrived from Medium with a banner attached and almost none
 * arrived with a description or a reading time, so the index is built from the
 * one asset the archive actually has. There is no summary line and no clock:
 * a row built for a summary would render an empty line under all but one of
 * the posts.
 *
 * Posts are laid out in year blocks, three to a row, with no featured slot —
 * on a contact sheet every frame is the same size.
 */
export function BlogIndex({ posts }: BlogIndexProps) {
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

  const shown = useMemo(
    () =>
      topic === "All" ? posts : posts.filter((post) => post.topic === topic),
    [posts, topic]
  )

  const years = useMemo(() => {
    const groups: Array<{ year: string; posts: TopicPost[] }> = []

    for (const post of shown) {
      let group = groups.find((candidate) => candidate.year === post.year)
      if (!group) {
        group = { year: post.year, posts: [] }
        groups.push(group)
      }
      group.posts.push(post)
    }

    return groups
  }, [shown])

  return (
    <section className="mx-auto max-w-[1800px] px-[var(--gutter)] pb-[var(--space-section)]">
      <div className="flex flex-wrap gap-2.5 border-b border-border pt-10 pb-11">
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
                "meta inline-flex items-baseline gap-2 border px-5 py-2.5 transition-colors duration-200",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border-strong text-muted-foreground hover:border-foreground hover:text-foreground"
              )}
            >
              {name}
              <span className="text-[13px] opacity-70">{count}</span>
            </button>
          )
        })}
      </div>

      {years.map((group, groupIndex) => (
        <div key={group.year} className="pt-[var(--space-block)]">
          {/* The year sets the rhythm: an outlined numeral, the count, then a
              hairline running out to the gutter. */}
          <div className="mb-9 flex items-baseline gap-5">
            <span
              aria-hidden
              className="text-[clamp(2.5rem,5vw,4rem)] leading-none font-black tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_var(--border-strong)]"
            >
              {group.year}
            </span>
            <span className="meta shrink-0 text-muted-foreground">
              {group.posts.length} {group.posts.length === 1 ? "post" : "posts"}
            </span>
            <span aria-hidden className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {group.posts.map((post, index) => (
              // The stagger runs across a row and resets on the next one, so
              // no card ever waits on a delay longer than two steps.
              <Reveal
                key={post.slug}
                delay={(index % 3) * 70}
                className="h-full"
              >
                <PostCard
                  title={post.title}
                  href={`/blog/${post.slug}`}
                  image={post.bannerImage}
                  date={post.day}
                  topic={post.topic}
                  fallback={post.topic}
                  priority={groupIndex === 0 && index < 3}
                />
              </Reveal>
            ))}
          </div>
        </div>
      ))}

      {shown.length === 0 && (
        <p className="eyebrow py-16 text-center text-muted-foreground">
          Nothing filed under {topic} yet.
        </p>
      )}
    </section>
  )
}
