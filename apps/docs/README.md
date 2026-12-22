# @richtillman/docs

Documentation site for ForgeKit Bridge, built from markdown into static assets and served by an assets-only Cloudflare Worker. No database, no server functions, no client-side framework and no analytics script.

## Content

Pages are markdown files in `content/`; the order and navigation live in `PAGES` in `scripts/site.ts`. Every statement is traced to the product repository `forgekit-bridge-v2` at the commit recorded in `SOURCE_COMMIT` in `scripts/site.ts`.

## Scripts

| Task           | Command                                               |
| -------------- | ----------------------------------------------------- |
| Dev            | `bun run dev` (http://127.0.0.1:3001)                 |
| Build          | `bun run build` (markdown to `dist/`)                 |
| Typecheck      | `bun run typecheck`                                   |
| Lint           | `bun run lint`                                        |
| Worker preview | `bun run preview:worker` (`wrangler dev --port 8791`) |
| Deploy         | `bun run deploy` (`bun run build && wrangler deploy`) |

The build fails when a generated page links to a missing internal target.

## Deploy

`wrangler.jsonc` names the Worker `forgekit-bridge-docs` as a placeholder and binds no custom domain or route. When the domain is decided, add a `routes` entry to `wrangler.jsonc`. First ship lands on the Worker's `workers.dev` address.
