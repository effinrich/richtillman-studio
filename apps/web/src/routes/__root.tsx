import { TanStackDevtools } from "@tanstack/react-devtools"
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router"
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"

import appCss from "#/styles/app.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#000000" },
      {
        title: "Rich Tillman · Staff Software Engineer"
      },
      {
        name: "description",
        content:
          "Staff Software Engineer building large-scale React applications and the design systems and Nx monorepos they run on. Fifteen years, from enterprise SaaS to a cross-platform app for 100K+ users."
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Rich Tillman" },
      { property: "og:image", content: "https://richtillman.xyz/og.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "Rich Tillman. Large-scale React applications, and the design systems and monorepos they run on."
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://richtillman.xyz/og.jpg" },
      {
        name: "twitter:image:alt",
        content:
          "Rich Tillman. Large-scale React applications, and the design systems and monorepos they run on."
      }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: "/fonts/fonts.css" },
      {
        rel: "preload",
        href: "/fonts/inter-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous"
      },
      {
        rel: "preload",
        href: "/fonts/jetbrains-mono-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous"
      },
      { rel: "icon", href: "/brand/rt-mark.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/brand/rt-mark-192.png" },
      { rel: "manifest", href: "/manifest.json" }
    ]
  }),
  shellComponent: RootDocument
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <TanStackDevtools
          config={{ position: "bottom-right" }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />
            }
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
