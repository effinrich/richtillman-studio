import { ATLAS } from "./atlas.ts"
import type { NpmDownloadsModel } from "./models"

/**
 * The ForgeKit MCP line the portfolio features: the Figma-to-React pair.
 * Downloads for these two are reported separately from the portfolio total.
 */
export const FEATURED_MCP_PACKAGES = ["forgekit-figma-mcp", "forgekit-storybook-mcp"] as const

/**
 * How many packages are published under the ForgeKit and @effinrich names.
 *
 * The count is the atlas, and the atlas is the npm registry as measured. npm's
 * download index now serves every published package, `forgekit-ui` included, so
 * the fetched list and the published count are the same set. The resume says
 * eleven published npm packages, and this keeps the site saying the same
 * number as the PDF.
 */
export const PUBLISHED_PACKAGE_COUNT = ATLAS.npm.packages

/**
 * The order the packages are listed in. The set comes from the atlas, so a
 * newly published package is counted without editing this file; the order is
 * here because the site reads better with the MCP pair first.
 */
const PACKAGE_ORDER = [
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

const ATLAS_PACKAGES = ATLAS.packages
const ATLAS_BY_NAME = new Map(ATLAS_PACKAGES.map((entry) => [entry.name, entry]))

/**
 * Every package published to npm under the ForgeKit and @effinrich names.
 * The portfolio total is the sum across all of them.
 *
 * The read fails closed on any package it cannot fetch, so this list only
 * holds packages the npm downloads API actually serves. `forgekit-ui` joined
 * it on 2026-12-01, once `point/last-year/forgekit-ui` returned a count.
 */
export const PUBLISHED_PACKAGES: readonly string[] = [
  ...PACKAGE_ORDER.filter((name) => ATLAS_BY_NAME.has(name)),
  ...ATLAS_PACKAGES.map((entry) => entry.name).filter(
    (name) => !PACKAGE_ORDER.includes(name as (typeof PACKAGE_ORDER)[number])
  )
]

/**
 * Last measured counts from the npm downloads API, as recorded in the atlas.
 * Used as the fallback when the API cannot be reached, so the page never
 * renders an invented number.
 */
export const NPM_DOWNLOADS_SEED: NpmDownloadsModel = {
  measuredAt: ATLAS.npm.measuredAt,
  live: false,
  packages: PUBLISHED_PACKAGES.flatMap((name) => {
    const entry = ATLAS_BY_NAME.get(name)
    return entry ? [{ name, downloads: entry.downloads12mo }] : []
  })
}

export function sumDownloads(model: NpmDownloadsModel, names?: readonly string[]): number {
  const wanted = names ? new Set(names) : null

  return model.packages.reduce((total, entry) => {
    if (wanted && !wanted.has(entry.name)) return total
    return total + entry.downloads
  }, 0)
}
