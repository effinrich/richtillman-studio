# First run: to the first synced component

The README walkthrough reaches the first synced and edited component from a fresh clone in one command and three steps.

## Start the loop

```bash
bun run dev:sync
```

That one command:

- builds Storybook,
- captures every `manifest` story into `storybook-visual-manifest.json`,
- starts the registry in local mode on `:4500`,
- starts the Storybook dev server on `http://localhost:6006`, where the **ForgeKit** panel lives,
- rebuilds and recaptures whenever `packages/ui/src` changes,
- writes a starting story for any component under `packages/ui/src/components/ui` that has none and exports a component named after its file.

If Storybook already answers on `:6006`, `dev:sync` uses it as it is instead of starting a second copy. Changes under `packages/ui/src` are rebuilt and recaptured once per burst, after 500 ms of quiet.

## 1. Import the plugin into Figma desktop

Build and bundle the plugin once:

```bash
bunx nx run figma-drift-plugin:bundle
```

That writes `apps/figma-drift-plugin/dist/code.js`, `dist/ui.html` and the staged folder `apps/figma-drift-plugin/bundle/` containing `manifest.json`, `dist/code.js` and `dist/ui.html`. In the Figma desktop app choose **Plugins → Development → Import plugin from manifest…** and pick `apps/figma-drift-plugin/bundle/manifest.json`.

Alternatively, `bun run plugin:build` writes `dist/` only, and you can import `apps/figma-drift-plugin/manifest.json` directly.

CI's `plugin-bundle` job attaches the staged `bundle/` folder as the `figma-plugin-bundle` workflow artifact, so the plugin can be imported without building from source.

Figma caches development plugin bundles. After a rebuild, reload the plugin (or restart Figma) before concluding that a change did not take.

## 2. Pair the plugin

In the plugin panel press **Pair with local registry**. Then approve the request in the **ForgeKit** panel at `http://localhost:6006`: the panel shows the plugin name, the Figma file and the same 6-digit code as a visual check, with an **Approve** button.

Nothing is typed, pasted or copied. The plugin is remembered after the first approval, so every later **Pair** connects at once. [Pairing](/pairing/) covers what happens behind the button.

## 3. Fetch, edit and confirm

Press **Fetch & Build Component Matrix** in the plugin to build the synced components on the Figma canvas.

Then edit auto-layout on a synced component. In local mode the edit reaches the working tree:

- A cva component edit appears in the **ForgeKit** panel under **Component edits awaiting confirmation** with its diff. Nothing is written until you press **Confirm** (or **Discard**).
- The panel then reports **Applied**, **Partly applied** or **Refused**, and an unsafe target is refused with the reason.
- Review the result with `git diff`.

[Write-back rules](/write-back/) lists what edits do and when they are refused.

## Running the parts separately

- `bun run storybook` on its own attaches to a registry that `forgekit start` or `dev:sync` already left running (reading `.forgekit/bridge.json`), or starts `dev:sync` itself when no registry answers. `FORGEKIT_BRIDGE=off` turns the addon off, and `FORGEKIT_REGISTRY_URL` points it at a specific registry.
- `bun run dev:backend` with `BRIDGE_API_TOKEN` set serves an already-captured manifest without the capture loop. It does not set local mode, so edits are staged to `storage/pending-mutations.json` and optionally dispatched instead of written to the working tree. Pairing is still approved in Storybook.

## Quick start without a Storybook build

The repository ships a fixture generator so the pipeline can be exercised without a real Storybook build:

```bash
cp .env.example .env           # then set BRIDGE_API_TOKEN to any shared secret
bun run test:scaffold          # nx run sync-testing:scaffold
bun run engine:capture         # nx run sync-capture:capture
bun run plugin:build           # nx build figma-drift-plugin
bun run dev:backend            # nx serve figma-drift-backend
```

Expected result: `storage/screenshots/{light,dark}/components-button--primary.png` and `.../components-card--default.png` exist, and `storybook-visual-manifest.json` reports `"totalComponents": 2`. The fixture also carries a third story (`components-button--scratch`) without the `manifest` tag, and the capture reports it as skipped rather than capturing it.

Then, in a second terminal:

```bash
$TOKEN=$(grep BRIDGE_API_TOKEN .env | cut -d= -f2)

curl -X POST http://localhost:4500/api/sync/manifest \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d @storybook-visual-manifest.json
curl -H "Authorization: Bearer $TOKEN" http://localhost:4500/api/plugin/pull
curl -H "Authorization: Bearer $TOKEN" -o shot.png http://localhost:4500/assets/light/components-button--primary.png
```

`/assets` is mounted on `storage/screenshots` and requires a bearer token, so the theme directory is part of the URL.
