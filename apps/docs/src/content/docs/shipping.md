---
title: "Where things ship from"
---

Both the npm package `@forgekit/sync-core` and the Storybook site are intended to deploy from `master` (a project decision).

## What exists today

- **npm package.** Publishing is a manual `bun run pkg:publish` (`cd packages/sync-core && npm publish --access public`). The package is not on npm yet, and the repository has no automated npm publish workflow.
- **Storybook site.** The site is the static build written to `storybook-static/` by `bun run build:storybook`. Which host serves it, and the workflow that deploys it, are not decided or recorded in the repository yet.

## CI on master

The workflows live in `.github/workflows/`:

- `storybook-figma-sync.yml` runs on pushes and pull requests to `master` and on manual dispatch. Its three jobs are:
  - `verify`: installs dependencies and Chromium, runs `bun run gate` (`nx run-many -t typecheck lint build trace`), and uploads `packages/sync-testing/reports/playwright.json` as an artifact.
  - `plugin-bundle`: runs `bunx nx run figma-drift-plugin:bundle`, checks the staged bundle is not stale, and uploads the `figma-plugin-bundle` artifact.
  - `visual-audit` (after `verify`): builds Storybook, runs the capture, checks it with `bunx nx run sync-testing:verify-capture`, and POSTs the manifest to the registry on `master` only when the `REGISTRY_API_URL` and `REGISTRY_API_TOKEN` secrets are set.
- `figma-to-code-sync.yml` runs on manual dispatch or a `figma_canvas_mutation` `repository_dispatch`: it installs with Bun, runs `bunx nx run sync-testing:apply-mutation`, and commits and pushes a branch when a mutation was applied.
- `gate-loosening.yml` runs on pull requests: it tests the gate-loosening detector and checks the pull request against it.

The capture gate (`sync-testing:verify-capture`) keeps the visual audit honest. See [Capture accuracy and known limits](/capture-accuracy/) for what it checks.

## This documentation site

This site is separate from the product repository. It lives in the richtillman-studio monorepo as `apps/docs` (`@richtillman/docs`, private) and deploys as an assets-only Cloudflare Worker from `wrangler.jsonc`. No custom domain or route is bound yet; the Worker name `forgekit-bridge-docs` is a placeholder, and the domain will be added as a `routes` entry in `wrangler.jsonc` when it is decided.
