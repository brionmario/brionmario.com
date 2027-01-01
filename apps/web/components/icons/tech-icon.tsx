import {
  SiCss,
  SiCypress,
  SiDart,
  SiGatsby,
  SiGo,
  SiGulp,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiKotlin,
  SiNextdotjs,
  SiPhp,
  SiPython,
  SiSass,
  SiSwift,
  SiTailwindcss,
  SiTurborepo,
  SiTypescript,
} from "@icons-pack/react-simple-icons"
import type { ComponentType, CSSProperties, SVGProps } from "react"

import { cn } from "@workspace/ui/lib/utils"

interface Tech {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  /** The mark's own brand colour. */
  color: string
  /** For marks whose brand colour is too dark to see on the dark theme. */
  darkColor?: string
}

/** Keyed by the names in `lib/project-tech.ts`. */
const TECH: Record<string, Tech> = {
  CSS: { icon: SiCss, color: "#663399", darkColor: "#9B6FD4" },
  Cypress: { icon: SiCypress, color: "#3FA37C", darkColor: "#69D3A7" },
  Dart: { icon: SiDart, color: "#0175C2" },
  Gatsby: { icon: SiGatsby, color: "#663399", darkColor: "#9B6FD4" },
  Go: { icon: SiGo, color: "#00ADD8" },
  Gulp: { icon: SiGulp, color: "#CF4647" },
  HTML: { icon: SiHtml5, color: "#E34F26" },
  JavaScript: { icon: SiJavascript, color: "#B39B00", darkColor: "#F7DF1E" },
  jQuery: { icon: SiJquery, color: "#0769AD", darkColor: "#3D9BDD" },
  Kotlin: { icon: SiKotlin, color: "#7F52FF" },
  "Next.js": { icon: SiNextdotjs, color: "#000000", darkColor: "#FFFFFF" },
  PHP: { icon: SiPhp, color: "#777BB4" },
  Python: { icon: SiPython, color: "#3776AB", darkColor: "#5A9FD4" },
  Sass: { icon: SiSass, color: "#CC6699" },
  Swift: { icon: SiSwift, color: "#F05138" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  Turborepo: { icon: SiTurborepo, color: "#FF1E56" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
}

/** A technology's logo. Decoration: the name beside it carries the meaning. */
export function TechIcon({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  const entry = TECH[name]
  if (!entry) return null

  const { icon: Icon, color, darkColor = color } = entry
  return (
    <Icon
      aria-hidden
      focusable="false"
      className={cn(
        "text-[var(--tech)] dark:text-[var(--tech-dark)]",
        className
      )}
      style={{ "--tech": color, "--tech-dark": darkColor } as CSSProperties}
    />
  )
}
