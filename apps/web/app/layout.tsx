import type { Metadata } from "next"
import localFont from "next/font/local"
import { Figtree, JetBrains_Mono } from "next/font/google"

import "@workspace/ui/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { GoogleTagManager } from "@/components/analytics/google-tag-manager"
import { SiteHeader } from "@/components/nav/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { yearsOfExperience } from "@/lib/experience"
import { cn } from "@workspace/ui/lib/utils"

const goodBrush = localFont({
  src: "../fonts/good-brush.woff",
  variable: "--font-brush",
})

// One family for the whole interface. Figtree is open and even at text sizes,
// and the pages lean on its lighter weights: 400 for headings, 500 for emphasis.
const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: "Brion Mario",
    template: "%s | Brion Mario",
  },
  description: `Fullstack Engineer with ${yearsOfExperience()}+ years of experience building scalable, secure software. Open source contributor, speaker, and security researcher.`,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://brionmario.com",
    siteName: "Brion Mario",
    title: "Brion Mario",
    description: "Fullstack Engineer. Open Source. Security Research.",
    images: [
      {
        url: "https://avatars.githubusercontent.com/brionmario?v=4&s=1200",
        width: 1200,
        height: 630,
        alt: "Brion Mario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brion Mario",
    description: "Fullstack Engineer. Open Source. Security Research.",
    creator: "@brion_mario",
  },
  icons: {
    icon: [
      {
        url: "/images/favicon-light/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/favicon-light/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/favicon-dark/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/images/favicon-dark/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: [
      {
        url: "/images/favicon-light/apple-touch-icon.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/favicon-dark/apple-touch-icon.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
  manifest: "/images/favicon-light/site.webmanifest",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        jetbrainsMono.variable,
        figtree.variable,
        goodBrush.variable
      )}
    >
      <body className="overflow-x-clip font-sans">
        <ThemeProvider>
          <SiteHeader />
          <main className="min-h-screen">{children}</main>
          <SiteFooter />
        </ThemeProvider>
        {/*
          Measurement loads last: the container is not needed to render the
          page, and it stays absent entirely unless
          NEXT_PUBLIC_GTM_CONTAINER_ID is set.
        */}
        <GoogleTagManager />
      </body>
    </html>
  )
}
