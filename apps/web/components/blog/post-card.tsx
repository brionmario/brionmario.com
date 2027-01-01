import Image from "next/image"
import Link from "next/link"

/** Softens the banner's top and bottom edges into the blur behind it. */
const FEATHER =
  "linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent)"

interface PostCardProps {
  title: string
  /** The quiet line under the cover: a date and a reading time. */
  meta: string
  href: string
  image?: string
  /** Fills the card with the cover, for art that survives a tall crop. */
  fill?: boolean
  /** For the first row, which is above the fold. */
  priority?: boolean
}

/**
 * A post as a tall cover. The covers are wide Medium banners with words in
 * them, so most are shown whole rather than cropped.
 */
export function PostCard({
  title,
  meta,
  href,
  image,
  fill,
  priority,
}: PostCardProps) {
  return (
    <Link href={href} className="group block">
      <span className="relative block aspect-[3/4] overflow-hidden rounded-lg bg-card ring-1 ring-border transition-shadow duration-200 group-hover:ring-2 group-hover:ring-primary">
        {image && fill && (
          <Image
            src={image}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 60vw, (min-width: 640px) 90vw, 180vw"
            className="object-cover"
          />
        )}
        {image && !fill && <Banner src={image} priority={priority} />}
      </span>
      <span className="mt-6 block text-muted-foreground">{meta}</span>
      <h2 className="item-title mt-2 mb-0 text-pretty">{title}</h2>
    </Link>
  )
}

/**
 * A whole banner across the middle of the card. Above and below it sit mirror
 * images, stretched until only the banner's outermost strip is in view, so its
 * own background runs on to the edges of the card. The blur hides the stretch.
 */
export function Banner({
  src,
  priority,
  sizes = "(min-width: 1024px) 27vw, (min-width: 640px) 42vw, 88vw",
}: {
  src: string
  priority?: boolean
  sizes?: string
}) {
  const copy = { src, alt: "", width: 64, height: 34, sizes: "64px" }

  return (
    <span className="absolute inset-x-0 top-1/2 block -translate-y-1/2">
      <span className="absolute -inset-x-6 inset-y-0 blur-[14px]">
        <Image
          {...copy}
          className="absolute bottom-full left-0 h-[1000%] w-full max-w-none -scale-y-100"
        />
        <Image {...copy} className="absolute inset-0 size-full max-w-none" />
        <Image
          {...copy}
          className="absolute top-full left-0 h-[1000%] w-full max-w-none -scale-y-100"
        />
      </span>
      <Image
        src={src}
        alt=""
        width={800}
        height={420}
        priority={priority}
        sizes={sizes}
        className="relative block h-auto w-full"
        style={{ maskImage: FEATHER }}
      />
    </span>
  )
}
