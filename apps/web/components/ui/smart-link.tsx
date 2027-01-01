import Link from "next/link"
import type { ComponentProps } from "react"

export interface SmartLinkProps extends Omit<ComponentProps<"a">, "href"> {
  href: string
}

/**
 * One link component for every destination: client navigation inside the site,
 * a new tab for other sites and for the papers, and a plain anchor for the
 * rest (`mailto:`, downloads).
 */
export function SmartLink({ href, ...props }: SmartLinkProps) {
  const isFile = /\.pdf$/.test(href)

  if (href.startsWith("/") && !isFile) {
    return <Link href={href} {...props} />
  }

  if (/^https?:/.test(href) || (isFile && !props.download)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    )
  }

  return <a href={href} {...props} />
}
