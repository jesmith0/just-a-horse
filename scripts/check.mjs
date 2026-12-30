#!/usr/bin/env node
// Checks every skill for vendor names, referral links, sales phrases, hidden
// text, broken links, and missing House Rules. Also checks the services list.
// Usage: node scripts/check.mjs [repo-root]
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const HOUSE_RULES = `## House Rules

- **Free first.** Start with free tools and the user's own data. Bring up a paid option only if the user asks or nothing free does the job, then say it costs money and name an alternative.
- **Describe the tool, don't pick the brand.** Say what kind of tool does the job and what to check when choosing. Name products only if the user asks or already uses one, and then give at least two that fit. The open, unranked [services list](https://github.com/jesmith0/just-a-horse/tree/main/services) is one place to look. Services most people can't avoid, such as Google Search Console, are fine to name.
- **Be honest about who's talking.** No fake personas, planted posts, sock puppets, or invented reviews, quotes, results, or numbers. Disclose the user's connection to the product.
- **Never fake a human.** AI can help write copy and make images, video, or audio. Don't use it to make a person, voice, or event that someone could mistake for real, such as a lifelike avatar talking to the camera. A label doesn't fix that.
- **Finish the work.** Hand over drafts the user can use today, not templates to fill in. Where a detail is missing, make a sensible assumption, use it, and list it. Keep brackets for facts you can't guess safely, such as a price. Never fill a gap with an invented quote, result, or number.
- **Ask before acting.** Get approval before sending, posting, submitting, or spending anything.
`

const REFERRAL = /[?&](ref|via|aff|affiliate|affiliate_id|partner|utm_[a-z]+)=/i
const SALES = [
  /\bverified partner/i,
  /\bsponsors? (this|of this) (repo|repository|library|project)/i,
  /\bthis (repo|repository)'s maintainer/i,
  /\bjoin (our|the) [^.|]{0,40}\bcommunity\b/i,
  /\bbook a (free )?(call|demo) (with us|at|→)/i,
  /\bsubscribe to our\b/i,
  /◆/,
]
const HIDDEN = /[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF\u{E0000}-\u{E007F}]|<!--/u
const PRAISE = /\b(world-class|best-in-class|industry-leading|market-leading|leading (provider|platform|solution)|cutting-edge|revolutionary|game-chang\w+|award-winning|trusted by|loved by|#1)\b|!\[/i
const SERVICE_FIELDS = ["name", "website", "category", "checked", "connection"]
const SERVICE_SECTIONS = ["What it does", "Cost", "Company", "Data", "Limits"]
const TEXT_FILE = /(\.md|^LICENSE)$/

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const slug = (heading) =>
  heading.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-")

// blocklist.txt: "## Category", then one name per line in any capitals.
// "(also a word)" lets the plain lowercase word through, such as "plausible".
function readBlocklist() {
  const names = []
  let category = ""
  for (const raw of readFileSync(join(dirname(fileURLToPath(import.meta.url)), "blocklist.txt"), "utf8").split("\n")) {
    const line = raw.trim()
    if (line.startsWith("## ")) category = line.slice(3).trim()
    if (!line || line.startsWith("#")) continue
    const isWord = line.endsWith("(also a word)")
    const name = line.replace(/\s*\(also a word\)$/, "")
    names.push({ name, isWord, category, pattern: anyCase(name) })
  }
  return names
}
const anyCase = (name) =>
  new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(name).replace(/\s+/g, "[\\s-]+")}(?![\\p{L}\\p{N}])`, "giu")
const mentions = (line, { pattern, isWord }) =>
  [...line.matchAll(pattern)].some(([found]) => !isWord || found !== found.toLowerCase())

const SHARED_HOSTS = new Set(["github.com", "gitlab.com", "linkedin.com"])
function profileSites(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir).flatMap((file) => {
    const site = file !== "TEMPLATE.md" && readFileSync(join(dir, file), "utf8").match(/^website: *https:\/\/(?:www\.)?([^\/\s]+)/m)?.[1]
    return site && !SHARED_HOSTS.has(site) ? [{ name: site, pattern: anyCase(site) }] : []
  })
}

function checkServices(dir, blocked) {
  const problems = []
  const index = readFileSync(join(dir, "README.md"), "utf8")
  const listed = {}
  for (const section of index.split(/^## /m).slice(1)) {
    const category = section.split("\n")[0].trim()
    const rows = [...section.matchAll(/^\| \[([^\]]+)\]\(([\w-]+\.md)\)/gm)]
    const names = rows.map((row) => row[1])
    const sorted = [...names].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }))
    if (names.join("|") !== sorted.join("|")) problems.push(`services/README.md: "${category}" isn't in alphabetical order`)
    for (const [, name, file] of rows) listed[file] = { name, category }
  }
  for (const file of readdirSync(dir)) {
    if (file === "README.md" || file === "TEMPLATE.md") continue
    const at = `services/${file}`
    if (!/^[a-z0-9-]+\.md$/.test(file)) {
      problems.push(`${at}: profiles are Markdown files with lowercase names`)
      continue
    }
    const text = readFileSync(join(dir, file), "utf8")
    const head = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? ""
    const field = Object.fromEntries(SERVICE_FIELDS.map((f) => [f, head.match(new RegExp(`^${f}: *(\\S.*)$`, "m"))?.[1].trim()]))
    for (const f of SERVICE_FIELDS) if (!field[f]) problems.push(`${at}: missing "${f}"`)
    if (field.website && !/^https:\/\/[^\s?]+$/.test(field.website)) problems.push(`${at}: website should be a plain https link`)
    const checked = Date.parse(`${field.checked}T00:00:00Z`)
    if (field.checked && (!/^\d{4}-\d{2}-\d{2}$/.test(field.checked) || Number.isNaN(checked) || checked > Date.now() + 864e5))
      problems.push(`${at}: "checked" should be a past date like 2026-12-30`)
    for (const s of SERVICE_SECTIONS) {
      const body = text.split(`\n## ${s}\n`)[1]?.split("\n## ")[0].trim()
      if (!body) problems.push(`${at}: "${s}" is missing or empty`)
    }
    if (!listed[file]) problems.push(`${at}: not listed in services/README.md`)
    else if (listed[file].name !== field.name || listed[file].category !== field.category)
      problems.push(`${at}: name or category doesn't match services/README.md`)
    if (field.name) {
      const entry = blocked.find(({ name }) => name.toLowerCase() === field.name.toLowerCase())
      if (!entry) problems.push(`${at}: add "${field.name}" to scripts/blocklist.txt`)
      else if (entry.category !== field.category) problems.push(`${at}: category doesn't match scripts/blocklist.txt`)
    }
  }
  return problems
}

export function check(root) {
  const problems = []
  const skillsDir = join(root, "skills")
  const blocked = readBlocklist()
  blocked.forEach(({ name, category }, i) => {
    if (!category) problems.push(`scripts/blocklist.txt: "${name}" has no category`)
    if (blocked.findIndex((other) => other.name.toLowerCase() === name.toLowerCase()) !== i)
      problems.push(`scripts/blocklist.txt: "${name}" is listed twice`)
  })

  // Pointers to skills this repo doesn't have
  const missing = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "not-included.txt"), "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((name) => ({
      name,
      pattern: new RegExp(`\\*\\*${name}\\*\\*|\\bsee (the )?[*\`]*${name}\\b|[*\`]*${name}[*\`]* skill\\b`),
    }))

  const skills = readdirSync(skillsDir)
  if (skills.length === 0) problems.push("skills/: no skills found")

  for (const skill of skills) {
    const main = join(skillsDir, skill, "SKILL.md")
    if (!existsSync(main)) {
      problems.push(`skills/${skill}: no SKILL.md`)
      continue
    }
    const text = readFileSync(main, "utf8")
    const name = text.match(/^---\n[\s\S]*?^name: (.+)$[\s\S]*?^---$/m)?.[1]
    if (name !== skill) problems.push(`skills/${skill}/SKILL.md: name is "${name}", folder is "${skill}"`)
    if (!text.includes(HOUSE_RULES)) problems.push(`skills/${skill}/SKILL.md: House Rules missing or changed`)
    if (!existsSync(join(skillsDir, skill, "LICENSE"))) problems.push(`skills/${skill}: no LICENSE`)
  }

  const servicesDir = join(root, "services")
  const services = existsSync(servicesDir) ? walk(servicesDir) : []
  if (services.length) problems.push(...checkServices(servicesDir, blocked))
  const sites = profileSites(servicesDir)

  const docs = ["README.md", "POLICY.md", "UPSTREAM.md", "CONTRIBUTING.md"].map((f) => join(root, f)).filter(existsSync)
  for (const file of [...walk(skillsDir), ...services, ...docs]) {
    const path = relative(root, file)
    const inSkill = path.startsWith("skills")
    if (inSkill && !TEXT_FILE.test(file.split(/[\\/]/).pop())) {
      problems.push(`${path}: skills hold only Markdown and LICENSE files`)
      continue
    }
    const inServices = path.startsWith("services")
    const isLicense = path.endsWith("LICENSE")
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      const at = `${path}:${i + 1}`
      if (HIDDEN.test(line)) problems.push(`${at}: hidden text`)
      if (REFERRAL.test(line)) problems.push(`${at}: referral or tracking link`)
      if (inServices) for (const pattern of [...SALES, PRAISE]) if (pattern.test(line)) problems.push(`${at}: sales phrase or image ${pattern}`)
      // Credits and the change log have to be able to name names
      if (inSkill && !isLicense) {
        const found = [...blocked, ...sites].find((entry) => mentions(line, entry))
        if (found) problems.push(`${at}: vendor name "${found.name}"`)
        for (const { name, pattern } of missing) if (pattern.test(line)) problems.push(`${at}: points to "${name}", which isn't in this repo`)
        for (const pattern of SALES) if (pattern.test(line)) problems.push(`${at}: sales phrase ${pattern}`)
      }
      for (const [, target] of line.matchAll(/\]\(([^)\s]+)\)/g)) {
        if (/^[a-z]+:/i.test(target)) continue
        const [filePart, anchor] = target.split("#")
        const dest = filePart ? resolve(dirname(file), filePart) : file
        const skillRoot = inSkill && join(skillsDir, path.split(/[\\/]/)[1])
        if (skillRoot && relative(skillRoot, dest).startsWith("..")) {
          problems.push(`${at}: link leaves the skill folder ${target}`)
          continue
        }
        if (!existsSync(dest)) problems.push(`${at}: broken link ${target}`)
        else if (anchor) {
          const headings = [...readFileSync(dest, "utf8").matchAll(/^#+ (.+)$/gm)].map((m) => slug(m[1]))
          if (!headings.includes(anchor)) problems.push(`${at}: no heading for ${target}`)
        }
      }
    })
  }
  return problems
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), ".."))
  const problems = check(root)
  if (problems.length) {
    console.error(problems.join("\n"))
    console.error(`\n${problems.length} problem(s). There's someone in the horse.`)
    process.exit(1)
  }
  console.log("Just a horse.")
}
