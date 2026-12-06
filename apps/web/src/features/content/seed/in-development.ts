import type { InDevelopment } from "./types"

// Work that is not shipped yet. Both entries are private repositories today,
// so there is nothing to link to: the description is the claim, and the
// section says plainly that it is still in development.
export const IN_DEVELOPMENT: InDevelopment[] = [
  {
    slug: "pocket-cms",
    title: "Pocket CMS",
    status: "Launching",
    description:
      "A CMS a client site vendors into its own repo: pages are JSON, and an AI editor drafts inside a bounded region that a human approves before publish.",
    tags: ["TanStack Start", "Static-first", "Agent harness", "Cloudflare"]
  },
  {
    slug: "design-sync",
    title: "Two-way Storybook and Figma sync",
    status: "Launching",
    description:
      "A bridge between a compiled Storybook and a Figma file: tagged stories are measured in a real browser into Figma frames, and Figma edits come back as Tailwind classes.",
    tags: ["Storybook", "Figma plugin", "Playwright", "Nx"]
  }
]
