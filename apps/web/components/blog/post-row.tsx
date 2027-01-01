import { SmartLink } from "@/components/ui/smart-link"

interface PostRowProps {
  title: string
  /** The quiet note on the right: a topic, a date, a source. */
  note: string
  href: string
}

/** One line of a list of writing. The list draws the closing rule. */
export function PostRow({ title, note, href }: PostRowProps) {
  return (
    <SmartLink
      href={href}
      className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1 border-t border-border py-6"
    >
      <span className="max-w-[700px] flex-[1_1_min(100%,400px)] text-[22px] leading-[1.4]">
        {title}
      </span>
      <span className="text-muted-foreground">{note}</span>
    </SmartLink>
  )
}
