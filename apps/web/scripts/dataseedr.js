#!/usr/bin/env node
/**
 * Data Seeder — fetches the GitHub repos tagged with the 'featured-project'
 * topic and generates lib/data/autogen/gh-projects.ts, which *is* the projects
 * page. Tag a repo on GitHub, re-run this, and it appears on the site.
 *
 * Usage:
 *   node scripts/dataseedr.js
 *   node scripts/dataseedr.js --dry-run              # list matches, write nothing
 *   node scripts/dataseedr.js --topic=portfolio      # match a different topic
 *   node scripts/dataseedr.js --token=<GitHub PAT>
 *   node scripts/dataseedr.js --token=<PAT> --owner=someoneelse
 */

import { writeFileSync, mkdirSync } from "fs"
import { join, dirname } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))

// ─── Config ──────────────────────────────────────────────────────────────────

const DEFAULT_TOPIC = "featured-project"
// Carried by the repo the home page should lead with. Same idea as
// featured-project: tag it on GitHub rather than keeping a list in the code.
// Several may carry it — the most recently pushed one wins.
const HIGHLIGHT_TOPIC = "home-highlight"
// Topics that say something about the site rather than the project, so they are
// never shown as tags even on a repo that carries them.
const SYSTEM_TOPICS = new Set([
  DEFAULT_TOPIC,
  HIGHLIGHT_TOPIC,
  "portfolio",
  "hacktoberfest",
])
const DEFAULTS = { owner: "brionmario", perPage: 100 }
const OUTPUT_PATH = join(__dirname, "..", "lib", "data", "autogen", "gh-projects.ts")

// ─── CLI args ─────────────────────────────────────────────────────────────────

function getArg(name) {
  const match = process.argv.find((a) => a.startsWith(`--${name}=`))
  return match ? match.split("=").slice(1).join("=") : null
}

const TOKEN = getArg("token")
const OWNER = getArg("owner") ?? DEFAULTS.owner
const TOPIC = getArg("topic") ?? DEFAULT_TOPIC
const DRY_RUN = process.argv.includes("--dry-run")

// ─── Helpers ──────────────────────────────────────────────────────────────────

const log = (...a) => console.log(...a)
const err = (...a) => console.error(...a)

const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
}

// ─── GitHub API ───────────────────────────────────────────────────────────────

async function fetchAllRepos() {
  let page = 1
  let all = []

  while (true) {
    log(`  Fetching page ${page}…`)
    const res = await fetch(
      `https://api.github.com/users/${OWNER}/repos?page=${page}&per_page=${DEFAULTS.perPage}&sort=updated`,
      { headers }
    )

    if (!res.ok) {
      const remaining = res.headers.get("x-ratelimit-remaining")
      err(`  ✗ GitHub API error: ${res.status} ${res.statusText}`)
      if (remaining === "0") err("  ✗ Rate limit hit. Pass --token=<PAT> to increase the limit.")
      process.exit(1)
    }

    const repos = await res.json()
    if (!repos.length) break

    all = [...all, ...repos]
    if (repos.length < DEFAULTS.perPage) break
    page++
  }

  return all
}

/**
 * The list endpoint says a repo is a fork but not what it forked from, so each
 * fork costs one extra call. `source` is the root of the chain and `parent` the
 * immediate one; they differ only for a fork of a fork.
 */
async function fetchUpstream(fullName) {
  const res = await fetch(`https://api.github.com/repos/${fullName}`, { headers })
  if (!res.ok) {
    err(`  ! Could not read ${fullName} (${res.status}); leaving its source off.`)
    return null
  }

  const detail = await res.json()
  const origin = detail.source ?? detail.parent
  if (!origin) return null

  return { repo: origin.full_name, url: origin.html_url }
}

// ─── Mapping ──────────────────────────────────────────────────────────────────

async function mapRepo(repo) {
  const tags = [
    repo.language,
    ...repo.topics.filter((t) => !SYSTEM_TOPICS.has(t)),
  ].filter(Boolean)

  const upstream = repo.fork ? await fetchUpstream(repo.full_name) : null

  return {
    id: repo.name,
    // The full `owner/repo`, exactly as GitHub spells it — titles on the site
    // should be copy-pasteable back into a clone command or a search box.
    name: repo.full_name,
    org: repo.owner?.type === "Organization" ? repo.owner.login : "Personal",
    description: repo.description ?? "",
    githubUrl: repo.html_url,
    ...(repo.homepage ? { homepage: repo.homepage } : {}),
    tags,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    language: repo.language ?? null,
    // When the repo last received a commit. The home page leads with whatever
    // was pushed to most recently, so "currently building" stays true on its
    // own rather than naming a repo by hand.
    pushedAt: repo.pushed_at ?? null,
    featured: true,
    ...(repo.topics?.includes(HIGHLIGHT_TOPIC) ? { highlight: true } : {}),
    ...(repo.fork ? { fork: true } : {}),
    ...(upstream ? { upstream } : {}),
  }
}

// ─── Output ───────────────────────────────────────────────────────────────────

function writeOutput(projects) {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true })

  const body = `// AUTO-GENERATED by scripts/dataseedr.js — do not edit manually.
// Run: pnpm dataseed to regenerate.
// Last generated: ${new Date().toISOString()}

export const ghProjects = ${JSON.stringify(projects, null, 2)}
`
  writeFileSync(OUTPUT_PATH, body, "utf-8")
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  log("\n🌱  brionmario.com Data Seeder\n")
  log(`   Owner : ${OWNER}`)
  log(`   Topic : ${TOPIC}`)
  log(`   Auth  : ${TOKEN ? "Bearer token ✓" : "Unauthenticated (60 req/hr limit)"}`)
  if (DRY_RUN) log("   Mode  : dry run — nothing will be written")
  log("")

  log("📡  Fetching repos from GitHub…")
  const all = await fetchAllRepos()
  log(`    Found ${all.length} public repos.\n`)

  const matched = all.filter((r) => !r.private && r.topics?.includes(TOPIC))

  if (!matched.length) {
    err(`⛔  No repos carry the '${TOPIC}' topic.`)
    err(`    Tag one on GitHub (Settings → Topics) and re-run.\n`)
    process.exit(1)
  }

  log(`🔍  Matched ${matched.length} repo(s) tagged '${TOPIC}':`)
  const projects = await Promise.all(matched.map(mapRepo))
  projects.forEach((p) =>
    log(
      `    • ${p.name}  ⭐ ${p.stars}` +
        (p.upstream ? `  ⑂ forked from ${p.upstream.repo}` : "")
    )
  )

  // The untagged ones, so it is obvious what the topic is leaving out.
  const skipped = all.filter((r) => !r.private && !r.topics?.includes(TOPIC))
  if (skipped.length) {
    log(`\n💤  ${skipped.length} public repo(s) untagged, e.g.:`)
    skipped.slice(0, 5).forEach((r) => log(`    · ${r.name}`))
  }

  if (DRY_RUN) {
    log("\n🌵  Dry run — nothing written.\n")
    return
  }

  writeOutput(projects)
  log(`\n✅  Written → ${OUTPUT_PATH}\n`)
}

main().catch((e) => {
  err(`\n❌  ${e.message}\n`)
  process.exit(1)
})
