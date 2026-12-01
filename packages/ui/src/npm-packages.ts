import type { NpmDownloadsModel } from "./models"

/**
 * The ForgeKit MCP line the portfolio features: the Figma-to-React pair.
 * Downloads for these two are reported separately from the portfolio total.
 */
export const FEATURED_MCP_PACKAGES = ["forgekit-figma-mcp", "forgekit-storybook-mcp"] as const

/**
 * How many packages are published under the ForgeKit and @effinrich names.
 *
 * This is the length of `PUBLISHED_PACKAGES`. npm's download index now serves
 * every published package, `forgekit-ui` included, so the fetched list and
 * the published count are the same set. The resume says eleven published npm
 * packages, and this keeps the site saying the same number as the PDF.
 */
export const PUBLISHED_PACKAGE_COUNT = 11

/**
 * Every package published to npm under the ForgeKit and @effinrich names.
 * The portfolio total is the sum across all of them.
 *
 * The read fails closed on any package it cannot fetch, so this list only
 * holds packages the npm downloads API actually serves. `forgekit-ui` joined
 * it on 2026-12-01, once `point/last-year/forgekit-ui` returned a count.
 */
export const PUBLISHED_PACKAGES = [
  "forgekit-figma-mcp",
  "forgekit-storybook-mcp",
  "forgekit-radix-mcp",
  "@effinrich/figma-drift",
  "@effinrich/nx-storybook",
  "@effinrich/forgekit-storybook-plugin",
  "@nx-oxc/nx",
  "spec-stack",
  "@effinrich/ui",
  "storybook-design-system",
  "forgekit-ui"
] as const

/**
 * Last measured counts from the npm downloads API, 12 months ending
 * 2026-11-30, read on 2026-12-01. Used as the fallback when the API cannot
 * be reached.
 */
export const NPM_DOWNLOADS_SEED: NpmDownloadsModel = {
  measuredAt: "2026-12-01",
  live: false,
  packages: [
    { name: "forgekit-figma-mcp", downloads: 353 },
    { name: "forgekit-storybook-mcp", downloads: 7820 },
    { name: "forgekit-radix-mcp", downloads: 390 },
    { name: "@effinrich/figma-drift", downloads: 343 },
    { name: "@effinrich/nx-storybook", downloads: 270 },
    { name: "@effinrich/forgekit-storybook-plugin", downloads: 874 },
    { name: "@nx-oxc/nx", downloads: 1489 },
    { name: "spec-stack", downloads: 637 },
    { name: "@effinrich/ui", downloads: 478 },
    { name: "storybook-design-system", downloads: 149 },
    { name: "forgekit-ui", downloads: 318 }
  ]
}

export function sumDownloads(model: NpmDownloadsModel, names?: readonly string[]): number {
  const wanted = names ? new Set(names) : null

  return model.packages.reduce((total, entry) => {
    if (wanted && !wanted.has(entry.name)) return total
    return total + entry.downloads
  }, 0)
}
