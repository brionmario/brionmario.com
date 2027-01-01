import { KeyRound } from "lucide-react"
import type { ReactNode } from "react"

import { ArrowLink } from "@/components/ui/arrow-link"

export const THUNDERID_URL = "https://github.com/thunder-id/thunderid"

interface FeatureCardProps {
  /** The title element, so the card can sit under a page or a section. */
  heading: "h2" | "h3"
  description: string
  children?: ReactNode
}

/**
 * The ThunderID card, which leads both the home page and the Projects index:
 * what it is on the left, what people actually see of it on the right.
 */
export function FeatureCard({
  heading: Heading,
  description,
  children,
}: FeatureCardProps) {
  return (
    <div className="flex flex-wrap rounded-lg bg-card">
      <div className="flex min-w-0 flex-[1.2_1_min(100%,380px)] flex-col items-start gap-5 p-[clamp(32px,4vw,56px)]">
        <Heading className="m-0 text-[clamp(1.875rem,2.5vw,2.25rem)] leading-[1.25] font-medium tracking-[-0.012em]">
          ThunderID
        </Heading>
        <p className="m-0 max-w-[480px] text-[21px] leading-[1.55] text-muted-foreground">
          {description}
        </p>
        {children}
        <ArrowLink href={THUNDERID_URL} className="mt-auto pt-5">
          Visit ThunderID on GitHub
        </ArrowLink>
      </div>
      <SignInMock />
    </div>
  )
}

/** A drawing of a sign-in form, not a form: nothing in it is interactive. */
function SignInMock() {
  const row =
    "rounded-sm px-4 py-[13px] text-center text-[17px] leading-[1.6] font-medium"

  return (
    <div
      aria-hidden
      className="flex min-w-0 flex-[1_1_min(100%,340px)] items-center justify-center p-[clamp(24px,4vw,56px)]"
    >
      <div className="flex w-full max-w-[340px] flex-col gap-3.5 rounded-lg border border-border bg-popover p-8">
        <span className="text-2xl font-medium">Sign in</span>
        <span className="text-[17px] leading-[1.45] text-muted-foreground">
          to the app someone else built
        </span>
        <span className="mt-1.5 rounded-sm border-[1.5px] border-border-strong px-4 py-[13px] text-[17px] text-muted-foreground">
          you@example.com
        </span>
        <span className={`${row} bg-[#ff7f5c] text-[#1b1c20]`}>Continue</span>
        <span
          className={`${row} flex items-center justify-center gap-2.5 border-[1.5px] border-border-strong`}
        >
          <KeyRound className="size-5" />
          Use a passkey
        </span>
      </div>
    </div>
  )
}
