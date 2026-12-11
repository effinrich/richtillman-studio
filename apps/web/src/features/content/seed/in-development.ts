import type { InDevelopment } from "./types"

// Work that is not shipped yet. The Studio repository is public, so that entry
// links to it. The bridge is still private, so its entry carries the description
// alone and says nothing a reader cannot check.
export const IN_DEVELOPMENT: InDevelopment[] = [
  {
    slug: "forgekit-studio",
    title: "ForgeKit Studio",
    status: "Launching",
    description:
      "An Overlay CMS a client site vendors into its own repo: an inline editor where an AI drafts inside a page's editable regions and a human approves before publish. Feature-sliced Nx, layer gates in CI.",
    tags: ["Nx", "Feature-Sliced Design", "AI editor", "Static-first"],
    href: "https://github.com/effinrich/forgekit-studio"
  },
  {
    slug: "design-sync",
    title: "ForgeKit Bridge",
    status: "Launching",
    description:
      "A bridge between a compiled Storybook and a Figma file: tagged stories are measured in a real browser into Figma frames, and Figma edits come back as Tailwind classes.",
    tags: ["Storybook", "Figma plugin", "Playwright", "Nx"]
  }
]
