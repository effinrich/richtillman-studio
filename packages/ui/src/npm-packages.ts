import type { NpmDownloadsModel } from "./models"

/**
 * The ForgeKit MCP line the portfolio features: the Figma-to-React pair.
 * Downloads for these two are reported separately from the portfolio total.
 */
export const FEATURED_MCP_PACKAGES = ["forgekit-figma-mcp", "forgekit-storybook-mcp"] as const

/**
 * How many packages are published under the ForgeKit and @effinrich names.
 *
 * This is deliberately larger than `PUBLISHED_PACKAGES`. `forgekit-ui` went
 * out on 2026-11-30 and npm's download index does not serve it yet, so it
 * cannot be fetched and it is left out of the list, but it is published and it
 * counts. The resume says eleven published npm packages, and this keeps the
 * site saying the same number as the PDF.
 */
export const PUBLISHED_PACKAGE_COUNT = 11

/**
 * Every package published to npm under the ForgeKit and @effinrich names.
 * The portfolio total is the sum across all of them.
 *
 * `forgekit-ui` is published but is not listed here yet: it went out on
 * 2026-11-30 and the npm downloads API does not serve it until its index
 * catches up. The read fails closed on any package it cannot fetch, so adding
 * it before that would drop the whole metric back to the seed. Add it once
 * `point/last-year/forgekit-ui` returns a count.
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
  "storybook-design-system"
] as const

/**
 * Last measured counts from the npm downloads API, 12 months ending
 * 2026-11-30. Used as the fallback when the API cannot be reached.
 */
export const NPM_DOWNLOADS_SEED: NpmDownloadsModel = {
  measuredAt: "2026-11-30",
  live: false,
  packages: [
    { name: "forgekit-figma-mcp", downloads: 353 },
    { name: "forgekit-storybook-mcp", downloads: 7819 },
    { name: "forgekit-radix-mcp", downloads: 388 },
    { name: "@effinrich/figma-drift", downloads: 342 },
    { name: "@effinrich/nx-storybook", downloads: 270 },
    { name: "@effinrich/forgekit-storybook-plugin", downloads: 874 },
    { name: "@nx-oxc/nx", downloads: 1485 },
    { name: "spec-stack", downloads: 635 },
    { name: "@effinrich/ui", downloads: 479 },
    { name: "storybook-design-system", downloads: 149 }
  ]
}

export function sumDownloads(model: NpmDownloadsModel, names?: readonly string[]): number {
  const wanted = names ? new Set(names) : null

  return model.packages.reduce((total, entry) => {
    if (wanted && !wanted.has(entry.name)) return total
    return total + entry.downloads
  }, 0)
}
