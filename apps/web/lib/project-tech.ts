import type { Project } from "./data/projects"

/**
 * GitHub's languages and topics, as the technology each one names. Topics that
 * are about the repo rather than what it is built with (`starter`, `heroku`)
 * are left off, so they never show.
 */
const NAMES: Record<string, string> = {
  css: "CSS",
  cypress: "Cypress",
  dart: "Dart",
  gatsby: "Gatsby",
  go: "Go",
  gulp: "Gulp",
  html: "HTML",
  html5: "HTML",
  javascript: "JavaScript",
  jquery: "jQuery",
  kotlin: "Kotlin",
  nextjs: "Next.js",
  php: "PHP",
  python: "Python",
  sass: "Sass",
  scss: "Sass",
  swift: "Swift",
  tailwindcss: "Tailwind CSS",
  turborepo: "Turborepo",
  typescript: "TypeScript",
}

/** What a repo is built with: its main language, then any topics that say. */
export function technologiesOf(project: Project): string[] {
  const { language, tags } = project
  const topics = tags.flatMap((tag) => NAMES[tag.toLowerCase()] ?? [])
  const main = language ? [NAMES[language.toLowerCase()] ?? language] : []
  return [...new Set([...main, ...topics])]
}
