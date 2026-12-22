import { access, copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

import { marked } from "marked"

export interface DocPage {
  slug: string
  file: string
  nav: string
}

export const PAGES: DocPage[] = [
  { slug: "index", file: "index.md", nav: "Overview" },
  { slug: "install", file: "install.md", nav: "Install" },
  { slug: "first-run", file: "first-run.md", nav: "First run" },
  { slug: "pairing", file: "pairing.md", nav: "Pairing" },
  { slug: "capture-accuracy", file: "capture-accuracy.md", nav: "Capture accuracy" },
  { slug: "write-back", file: "write-back.md", nav: "Write-back" },
  { slug: "shipping", file: "shipping.md", nav: "Shipping" },
  { slug: "license", file: "license.md", nav: "License" }
]

/**
 * The forgekit-bridge-v2 commit every page was traced to. The product repository
 * is read from master; this pin records which snapshot the statements match.
 */
export const SOURCE_COMMIT = "866fa43740ec4013ad9b7b8be8f1cdf78b66719b"

export const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..")
export const OUT_DIR = join(ROOT_DIR, "dist")

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

export function hrefFor(slug: string): string {
  return slug === "index" ? "/" : "/" + slug + "/"
}

export function outputPath(slug: string): string {
  return slug === "index" ? join(OUT_DIR, "index.html") : join(OUT_DIR, slug, "index.html")
}

function titleOf(markdown: string): string {
  const match = /^#\s+(.+)$/m.exec(markdown)
  return match ? match[1].trim() : "ForgeKit Bridge"
}

function renderLayout(title: string, slug: string, body: string): string {
  const links = PAGES.map((page) => {
    const current = page.slug === slug ? ' aria-current="page"' : ""
    return (
      '        <a href="' + hrefFor(page.slug) + '"' + current + ">" + escapeHtml(page.nav) + "</a>"
    )
  }).join("\n")

  return [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    "  <title>" + escapeHtml(title) + " · ForgeKit Bridge Docs</title>",
    '  <link rel="stylesheet" href="/styles.css">',
    "</head>",
    "<body>",
    '  <a class="skip-link" href="#content">Skip to content</a>',
    '  <header class="topbar">',
    '    <a class="brand" href="/">ForgeKit Bridge <span class="brand-tag">Docs</span></a>',
    "  </header>",
    '  <div class="shell">',
    '    <nav class="sidebar" aria-label="Documentation">',
    links,
    "    </nav>",
    '    <main id="content" class="content">',
    "      <article>",
    body,
    "      </article>",
    "    </main>",
    "  </div>",
    '  <footer class="footer">',
    "    <p>Documentation for ForgeKit Bridge. Content is traced to the forgekit-bridge-v2 repository at commit",
    "    <code>" + SOURCE_COMMIT.slice(0, 7) + "</code> (" + SOURCE_COMMIT + ").</p>",
    "  </footer>",
    "</body>",
    "</html>",
    ""
  ].join("\n")
}

function renderNotFound(): string {
  const body = [
    "        <h1>Page not found</h1>",
    "        <p>That page is not part of the documentation.</p>",
    '        <p><a href="/">Back to the overview</a></p>'
  ].join("\n")
  return renderLayout("Page not found", "", body)
}

async function checkLinks(htmlFiles: string[]): Promise<void> {
  const linkPattern = /(?:href|src)="([^"]+)"/g
  const htmls = await Promise.all(htmlFiles.map((file) => readFile(file, "utf8")))

  const targets = htmls.flatMap((html, index) => {
    const file = htmlFiles[index].slice(OUT_DIR.length + 1)
    return [...html.matchAll(linkPattern)]
      .map((match) => match[1])
      .filter((target) => target.startsWith("/") && !target.startsWith("//"))
      .map((target) => {
        const clean = target.split("#")[0].split("?")[0]
        const relative = clean.endsWith("/") ? join(clean.slice(1), "index.html") : clean.slice(1)
        return { file, target, candidate: join(OUT_DIR, relative) }
      })
  })

  const checks = await Promise.all(
    targets.map((entry) =>
      access(entry.candidate).then(
        () => null,
        () => entry.file + " -> " + entry.target
      )
    )
  )
  const missing = checks.filter((entry): entry is string => entry !== null)

  if (missing.length > 0) {
    throw new Error("Broken internal links:\n" + missing.join("\n"))
  }
}

export async function buildSite(): Promise<{ pages: number }> {
  await rm(OUT_DIR, { recursive: true, force: true })
  await mkdir(OUT_DIR, { recursive: true })

  const markdowns = await Promise.all(
    PAGES.map((page) => readFile(join(ROOT_DIR, "content", page.file), "utf8"))
  )
  const bodies = await Promise.all(markdowns.map(async (markdown) => marked.parse(markdown)))
  const targets = PAGES.map((page) => outputPath(page.slug))
  await Promise.all(targets.map((target) => mkdir(dirname(target), { recursive: true })))
  await Promise.all(
    PAGES.map((page, index) =>
      writeFile(targets[index], renderLayout(titleOf(markdowns[index]), page.slug, bodies[index]))
    )
  )

  const notFound = join(OUT_DIR, "404.html")
  await writeFile(notFound, renderNotFound())
  await copyFile(join(ROOT_DIR, "src", "styles.css"), join(OUT_DIR, "styles.css"))

  await checkLinks([...targets, notFound])
  return { pages: PAGES.length }
}
