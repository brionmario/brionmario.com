import type { Metadata } from "next"
import Link from "next/link"

import {
  LegalDocument,
  type LegalSection,
} from "@/components/layout/legal-document"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What brionmario.com collects, what it doesn't, and the third parties involved in serving the site.",
}

const EMAIL = "brionbmp@gmail.com"

const sections: LegalSection[] = [
  {
    heading: "The short version",
    body: [
      "This is a personal website. It has no accounts, no sign-up, no newsletter, no comment box and no advertising, and it does not sell or share anything about you.",
      "It does run analytics: Google Analytics, loaded through Google Tag Manager, which counts page views so I can see which writing gets read. That is the one measurement script on the site, it sets cookies, and the section below says exactly what it collects and how to refuse it. Beyond that, the only data that exists is what any web server unavoidably sees when it hands you a page, plus one preference your own browser remembers for you.",
    ],
  },
  {
    heading: "What the site stores on your device",
    body: [
      "The light/dark theme switch saves your choice in your browser's local storage so the site opens the way you left it. That value never leaves your device and is not readable by me. Clearing your browser's site data for brionmario.com removes it.",
      "Google Analytics sets its own cookies on your device to tell one visit apart from the next — typically one named _ga and a second named after this property, which persist for up to two years unless you clear them. Clearing site data removes those too, and the next section covers how to block them outright.",
      "Embedded third-party players may set their own storage once you choose to play them — see below.",
    ],
  },
  {
    heading: "What the hosting provider sees",
    body: [
      "The site is served by a hosting provider and a content delivery network. Like every web host, they process the technical request data needed to deliver a page and to keep the service secure and available:",
    ],
    bullets: [
      "IP address and approximate region derived from it",
      "The page requested, the referring page and the timestamp",
      "Browser and operating system as reported in the user-agent string",
    ],
  },
  {
    heading: "Analytics",
    body: [
      "The site loads Google Tag Manager, which in turn loads Google Analytics 4. It records a page view when you open a page and when you move between pages, and a handful of named interactions besides. What that adds up to is:",
    ],
    bullets: [
      "Approximate location — country, and often region or city — worked out from your IP address",
      "Device, browser, operating system and screen size",
      "The page viewed, how you arrived, and how long the visit lasted",
      "Three specific actions, if you take them: pressing play on an embedded talk, filtering the blog by topic, and clicking the email address in the footer. The first two record which talk and which topic. Nothing else on the site is counted, and nothing you type anywhere is",
      "A randomly generated identifier, stored in the cookies above, that links your page views into one visit",
    ],
  },
  {
    heading: "What that means, plainly",
    body: [
      "Google processes this on my behalf and I see only aggregate reports — visitor counts, popular pages, rough geography. I cannot see who you are from them, and I have not enabled Google Signals, advertising features or data sharing with other Google products.",
      "I cannot promise Google does nothing else with it. Their handling is governed by their own privacy policy, and your IP address reaches their servers in order for any of this to work, even though GA4 does not store it in the reports I see.",
      "If you would rather not be counted: any content blocker or privacy-focused browser will stop the script, Google publishes an official opt-out browser add-on, and declining or clearing cookies for this site removes the identifier. Nothing on the site breaks if you do — there is no wall, and I would rather you read the writing than appear in a chart.",
    ],
  },
  {
    heading: "Third-party embeds",
    body: [
      "A few pages embed media that loads from other companies: Instagram reels on the About page, video players on the Community page, and images from Medium's CDN and GitHub's avatar service on the blog.",
      "Where a video is involved, the thumbnail is shown first and nothing loads from the provider until you press play. Once you do, that provider receives your request and applies its own privacy policy and storage, which I neither control nor receive data from.",
    ],
  },
  {
    heading: "Email",
    body: [
      "If you email me using the address in the footer, I receive your message and whatever you put in it, held in my mail provider's inbox. I use it to reply to you and nothing else. I don't add you to any list, because there isn't one.",
    ],
  },
  {
    heading: "Children",
    body: [
      "The site is not directed at children. The analytics above make no attempt to determine anyone's age and I ask for no personal details from visitors of any age, so nothing here is knowingly collected from a child.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "Depending on where you live, you may have the right to ask what personal data is held about you, to have it corrected or erased, or to object to its processing. I keep no database of visitors of my own: what exists is the aggregate analytics described above, which is not tied to a name, plus whatever you have sent to my inbox.",
      "Because the analytics identifier is a random number in your own browser, the quickest way to exercise erasure over it is to clear this site's cookies, which orphans it immediately. For anything else, write to me and I will do what I can — and anything in my inbox I can delete on request.",
    ],
  },
  {
    heading: "Changes",
    body: [
      "If the site gains anything that changes this picture — analytics, a contact form, a comment system — this page will be updated before or at the same time, and the date above will change with it.",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <LegalDocument
      eyebrow="Legal / Privacy"
      title="Privacy"
      lede="A personal site with no accounts and no advertising, and one analytics script that counts page views. Here is the full account of what that leaves."
      updated="29 November 2026"
      sections={sections}
      footnote={
        <>
          Questions about any of this? Write to{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="text-foreground underline underline-offset-4 hover:text-primary"
          >
            {EMAIL}
          </a>
          . The companion document is the{" "}
          <Link
            href="/terms"
            className="text-foreground underline underline-offset-4 hover:text-primary"
          >
            Terms of Service
          </Link>
          .
        </>
      }
    />
  )
}
