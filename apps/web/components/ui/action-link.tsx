import { cn } from "@workspace/ui/lib/utils"

import { SmartLink, type SmartLinkProps } from "@/components/ui/smart-link"

type Variant = "solid" | "outline"

const base =
  "inline-flex min-h-[60px] items-center justify-center rounded-[30px] px-9 py-3 text-center font-medium transition-[opacity,border-color,color] duration-200"

const variants: Record<Variant, string> = {
  solid: "bg-foreground text-background hover:text-background hover:opacity-85",
  outline:
    "border-[1.5px] border-border-strong hover:border-primary hover:text-foreground",
}

interface ActionLinkProps extends SmartLinkProps {
  variant?: Variant
}

/** The pill button. */
export function ActionLink({
  variant = "outline",
  className,
  ...props
}: ActionLinkProps) {
  return (
    <SmartLink className={cn(base, variants[variant], className)} {...props} />
  )
}
