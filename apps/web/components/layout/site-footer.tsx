import { EmailLink } from "@/components/layout/email-link"
import { SmartLink } from "@/components/ui/smart-link"
import { socialLinks } from "@/lib/data/socials"

const SOURCE_URL = "https://github.com/brionmario/brionmario.com"

const smallPrint = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Source", href: SOURCE_URL },
]

export function SiteFooter() {
  const elsewhere = socialLinks
    .filter((social) => social.show)
    .map((social) => ({ label: social.label, href: social.url }))

  return (
    <footer className="border-t border-border text-[17px] text-muted-foreground">
      <div className="shell flex flex-col gap-4 py-10">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-4">
          <EmailLink className="font-medium text-foreground hover:text-primary" />
          <LinkRow label="Elsewhere" links={elsewhere} />
        </div>
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-4">
          <span>
            © {new Date().getFullYear()} Brion Mario, Colombo, Sri Lanka
          </span>
          <LinkRow label="About this site" links={smallPrint} />
        </div>
      </div>
    </footer>
  )
}

function LinkRow({
  label,
  links,
}: {
  label: string
  links: Array<{ label: string; href: string }>
}) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((link) => (
        <SmartLink key={link.href} href={link.href}>
          {link.label}
        </SmartLink>
      ))}
    </nav>
  )
}
