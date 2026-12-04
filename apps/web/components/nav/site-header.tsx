"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

import { cn } from "@workspace/ui/lib/utils"

import { Wordmark } from "@/components/icons/wordmark"
import { MobileMenu } from "./mobile-menu"
import { ThemeToggle } from "./theme-toggle"

export const navLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/community", label: "Community" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  // At rest the bar is nothing at all, so the hero runs to the top of the
  // window. It only takes on a surface once the page has moved under it, and
  // tightens at the same time.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close the sheet on navigation, so a link never leaves it hanging.
  useEffect(() => setMobileOpen(false), [pathname])

  const opaque = scrolled || mobileOpen

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        opaque ? "bg-background/80 backdrop-blur-[14px]" : "bg-transparent"
      )}
    >
      {/*
        Three columns rather than space-between: the nav is centred on the page
        and stays centred, instead of drifting with the width of the links on
        either side of it.
      */}
      <div
        className={cn(
          "grid grid-cols-[1fr_auto_1fr] items-center gap-6 px-[var(--gutter)] transition-[height] duration-300 ease-out",
          scrolled ? "h-[62px]" : "h-[84px]"
        )}
      >
        <Link
          href="/"
          className="justify-self-start transition-opacity hover:opacity-70"
          aria-label="Brion Mario — home"
        >
          <Wordmark
            className={cn(
              "w-auto transition-[height] duration-300 ease-out",
              scrolled ? "h-[24px] sm:h-[26px]" : "h-[26px] sm:h-[32px]"
            )}
          />
        </Link>

        {/* 18px at 40px apart: the nav reads as a considered set of
            destinations rather than a row of small buttons. */}
        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`)

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "py-2 text-[18px] leading-[1.4] font-medium transition-colors duration-200",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center justify-self-end">
          <span
            aria-hidden="true"
            className="mr-4 hidden h-[18px] w-px bg-border md:block"
          />
          <ThemeToggle />
          <MenuButton
            open={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          />
        </div>
      </div>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}

/**
 * Two rules that fold into a cross. Drawn here rather than pulled from an icon
 * set so it keeps the hard, square-cut edges the rest of the site is built on.
 */
function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className="relative ml-1 inline-flex size-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground md:hidden"
    >
      <span
        className={cn(
          "absolute h-px w-[18px] bg-current transition-transform duration-300 ease-out",
          open ? "rotate-45" : "-translate-y-[3px]"
        )}
      />
      <span
        className={cn(
          "absolute h-px w-[18px] bg-current transition-transform duration-300 ease-out",
          open ? "-rotate-45" : "translate-y-[3px]"
        )}
      />
    </button>
  )
}
