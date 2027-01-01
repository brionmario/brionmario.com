"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

import { cn } from "@workspace/ui/lib/utils"

import { navLinks } from "@/lib/data/nav"

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()

  useEffect(() => {
    if (!isOpen) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  // The sheet is a list of destinations, not a shrunk copy of the bar, so the
  // type steps up to match.
  return (
    <div
      id="mobile-menu"
      className="border-b border-border bg-background/95 backdrop-blur-[14px] lg:hidden"
    >
      <nav
        aria-label="Mobile"
        className="flex flex-col px-[var(--gutter)] pt-2 pb-7"
      >
        {navLinks.map((link) => {
          const active =
            pathname === link.href || pathname.startsWith(`${link.href}/`)

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              aria-current={active ? "page" : undefined}
              className={cn(
                "py-3 text-2xl transition-colors duration-200",
                active ? "text-primary" : "text-foreground hover:text-primary"
              )}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
