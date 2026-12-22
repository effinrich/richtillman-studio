# ForgeKit Bridge

ForgeKit Bridge is a local two-way bridge between a compiled Storybook build and a Figma file. It captures design system components from Storybook as layered Figma components, and writes layout edits made in Figma back into source for review.

It runs on your machine. The registry binds loopback (`127.0.0.1`) by default, and there is no hosted or cloud version.

## Code to Figma

Capture reads every story in `storybook-static/index.json` that carries the `manifest` tag, renders it headlessly in Chromium in light and dark, measures the rendered DOM into a tree, screenshots it in both themes and writes `storybook-visual-manifest.json`.

The Figma plugin pulls that manifest and builds layered Figma components from the measured tree, not from the screenshots: a `COMPONENT` root whose layers are auto-layout `FRAME`s, `TEXT` layers and vectors from inline SVG, with solid fills, strokes and corner radii.

- The stories of one component title become a `COMPONENT_SET` with variants. Light and dark become `Theme=Light` and `Theme=Dark`; an arg with fixed `options` contributes one variant per value; when no such arg tells the stories apart the variant property is `Story` with the story names; each boolean arg is a `false` / `true` axis.
- String args without fixed options become `TEXT` component properties bound to the text layer that renders them.
- A `children`-style React element arg becomes a `SLOT` component property placed where the story renders its children.
- A second pull updates synced components in place and keeps their position. New sets go below everything already on the page, left-aligned with it, a fixed gap apart; an empty page starts at 0,0.

Screenshots are still written to `storage/screenshots/{light,dark}/` and served at `/assets` for reference. The canvas fills use no image fill.

## Figma to code

When a designer changes a synced frame's auto-layout properties (layout mode, gap, padding, alignment or corner radius), the plugin posts the frame's geometry and the baseline it was built with to the registry.

In local mode the registry applies the edit to the working tree:

- A padding, gap or border-radius edit on a cva component under `packages/ui/src/components/ui` is planned as a rewrite of the component's own Tailwind class, shown as a unified diff in the Storybook ForgeKit panel, and written only after you press **Confirm**.
- Other resolved targets keep the story-args path (for example `Components/Card`).
- An edit with no safe target is refused with a clear reason and writes nothing.

The result is reviewable with `git diff`. Outside local mode the mutation is staged in `storage/pending-mutations.json` and optionally dispatched to GitHub (`repository_dispatch` event `figma_canvas_mutation`); the `figma-to-code-sync.yml` workflow then runs `nx run sync-testing:apply-mutation`.

See [Write-back rules](/write-back/) for the details and the refusals.

## The story seam contract

The two halves of the bridge agree on three rules, and each one is enforced in code rather than in prose.

1. **A story opts in.** A story is captured only when it carries the `manifest` tag, declared on the story file's `meta`:

   ```ts
   const meta = {
     component: Card,
     title: "Components/Card",
     tags: ["manifest"]
   }
   ```

   Storybook adds `dev` and `test` to every entry, so an opt-in tag is the only way to tell a design system component from a scratch story. Skipped entries are reported, never dropped silently.

2. **The layout is measured, not assumed.** The capture opens the story's `iframe.html` URL for light and dark, reads the rendered element's computed style and walks its DOM into a tree, and records the root layout as `layout` with `layoutSource: "dom-measured"`. A story that does not render is skipped with a reason. The plugin builds each Figma frame from that measured tree, so the canvas and the code cannot drift apart on invented numbers.

3. **A write names its story.** A write that targets a story file carries `storyName` and changes only that story's export; a file holding more than one story is refused without `storyName` rather than having its first match rewritten. A cva component write rewrites the component's own Tailwind class and does not touch the story file.

## The pieces

- `apps/sync-capture`: the capture CLI and the `dev:sync` loop.
- `apps/figma-drift-backend`: the thin entry point for the registry on port 4500.
- `apps/figma-drift-plugin`: the Figma plugin, with its canvas adapter and panel.
- `packages/ui`: the components and Storybook, including the ForgeKit addon panel.
- `packages/sync-core` (`@forgekit/sync-core`): the engine, the registry and the `forgekit` CLI.

## License

ForgeKit Bridge and the `@forgekit/sync-core` package are MIT licensed. Copyright (c) 2026 Rich Tillman. See the [LICENSE](https://github.com/effinrich/forgekit-bridge-v2/blob/master/LICENSE) file at the root of the forgekit-bridge-v2 repository.

## Where to go next

- [Install](/install/): requirements and the first commands.
- [First run](/first-run/): one command to the first synced component.
- [Pairing](/pairing/): how the plugin is approved without an API key or a code to paste.
- [Capture accuracy](/capture-accuracy/): what capture measures, how accuracy is checked, and the known limits.
- [Write-back rules](/write-back/): what Figma edits write, and when they are refused.
- [Where things ship](/shipping/): the npm package and the Storybook site.
