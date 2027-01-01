"use client"

import { Play } from "lucide-react"
import { useState } from "react"

import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics"
import {
  embedUrl,
  thumbnailUrl,
  type CommunityEngagement,
} from "@/lib/data/community"

interface TalkPlayerProps {
  engagement: CommunityEngagement
  className?: string
}

/**
 * Click-to-play YouTube facade. Nothing from youtube.com loads until the
 * visitor asks for it, only the still frame.
 */
export function TalkPlayer({ engagement, className }: TalkPlayerProps) {
  const [playing, setPlaying] = useState(false)

  const thumbnail = thumbnailUrl(engagement)
  const src = embedUrl(engagement, true)
  if (!src || !thumbnail) return null

  if (playing) {
    return (
      <iframe
        src={src}
        title={engagement.talk}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className={className ?? "absolute inset-0 size-full border-0"}
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => {
        // The only moment a watch is observable: the facade means nothing
        // reaches youtube.com, and so nothing reaches analytics, until now.
        trackEvent(ANALYTICS_EVENTS.talkPlay, {
          talk_id: engagement.id,
          talk_title: engagement.talk,
        })
        setPlaying(true)
      }}
      aria-label={`Play “${engagement.talk}”`}
      className="group absolute inset-0 flex size-full items-center justify-center border-0 bg-transparent p-0"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumbnail}
        alt=""
        className="absolute inset-0 size-full object-cover opacity-55 transition-opacity duration-300 group-hover:opacity-70"
      />
      <span className="relative flex min-h-[60px] items-center gap-3 rounded-full bg-[#ff7f5c] px-8 font-medium text-[#1b1c20] transition-opacity duration-200 group-hover:opacity-90">
        <Play className="size-4 shrink-0 fill-current" aria-hidden />
        Play the talk
      </span>
    </button>
  )
}
