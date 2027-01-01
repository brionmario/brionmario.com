import { ArrowRight } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"

import { SmartLink, type SmartLinkProps } from "@/components/ui/smart-link"

/** The outlined circle. Decorative: the words beside it carry the meaning. */
export function ArrowRing({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-[52px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-border-strong transition-colors duration-200 group-hover:border-primary",
        className
      )}
    >
      <ArrowRight className="size-5" />
    </span>
  )
}

/** The site's "carry on" link: a few words and an arrow in a circle. */
export function ArrowLink({ className, children, ...props }: SmartLinkProps) {
  return (
    <SmartLink
      className={cn(
        "group inline-flex items-center gap-[18px] font-medium",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <ArrowRing />
    </SmartLink>
  )
}
