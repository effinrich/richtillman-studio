# @richtillman/docs

Documentation site for ForgeKit Bridge, built with Astro Starlight into static assets and served by an assets-only Cloudflare Worker. There is no database, no server functions, no search service, no CMS and no analytics script.

## Content

Pages live in `src/content/docs/` as Markdown and MDX with frontmatter `title`. The sidebar order and labels are defined in `astro.config.mjs`. Statements are traced to the product repository `forgekit-bridge-v2`; the first-run page follows its README at `4a2b875`, and the footer records that commit.

The MIT license text on the license page is rendered verbatim from `src/components/forge/license-text.tsx`.

## Theme

The site imports `forgekit-ui/styles.css` from the published `forgekit-ui` npm package (version 0.2.0) in `src/styles/global.css` and maps Starlight's design tokens to forgekit tokens for colour, type and shadows. Expressive Code code blocks use forgekit values through `styleOverrides` in `astro.config.mjs`.

Starlight component overrides:

| Override     | File                              | ForgeKit UI component |
| ------------ | --------------------------------- | --------------------- |
| `SiteTitle`  | `src/components/SiteTitle.astro`  | `Heading`, `Badge`    |
| `PageTitle`  | `src/components/PageTitle.astro`  | `Heading`             |
| `Sidebar`    | `src/components/Sidebar.astro`    | `SidebarNav`          |
| `Pagination` | `src/components/Pagination.astro` | `Button`              |
| `Footer`     | `src/components/Footer.astro`     | `Text`, `Code`        |

The React components in `src/components/forge/` render on the server; no island or client-side framework script is hydrated. Overview cards use `Card` and `Link`, and the first-run note uses `Alert`.

Pagefind is disabled (`pagefind: false`), so there is no site search. The `site` option is unset because no domain is chosen yet; the sitemap integration logs a skip warning until it is set.

## Scripts

| Task           | Command                                               |
| -------------- | ----------------------------------------------------- |
| Dev            | `bun run dev` (http://127.0.0.1:3001)                 |
| Build          | `bun run build` (Astro static output in `dist/`)      |
| Preview        | `bun run preview` (http://127.0.0.1:3001)             |
| Typecheck      | `bun run typecheck` (`astro check`)                   |
| Lint           | `bun run lint`                                        |
| Format         | `bun run format`                                      |
| Worker preview | `bun run preview:worker` (`wrangler dev --port 8791`) |
| Deploy         | `bun run deploy` (`bun run build && wrangler deploy`) |

## Deploy

`wrangler.jsonc` names the Worker `forgekit-bridge-docs` as a placeholder and binds no custom domain or route. When the domain is decided, add a `routes` entry to `wrangler.jsonc`. First ship lands on the Worker's `workers.dev` address.
