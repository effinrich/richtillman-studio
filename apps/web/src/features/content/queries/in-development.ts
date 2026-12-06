import { createServerFn } from "@tanstack/react-start"

import { applyNpmDownloads, getNpmDownloads } from "#/features/content/npm-downloads"
import { IN_DEVELOPMENT } from "#/features/content/seed/in-development"

// Read through the content layer like every other collection, so a token in
// the copy is interpolated rather than rendered raw.
async function loadInDevelopment() {
  const model = await getNpmDownloads()

  return applyNpmDownloads(IN_DEVELOPMENT, model)
}

export const getInDevelopment = createServerFn({ method: "GET" }).handler(loadInDevelopment)
