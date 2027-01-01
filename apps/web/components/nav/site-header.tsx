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
          "shell grid grid-cols-[1fr_auto_1fr] items-center gap-6 transition-[height] duration-300 ease-out",
          scrolled ? "h-[62px]" : "h-[84px]"
        )}
      >
        <Link
          href="/"
          className="justify-self-start transition-opacity hover:text-foreground hover:opacity-70"
          aria-label="Brion Mario, home"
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
        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`)

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "border-b-2 py-2 text-[18px] leading-[1.4] font-medium transition-colors duration-200",
                  active
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="col-start-3 flex items-center gap-2 justify-self-end">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="min-h-11 rounded-full border-[1.5px] border-border-strong px-3.5 text-[17px] font-medium lg:hidden"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
          <ThemeToggle />
        </div>
      </div>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}
