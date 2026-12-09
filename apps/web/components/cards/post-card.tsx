import Image from "next/image"
import Link from "next/link"

/**
 * One cell of the writing contact sheet.
 *
 * Every post carried its artwork across from Medium and almost none carried a
 * summary, so the picture is the row, and there is deliberately no description
 * line here to leave blank. Greyscale at raised contrast pulls a decade of
 * uneven banner art into one family; colour returns on hover.
 */
interface PostCardProps {
  title: string
  href: string
  image?: string
  /** "Jul 2024": the short date shown under the title. */
  date: string
  topic: string
  /** Fallback word for the brush panel when a post has no artwork. */
  fallback: string
  /** The first row is above the fold and should not wait for the observer. */
  priority?: boolean
}

export function PostCard({
  title,
  href,
  image,
  date,
  topic,
  fallback,
  priority = false,
}: PostCardProps) {
  return (
    /* A column so the date can be pushed to the bottom: titles run from one
       line to five, and without this the meta under each card in a row sits
       at a different depth. */
    <Link href={href} className="group flex h-full flex-col">
      <span className="relative block aspect-[16/10] overflow-hidden border border-border bg-card">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover contrast-[1.05] grayscale transition-[filter] duration-[420ms] ease-out group-hover:contrast-100 group-hover:grayscale-0"
          />
        ) : (
          /* Posts without artwork keep the brush panel rather than a grey
             rectangle, so a gap in the archive still looks intentional. */
          <span className="brush absolute inset-0 flex items-center justify-center p-6 text-center text-[clamp(2.5rem,6vw,4rem)] leading-[0.95] text-primary opacity-90">
            {fallback}
          </span>
        )}
      </span>

      <h3 className="card-title mt-5 mb-0 text-[21px] text-pretty transition-colors duration-200 group-hover:text-primary">
        {title}
      </h3>
      <p className="meta mt-auto pt-2.5 text-muted-foreground">
        {date} · {topic}
      </p>
    </Link>
  )
}
