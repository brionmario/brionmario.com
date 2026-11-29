import { Lora, Poppins } from "next/font/google"

import { cn } from "@workspace/ui/lib/utils"

import "./claude.css"

/*
 * Poppins for headings, Lora for body — the two faces the Anthropic brand
 * guidelines name. They are loaded here rather than in the root layout so the
 * exploration carries no weight on the live pages.
 */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-lora",
})

export default function DesignLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={cn("claude-design", poppins.variable, lora.variable)}>
      {children}
    </div>
  )
}
