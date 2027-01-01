import { ColomboClock, ColomboNow } from "@/components/layout/footer-colombo"
import { EmailLink } from "@/components/layout/email-link"
import { SmartLink } from "@/components/ui/smart-link"
import { navLinks } from "@/lib/data/nav"
import { socialLinks } from "@/lib/data/socials"

const SOURCE_URL = "https://github.com/brionmario/brionmario.com"

type FooterLink = { label: string; href: string }

const smallPrint: FooterLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Source", href: SOURCE_URL },
]

const elsewhere: FooterLink[] = socialLinks
  .filter((social) => social.show)
  .map((social) => ({ label: social.label, href: social.url }))

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="shell relative z-10 flex flex-wrap justify-between gap-x-16 gap-y-12 pt-16 md:pt-[88px]">
        <div className="flex max-w-[620px] flex-col items-start gap-5 md:gap-7">
          <ColomboClock />
          <EmailLink className="text-link py-1.5 text-[clamp(1.25rem,1.7vw,1.5rem)] leading-normal font-medium" />
        </div>
        <div className="flex gap-[72px] md:gap-[88px]">
          <LinkColumn label="This site" links={navLinks} />
          <LinkColumn label="Elsewhere" links={elsewhere} />
        </div>
      </div>

      <div className="mt-[72px] lg:mt-2">
        <ColomboNow />
      </div>

      {/* The ground the city stands on: the same mix as the drawing's, pulled
          up a pixel so no seam shows between the two. */}
      <div className="relative -mt-px bg-[color-mix(in_oklab,var(--foreground)_20%,var(--background))] text-[16px]">
        <div className="shell flex flex-wrap items-center justify-between gap-x-10 pt-2.5 pb-5">
          <p className="m-0 py-2.5">
            © {new Date().getFullYear()} Brion Mario, Colombo, Sri Lanka
          </p>
          <nav aria-label="About this site" className="flex flex-wrap gap-x-6">
            {smallPrint.map((link) => (
              <SmartLink
                key={link.href}
                href={link.href}
                // Orange is too faint on this ground, so hover underlines.
                className="py-2.5 underline-offset-4 hover:text-foreground hover:underline"
              >
                {link.label}
              </SmartLink>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}

function LinkColumn({ label, links }: { label: string; links: FooterLink[] }) {
  return (
    <nav aria-label={label} className="flex flex-col items-start gap-0.5">
      <p className="m-0 mb-1.5 text-[15px] leading-normal font-medium text-muted-foreground">
        {label}
      </p>
      {links.map((link) => (
        <SmartLink
          key={link.href}
          href={link.href}
          className="py-[5px] text-[18px] leading-normal"
        >
          {link.label}
        </SmartLink>
      ))}
    </nav>
  )
}
