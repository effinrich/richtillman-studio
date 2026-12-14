# Harness

Project rules live in `AGENTS.md`. This file is the loop, the gate, the surfaces, and the contracts.

## Loop

`harness-architect` → `harness-implementer` → `harness-qa`

Agent definitions: `.claude/agents/`. A one-file question skips the loop.

1. Architect writes `_workspace/01_architect_scope.md` (surfaces, files, acceptance). No product edits.
2. Implementer changes only those files and writes `_workspace/02_implementer_notes.md`.
3. QA compares producers and consumers, then runs the gate. Report: `_workspace/03_qa_report.md`.
4. A failed gate goes back to the implementer once, then QA again. Stop after that and report the fail.

## Gates

`node scripts/verify-gates.mjs`

Runs every command in `harness.config.json` `gates` and writes `_workspace/gates.json`. The gates pass only when that file says `pass`. Do not write the file by hand; a hook blocks it, and CI (`.github/workflows/gates.yml`) re-runs the gates and is the real verdict.

CI: `.github/workflows/gate-loosening.yml` fails a PR that weakens lint (oxlint, ESLint), tsconfig, test or coverage settings, unless the PR carries the `gate-change-approved` label.

## Surfaces

- ui-primitives: `packages/ui/src/` (root primitives, `models.ts`, `npm-packages.ts`, `contact-copy.ts`, `styles/`)
- ui-layout: `packages/ui/src/layout/` (and sticky `packages/ui/src/in-page-tabs.tsx`)
- ui-composites: `packages/ui/src/composites/`
- ui-screens: `packages/ui/src/screens/`
- storybook: `packages/ui/.storybook/` and colocated `packages/ui/src/**/*.stories.tsx`
- storybook-mcp: `packages/storybook-mcp/src/` and `packages/storybook-mcp/scripts/`
- web-routes: `apps/web/src/routes/` and `apps/web/src/features/` (page containers)
- web-content: `apps/web/src/features/content/` (seed data, live npm counts, server queries) and `apps/web/d1/`
- web-worker: `apps/web/src/server.ts`, `apps/web/src/lib/`, and `apps/web/wrangler.jsonc`

## Contracts

| Contract                                     | Producer                                                                                        | Consumer                                                                                                                                          |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| UI view models & screen props                | `packages/ui/src/models.ts`, `packages/ui/src/screens/*.tsx`                                    | `apps/web/src/features/*/*-page.tsx`, `apps/web/src/features/content/queries/*.ts`                                                                |
| Contact form, honeypot & D1 store            | `packages/ui/src/composites/contact-form.tsx`, `packages/ui/src/composites/contact-honeypot.ts` | `apps/web/src/features/content/queries/contact.ts` → `contact-handler.ts` → `contact-store.ts`, `apps/web/d1/0001_contact_messages.sql`           |
| Contact address & copy constants             | `packages/ui/src/contact-copy.ts`                                                               | `packages/ui/src/layout/site-footer.tsx`, `packages/ui/src/composites/contact-info.tsx`, `packages/ui/src/composites/contact-form.tsx`            |
| Live npm download token interpolation        | `packages/ui/src/npm-packages.ts`, `apps/web/src/features/content/npm-downloads.ts`             | `apps/web/src/features/content/seed-data.ts`, `apps/web/src/features/content/case-study-details.ts`, `apps/web/src/features/content/queries/*.ts` |
| Tailwind `@source` scan across app & UI      | `packages/ui/src/styles/app.css`                                                                | `apps/web/src/styles/app.css`, `apps/web/src/**/*.tsx`                                                                                            |
| Worker HTML headers (`no-transform`, `gzip`) | `apps/web/src/lib/document-response.ts`                                                         | `apps/web/src/server.ts`                                                                                                                          |
| Colocated Storybook sibling-import contract  | `packages/storybook-mcp/src/utils/scanner.ts`, `generator.ts`, `validator.ts`                   | `packages/ui/src/**/*.stories.tsx`                                                                                                                |

## Out

- A second loop. This file is the loop; `verify-gates.mjs` is the gate.
- Review writeups outside `_workspace/`. Evidence is the scope, the notes, the QA report, and `gates.json`.
