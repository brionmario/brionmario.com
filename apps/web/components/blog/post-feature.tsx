import Link from "next/link"

import { Banner } from "@/components/blog/post-card"
import { ArrowRing } from "@/components/ui/arrow-link"

interface PostFeatureProps {
  title: string
  description?: string
  meta: string
  href: string
  image?: string
}

/** The newest post, given the full width above the grid. */
export function PostFeature({
  title,
  description,
  meta,
  href,
  image,
}: PostFeatureProps) {
  return (
    <Link
      href={href}
      className="group grid overflow-hidden rounded-lg bg-card ring-1 ring-border transition-shadow duration-200 hover:ring-2 hover:ring-primary lg:grid-cols-2"
    >
      <span className="flex flex-col items-start p-[clamp(28px,4vw,56px)]">
        <span className="text-muted-foreground">Latest · {meta}</span>
        <h2 className="section-title mt-3 mb-0 text-balance">{title}</h2>
        {description && (
          <span className="mt-4 mb-8 block text-[21px] leading-[1.55] text-muted-foreground">
            {description}
          </span>
        )}
        <span className="mt-auto">
          <ArrowRing />
        </span>
      </span>
      {image && (
        <span className="relative order-first block aspect-[16/10] overflow-hidden lg:order-none lg:aspect-auto lg:min-h-[440px]">
          <Banner src={image} priority sizes="(min-width: 1024px) 42vw, 88vw" />
        </span>
      )}
    </Link>
  )
}
