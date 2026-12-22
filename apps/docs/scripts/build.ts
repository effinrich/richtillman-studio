import { buildSite } from "./site.ts"

const result = await buildSite()
console.log("Built " + result.pages + " documentation pages into dist/.")
