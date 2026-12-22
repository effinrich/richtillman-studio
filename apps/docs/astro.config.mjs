import react from "@astrojs/react"
import starlight from "@astrojs/starlight"
import { defineConfig } from "astro/config"

export default defineConfig({
  output: "static",
  integrations: [
    starlight({
      title: "ForgeKit Bridge",
      description: "Local two-way bridge between a compiled Storybook build and a Figma file.",
      pagefind: false,
      customCss: ["./src/styles/global.css"],
      components: {
        SiteTitle: "./src/components/SiteTitle.astro",
        PageTitle: "./src/components/PageTitle.astro",
        Sidebar: "./src/components/Sidebar.astro",
        Pagination: "./src/components/Pagination.astro",
        Footer: "./src/components/Footer.astro"
      },
      expressiveCode: {
        styleOverrides: {
          borderRadius: "var(--radii-md)",
          borderColor: "var(--colors-border-default)",
          codeBackground: "var(--colors-bg-panel)",
          codeForeground: "var(--colors-fg-default)",
          codeFontFamily: "var(--fonts-mono)",
          codeFontSize: "0.875rem",
          uiFontFamily: "var(--fonts-sans)",
          uiFontSize: "0.8125rem",
          focusBorder: "var(--colors-accent-default)",
          codeSelectionBackground: "var(--colors-accent-subtle)",
          uiSelectionBackground: "var(--colors-accent-subtle)",
          uiSelectionForeground: "var(--colors-fg-strong)",
          gutterForeground: "var(--colors-fg-subtle)",
          gutterHighlightForeground: "var(--colors-fg-default)"
        }
      },
      sidebar: [
        { label: "Overview", slug: "index" },
        { label: "Install", slug: "install" },
        { label: "First run", slug: "first-run" },
        { label: "Pairing", slug: "pairing" },
        { label: "Capture accuracy", slug: "capture-accuracy" },
        { label: "Write-back", slug: "write-back" },
        { label: "Shipping", slug: "shipping" },
        { label: "License", slug: "license" }
      ]
    }),
    react()
  ]
})
