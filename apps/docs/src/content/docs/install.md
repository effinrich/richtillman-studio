---
title: "Install"
---

ForgeKit Bridge is an Nx monorepo (`apps/*`, `packages/*`) managed with Bun workspaces. Each app and package has its own `package.json` and is registered as an Nx project.

## Requirements

| Requirement       | Detail                                                                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Node.js           | 22.12 or newer. The root `package.json` sets `engines.node` to `>=22.12`; CI runs Node 22.                                                                                                       |
| Bun               | No version is pinned: `package.json` has no `packageManager` field, CI uses unpinned `oven-sh/setup-bun@v2`, and the Dockerfile uses `oven/bun:1-debian`. `bun.lock` is the dependency lockfile. |
| Chromium          | Required by the capture engine. Install it with `bunx playwright install chromium`, or `forgekit install` from the package.                                                                      |
| Figma desktop app | Needed to load the plugin.                                                                                                                                                                       |

## From a clone

```bash
bun install
bunx playwright install chromium
```

## The forgekit command

The `@forgekit/sync-core` package ships the `forgekit` command with three verbs:

- `forgekit capture [options]` (the default verb): captures `./storybook-static` into `storybook-visual-manifest.json`. Options: `--dir` (default `./storybook-static`), `--out` (default `storybook-visual-manifest.json`), `--port` (internal server port, default `9009`; `0` picks a free port), `--scale` (device scale factor, default `2`) and `--screenshots` (directory the screenshots are written to). The parser also accepts `--workspace`, `--host`, `--registry-port` and `--skip-browser-install` for any verb, but capture ignores them; only `start` uses them.
- `forgekit install`: installs the Playwright Chromium the capture needs.
- `forgekit start [options]`: installs Chromium if missing, writes a shared token to `.forgekit/bridge.json`, starts the local registry in local mode on loopback (default `127.0.0.1:4500`; options `--host`, `--registry-port`, `--workspace`), waits for `/health` and prints what to do next. It prints no pairing code and approves nothing; the Storybook panel does both.

From a clone, build the package with `bun run pkg:build` and run the command as `node packages/sync-core/dist/cli.js <verb>` (or `bunx nx run @forgekit/sync-core:forgekit` for the default capture). `forgekit --help` prints the usage and exits 0.

The package is not on npm yet. See [Where things ship](/shipping/).

## Credentials

Nothing in the local flow needs GitHub credentials. `BRIDGE_GITHUB_TOKEN` and `BRIDGE_GITHUB_REPO` are only used for the optional dispatch outside local mode, where a canvas mutation is staged in `storage/pending-mutations.json` and dispatched when both are set.

Pairing asks you to type, paste or copy no token and no code. See [Pairing](/pairing/).

## Next

[First run](/first-run/): start the loop and reach the first synced component.
