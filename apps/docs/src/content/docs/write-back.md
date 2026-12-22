---
title: "Write-back rules"
---

In Figma, a designer edits a synced frame's auto-layout properties: layout mode, gap, padding, alignment or corner radius. The plugin posts the frame's geometry and the baseline it was built with to the registry, and the registry decides what happens to the source.

Only a change to layout mode, gap, padding, alignment or corner radius sends a mutation. Moving a synced component, resizing it or changing a property the sync does not read sends nothing. Repeated edits to one component are debounced into one mutation 300 ms after the last edit for that `storybookId`.

## Local mode: edits reach the working tree

`bun run dev:sync` and `forgekit start` run the registry in local mode (`BRIDGE_MODE=local`). In local mode:

- **A cva component under `packages/ui/src/components/ui`.** A padding, gap or border-radius edit is planned as a rewrite of the component's own Tailwind class strings: spacing tokens for padding and gap, the UI radius scale or an arbitrary pixel radius for border-radius, keeping non-layout classes. The story file is never written. The registry returns a unified diff and summary without writing, the **ForgeKit** panel lists it under **Component edits awaiting confirmation**, and the file is written only after you press **Confirm**. **Discard** writes nothing and records nothing. If the file changed after the diff was shown, the edit is refused as stale and nothing is written. The panel reports **Applied**, **Partly applied** or **Refused**, and the result is reviewable with `git diff`.
- **Other resolved targets.** These keep the story-args path, for example `Components/Card` writes `padding: 24` into its story args. A write that targets a story file carries `storyName` and changes only that story's export; a file holding several stories is refused without `storyName` rather than having its first match rewritten. A CSS Module component's `styles.*` bindings are never rewritten; the story args or typed prop default change instead.
- **A shared padding value.** When the four padding sides differ and the target has one `padding` value (a story arg or a component prop default), that value is left unchanged and the result names the four sides, instead of writing one side to all four.

### Refused with a reason

An edit with no safe target is refused with a `422`, a clear reason ending in "Nothing was written.", and nothing is written. The refusal is recorded as an error result and is not reported as applied in `/api/sync/applied` or `/api/sync/pending`.

The refusals listed in the spec (`R-53`) are: a component with no cva variants and no rendered prop; a cva variant set that belongs to another part of the file; an out-of-scope-only edit on a cva component such as only position, size or alignment changed (which is never written into the story file as story args); a `className` override; more than one active class setting the property; no active class setting the property; and a non-cva component that does not render the edited prop.

A target path outside the workspace throws and nothing is written. The non-interactive CI apply script refuses a component write that needs confirmation and writes nothing.

## Outside local mode: staged and optionally dispatched

`bun run dev:backend` without local mode stages a mutation in `storage/pending-mutations.json`. It optionally fires a GitHub `repository_dispatch` event named `figma_canvas_mutation` when `BRIDGE_GITHUB_TOKEN` and `BRIDGE_GITHUB_REPO` are set. With either missing, the mutation is still staged and the response says `"webhookTriggered": false` with the message `"Canvas modifications staged locally (remote GitHub webhook skipped due to missing env vars)."`

The dispatched `figma-to-code-sync.yml` workflow runs `nx run sync-testing:apply-mutation`, and when the script prints `FORGEKIT_MUTATION_PATH=<file>` it commits that file to a new `sync/figma-canvas-update-<timestamp>` branch and pushes it. That script fails closed on a component write that needs confirmation: it writes nothing, exits 1 and prints no `FORGEKIT_MUTATION_PATH`.

## How layout translates to classes

- `layoutMode: "VERTICAL"` becomes `flex flex-col`; `"HORIZONTAL"` becomes `flex` and `"NONE"` becomes `block`.
- `itemSpacing 24` becomes `gap-6`.
- Four equal paddings of 32 become `p-8`; unequal sides become `px-`/`py-`/`pt-` and so on.
- `borderRadius` snaps to the nearest token, but the two write-back paths use different radius tables. On the `updatedClasses` response path, `SYSTEM_TOKEN_REFERENCE_DEFAULTS.borderRadius` in `packages/sync-core/src/resolvers/tailwind.ts` (with `snapToNearestRadiusToken`) maps `6` to `rounded-md` and `8` to `rounded-lg`. On the resolved cva component rewrite path, `RADIUS_BY_CLASS` in `packages/sync-core/src/component-writeback.ts` (with `radiusToken`) maps `6` to `rounded-sm` and `8` to `rounded-md`.
- When present, width and height become `w-*`/`h-*`, alignment becomes `justify-*`/`items-*` and position becomes `left-*`/`top-*`.

The response carries `updatedClasses` and `pandaProps`. The Panda adapter emits typed props and rejects `className`.

## Write-back format

Story-file edits land as `parameters.forgekitLayout` and story args, a format this project invented. Only padding, gap and border-radius edits on resolved cva components rewrite the component's own Tailwind class. Storybook's `argTypes` and Figma Code Connect are the ecosystem artefacts to map onto. See [Capture accuracy and known limits](/capture-accuracy/) for the other known gaps.
