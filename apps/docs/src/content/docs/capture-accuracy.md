---
title: "Capture accuracy and known limits"
---

Capture turns tagged Storybook stories into a measured manifest and screenshots. This page describes what it measures, how its accuracy is checked, and what it does not represent.

## What capture reads

- Only stories tagged `manifest` enter the manifest. Storybook adds `dev` and `test` to every entry, so the tag is the opt-in. Skipped entries are reported, never dropped silently.
- Each `manifest` story is opened in light and dark through `iframe.html?id=…&globals=theme:…&args=…`, so each snapshot holds its own settled theme fill. Each boolean arg is flipped on its own, with the other booleans left as the story sets them.
- The rendered DOM is walked into a tree. Per node it records: the box; auto-layout (direction, gap, alignment, and the computed keywords that do not map recorded as `unmapped`); padding on every frame; fills; per-side borders (colour, weight, style) and strokes; shadows; radius; opacity; placement when positioned or transformed; overflow; pseudo-elements (`::before`, `::after`); form text (input and textarea value or placeholder, passwords masked as `********`); text runs (content, font family, size, weight, line height, letter spacing, colour, alignment); and inline SVG markup.
- The root layout is recorded as `layout` with `layoutSource: "dom-measured"`. A story that does not render is skipped with a reason.
- Screenshots are written to `storage/screenshots/{light,dark}/` and the manifest to `storybook-visual-manifest.json`. Infinite animations are cancelled before the tree is read.

## How the plan handles it

- The plugin builds layered Figma components from the measured tree, not from the screenshots: a `COMPONENT` root with auto-layout `FRAME`s, `TEXT` layers and vectors from inline SVG, with solid fills, strokes and corner radii. Canvas fills use no image fill.
- Frame plans carry padding on every frame, alignment, per-side stroke weights with the largest as stroke weight, a dash pattern from the first visible side, effects for captured shadows, `clipsContent` for `hidden` or `clip` overflow, and a measured `NONE` fallback when the frame has unmapped alignment or a positioned or transformed child.
- Computed `flow-end` and `flex-end` alignment map to `MAX`, so the `UI/Card` footer's `justify-end` actions sit at the end in Figma.
- When a flex frame holds a positioned or transformed child (such as the checked `Switch` thumb's `translate`), the frame plans as a measured `NONE` layout and the child keeps its measured box.
- Text in a flex parent that the browser laid out on one line plans `textAutoResize: 'WIDTH_AND_HEIGHT'`; block text plans `'HEIGHT'` at its container's width.
- Pseudo-elements and form text become planned layers, and inline SVG markup becomes a vector layer.

## How accuracy is checked

The spec (`docs/spec/forgekit-bridge.spec.md`) is the source of truth for what the bridge does and what is proven. A requirement is `VERIFIED` only when a Playwright test tagged `@R-N` ran in the gate (`bun run gate`) and passed; no run, no `VERIFIED`. `UNTESTED` means the code exists and nothing proves it.

- The golden baseline check (`R-47`) captures the `manifest`-tagged stories, builds them through the executor against a fake Figma host and compares each node's position, size, padding, gap, alignment, fills, strokes, radius, opacity and typography, plus text and slot bindings, with the committed baseline in `packages/sync-testing/golden/`. Geometry must match within 1 pixel and style exactly; a difference fails naming the story, node and property. At this commit the spec describes 33 `manifest`-tagged stories and 19 component sets.
- The round-trip accuracy spec (`R-48`) compares a fresh capture, plan and build against the captured tree: geometry within 1 pixel, and layout mode, gap, padding, alignment, fills, strokes, stroke weight, radius, opacity, typography, structure, text and slot bindings exact; variant sets match those derived from the stories' `argTypes` and `args`.
- The write-back accuracy proof (`R-49`) raises every `manifest`-tagged story's light padding by 8 in the fake host and checks that rebuilding Storybook from the written sources renders every non-refused story's padding, gap and border-radius within 1 pixel of the edited frame.
- The `sync-testing:verify-capture` gate fails when the manifest carries no components, when a component is not `dom-measured` or has no measured layout, when a light or dark snapshot is missing, or when every screenshot is byte-identical.

### Still marked UNTESTED at this commit

The spec records these requirements as `UNTESTED` (code exists, no proof yet): the vector path from inline SVG (`R-54`), `dashPattern` for a dotted first visible border side (`R-60`), `clipsContent` false for `auto` or `scroll` overflow without `hidden` or `clip` (`R-61`), placement for `position: fixed` or `sticky`, a `relative` node with non-zero insets, or CSS `scale` or `rotate` (`R-62`), and reverse flex directions `row-reverse` / `column-reverse` (`R-63`).

## Known limitations

- **React only.** Capture is built on Storybook for React (`@storybook/react-vite`): it reads story args and argTypes through the React preview and maps React `children`-style element args to Figma slots. Vue, Svelte, Angular and other frameworks are not supported.
- **Boolean variants are generated one at a time.** Capture flips each boolean arg on its own, with the other booleans left as the story sets them, and does not capture every combination of several booleans. The Figma variant set therefore has one flipped variant per boolean, not the full Cartesian product.
- **Local only.** The registry binds loopback by default and runs on your machine; there is no hosted or cloud version.
- **No Figma Code Connect.** The bridge uses the Figma Plugin API and its own manifest and write-back format (`parameters.forgekitLayout`, story args and Tailwind classes); it does not read or generate Code Connect files.
- **Auto margins.** Capture reads padding and gap, not margins. In a flex container the plan stays auto-layout, Figma places children from the frame's alignment instead of the measured x, and `ml-auto` lands on the left. No current story relies on auto margins.
- **Flex wrap.** `flex-wrap` is not captured. A wrapped flex container plans as a single-line auto-layout, so Figma lays its children out on one row.
- **Images.** `<img>` and CSS background images are not captured. An `<img>` becomes a frame with its measured box and CSS background colour only, so Figma shows an empty frame with no image fill.
- **Gradients.** Only `background-color` is captured. A gradient or other `background-image` is ignored, so Figma shows the solid background colour or no fill.
- **RTL.** `direction` is not captured. Figma builds auto-layout left to right and maps text alignment other than centre, right/end and justify to LEFT, so right-to-left layout and alignment are not preserved.
- **Order.** CSS `order` is not captured. Children are captured and planned in DOM order, so Figma's auto-layout ignores `order`.
- **z-index.** `z-index` is not captured. Figma stacks layers in tree (DOM) order, so overlapping elements can paint in a different order.
- **Visibility.** Only `display: none` subtrees are skipped. An element with `visibility: hidden` is still captured and builds as a visible layer in Figma.
- **Percentage radii and gaps.** Percentage values are captured as their leading number in pixels (`parseFloat`), so a `50%` radius builds as 50 px and a percentage gap as that many pixels in Figma instead of a share of the box.
- **Text styling and truncation.** Text runs record content, the first font family in the stack, weight, size, line height, letter spacing, colour and alignment. Italic, underline, line-through, `text-transform` and truncation (`text-overflow: ellipsis`, line clamping) are not captured, so Figma shows the raw characters without those styles and truncated text as the full string.
- **Accepted trade-off: unmapped alignment keywords.** Justify or align values that do not map to a Figma enum (for example `space-evenly` or `baseline`) make the frame plan as a measured `NONE` layout instead of approximating the alignment.
- **Accepted trade-off: mixed border colours and styles.** Figma has one stroke paint and one dash pattern per layer, so the plan takes colour and dash style from the first visible side (top, right, bottom, left), keeps per-side weights, and sets the stroke weight to the largest side.
- **Accepted trade-off: overflow `auto` and `scroll`.** Only `hidden` and `clip` set `clipsContent`; `auto` and `scroll` do not clip in Figma because Figma clips but does not scroll.

## Known gaps

- **Generated artefacts are tracked.** `storybook-visual-manifest.json`, `storage/pending-mutations.json` and 66 PNGs under `storage/screenshots/` are build output committed to version control, so running the capture or a non-local mutation dirties the tree with regenerated files.
- **The write-back format is ad hoc.** Story-file edits still land as `parameters.forgekitLayout` and story args, a format this project invented; only padding, gap and border-radius edits on resolved cva components rewrite the component's own Tailwind class. Storybook's own `argTypes` and Figma Code Connect are the ecosystem artefacts to map onto.
- **argTypes come from the preview, not the index.** `storybook-static/index.json` carries no `args` or `parameters`, so the capture reads the prepared story through the preview; a story that declares no argTypes records `{}`.
- **The capture reads a Storybook preview internal.** Args and argTypes come from `window.__STORYBOOK_PREVIEW__.loadStory`, which is not a public contract; a Storybook upgrade could move it.
- **`mcp-server-manifest.json` disagrees with the MCP server source.** The MCP section of the README notes the manifest is out of date and that `apps/mcp-orchestrator/src/main.ts` is the tool truth.

## Source of truth

The requirement table lives in `docs/spec/forgekit-bridge.spec.md`; dated manual proof notes live in `docs/proof/`. Status vocabulary is `VERIFIED`, `FAILING`, `UNTESTED` and `MISSING`.
