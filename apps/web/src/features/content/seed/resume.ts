import { ATLAS } from "@richtillman/ui/atlas.ts"

import type { ResumeContent } from "./types"

export const RESUME_SECTIONS: ResumeContent = {
  summary:
    "Founding engineer of ForgeKit, an open-source MCP, agent-skill and component-kit suite with {{featured_npm_downloads}} npm downloads in 12 months. Fifteen years across five 0-to-1 startups, IC to Engineering Director. I build Nx monorepos, design systems, and React platforms from Figma through production. Seeking Staff or Principal roles in developer experience, AI platform, and design systems.",
  experience: [
    {
      title: "Founding Engineer - Open Source & AI Platform",
      company: "ForgeKit LLC",
      period: "Jun 2024 - Present",
      highlights: [
        "Founded and maintain ForgeKit: MCP servers for Storybook, Figma, Radix and Nx monorepo generation, a Figma plugin, and eleven published npm packages with {{featured_npm_downloads}} downloads in 12 months.",
        "Shipped forgekit-ui, a component kit with an MCP server inside it: 85 components, 96 stories, 10 open-code page blocks, an MCP server with 7 tools and 4 resources, and an Nx plugin that scaffolds it.",
        "Designed the agent context layer: reusable MCP servers and installable agent skills a repository takes with one command (npx skills add effinrich/forgekit-ui, feature-based-skill, feature-sliced-design-skill).",
        "Built the harness those agents run in: spec-stack with a hard gate and parallel agents, and agent-harness, whose gate writes its verdict from exit codes only and fails CI on a weakened gate.",
        "Shipped the applications on top of it, all AI-integrated: a design-token converter, an MCP server directory, two offline-first mobile apps, an AI writing studio, a two-way Storybook and Figma bridge, and an overlay CMS."
      ]
    },
    {
      title: "Senior Software Engineer, AI Platform",
      company: "ForgeKit LLC",
      period: "Nov 2025 - Present",
      highlights: [
        "Evaluated, ranked, and red-teamed frontier AI model output against React and TypeScript rubrics for confidential clients, authoring adversarial cases to expose model failure modes."
      ]
    },
    {
      title: "Staff Frontend Engineer & Tech Lead to Engineering Director",
      company: "Redesign Health",
      period: "Jul 2022 - Apr 2024",
      highlights: [
        "Promoted twice to Engineering Director; led delivery across three cross-functional teams (15+ members) while staying hands-on as a frontend architecture SME.",
        "Spearheaded a React design system of 74 reusable components (Storybook + Chromatic) adopted across teams: 30% dev-time reduction across a 10-15 engineer org.",
        "Engineered 20+ data-visualization components with custom hooks and Zustand: 40% rendering-overhead reduction on large datasets; established a Chromatic visual-regression workflow.",
        "Adopted Ponicode for AI-generated React unit-test scaffolding, raising test coverage on new components with less manual boilerplate.",
        "Built an onboarding methodology that trained backend engineers to production-level React in one month.",
        "Drove build-tooling modernization: migrated to Vite (org default bundler by early 2023) and Tailwind CSS, moved e2e from Cypress to Playwright, generated typed React Query hooks from OpenAPI specs, and wrote OIDC specs."
      ]
    },
    {
      title: "Senior Frontend Engineer & Tech Lead",
      company: "Pineapple Corporation",
      period: "Jan 2022 - Jul 2022",
      highlights: [
        "Architected Nx monorepo with a design-system-based shared UI library, a cross-platform (iOS, Android, web) application, and a NestJS backend.",
        "Built cross-platform architecture with Expo, Nx, and React Native (25% mobile performance gain for 100K+ users)."
      ]
    },
    {
      title: "Founding Frontend Engineer",
      company: "PHC Global",
      period: "Jul 2021 - Jan 2022",
      highlights: [
        "Founding frontend architect for a healthtech startup: built the core product for enterprise clients including Facebook and Amex, our first two customers, with a Mapbox GL risk heatmap clients used to schedule teams.",
        "Set up the foundational architecture: Nx monorepo with 30+ shared libraries and gRPC middleware (40% developer-experience improvement), NPS satisfaction up 35%, infrastructure costs down 30%.",
        "Standardized client state with Redux Toolkit (RTK) and server state with React Query across the platform."
      ]
    },
    {
      title: "Frontend Architect & Tech Lead",
      company: "EPCVIP - microfrontend platform",
      period: "Jan 2021 - Jun 2021",
      highlights: [
        "Built EPCVIP's microfrontend platform: a hub plus four authenticated applications as services, turning two React developers into feature owners.",
        "Made the correct path the only path: TypeScript, opinionated linting, a feature-based layout and Storybook component-driven development, enforced by tooling rather than argument.",
        "Sold them the thing they couldn't imagine: a UI library first. A custom Chakra UI build went up, and the Storybook feedback loop took them from copy-paste to owning dashboard features."
      ]
    },
    {
      title: "Greenfield Engineer",
      company: "Verizon Business",
      period: "Apr 2021 - Jun 2021",
      highlights: [
        "Concurrent engagement: built a WebRTC video platform for a large university in the Northeast, inside a brand-new division formed around the BlueJeans acquisition. Next.js, MobX and the BlueJeans SDK."
      ]
    },
    {
      title: "Lead Frontend Engineer",
      company: "Freebird",
      period: "Sep 2016 - Dec 2020",
      highlights: [
        "Built one of the earliest production React UI libraries on Storybook: a 200-component design system spanning B2B, B2C, and React Native, eliminating the need for separate iOS and Android teams.",
        "Migrated the team's Redux + Redux-Saga boilerplate to Redux Toolkit (RTK) in 2019, cutting state-management boilerplate and standardizing patterns across the design system.",
        "Served as design-engineering liaison across client, sales, and marketing; shipped B2B/B2C and internal dashboards (React, NestJS, D3.js) and a React Native app with real-time data views."
      ]
    },
    {
      title: "Lead Web Developer",
      company: "FaceCake Marketing Technologies (Los Angeles, CA)",
      period: "Oct 2010 - Sep 2016",
      highlights: [
        "Pioneered AR try-on for NARS, one of the first of its kind: compiled OpenCV to JavaScript via Emscripten for client-side computer vision over getUserMedia, with Pixi.js and Three.js, years ahead of mainstream WebAR.",
        "Shipped the NARS virtual try-on web app (~$400K/month revenue lift) backed by a real-time CMS on Firebase Realtime Database; owned the full lifecycle end-to-end."
      ]
    }
  ],
  projects: [
    {
      title: "ForgeKit UI",
      detail: `${ATLAS.uiKit.components} components on Ark UI v5 and Panda CSS v2, ${ATLAS.uiKit.pageBlocks} open-code page blocks, two semantic themes on one token set, zero inline styles enforced twice, ${ATLAS.uiKit.stories} stories with play interaction tests, and an MCP server with ${ATLAS.uiKit.mcpTools} tools and ${ATLAS.uiKit.mcpResources} resources. MIT, at ui.forgekit.cloud.`
    },
    {
      title: "ForgeKit",
      detail:
        "Open-source MCP server suite and Figma plugin: forgekit-storybook-mcp, forgekit-figma-mcp, forgekit-radix-mcp and forgekit-nx-builder, plus the Nx plugins. {{featured_npm_downloads}} npm downloads in 12 months."
    },
    {
      title: "ForgeKit Bridge",
      detail:
        "Bidirectional between a compiled Storybook build and a Figma file: tagged stories are measured in a real browser and built into Figma frames, and Figma edits come back as Tailwind classes. A write is confined to its own story."
    },
    {
      title: "TokenCast",
      detail:
        "Paste design tokens (Figma variables, CSS custom properties, or a Tailwind config), get a live preview and exportable theme code for Tailwind, Chakra, and shadcn/ui, with server-rendered Save and Share links. React Router, React 19, Supabase; Lighthouse 100 performance, 91 accessibility (measured Nov 2026)."
    },
    {
      title: "GhostCraft",
      detail:
        "AI writing studio (ghostcraft.app): a Gemini AI copilot inside a distraction-free editor, four atmospheric themes, Firestore autosave with version snapshots, and a client-side PDF, Markdown, and JSON export engine. React, Tailwind v4, ProseMirror. Public interactive demo."
    },
    {
      title: "Till",
      detail: `Tip and sales book for servers and bartenders, in TestFlight: a local book with a Supabase outbox, a merge policy and a state machine for sync, on-device receipt OCR, and the tip math under test. ${ATLAS.till.testFiles} test files. Public repo.`
    },
    {
      title: "Hira",
      detail: `${ATLAS.hira.testFiles} test files on an ADHD brain dump and micro-task planner: Expo and TanStack DB with durable offline transactions, Firebase rules tested in the emulator, and a Cloudflare Worker API with durable rate limiting. Shipping now.`
    },
    {
      title: "Santa Chat AI",
      detail:
        "AI-powered Santa Claus experience: real-time chat, live phone calls, and SMS with Santa via ElevenLabs text-to-speech and Twilio, Stable Diffusion images, Stripe subscription tokens, and per-user personalization. Next.js, React, Chakra UI, Zustand, MongoDB."
    },
    {
      title: "agent-harness",
      detail:
        "A project-agnostic harness for feature work with Claude Code subagents: an architect, implementer and QA loop, a gate that writes its verdict from exit codes only, and a CI guard that fails a pull request that weakens the gates. It runs on every project and repository."
    },
    {
      title: "spec-stack",
      detail:
        "Spec-driven development for Claude Code: research, clarify, propose, hard gate, implement, verify, archive, re-entrant at every step and enforced by hooks, with parallel agents and a bounded QA cycle."
    },
    {
      title: "feature-based-skill",
      detail:
        "The portable feature-based architecture skill, plus the per-project agent workflow files (AGENTS.md, CLAUDE.md, Cursor and Windsurf rules) that point at it. Installable with npx skills add effinrich/feature-based-skill."
    },
    {
      title: "feature-sliced-design-skill",
      detail:
        "Feature-Sliced Design skills that keep coding agents on the layer and public-API path: a closed gate, a stop hook and a shell guard that blocks hook bypasses, with an Nx variant that generates slices."
    },
    {
      title: "pix-headroom",
      detail:
        "A manager for token-optimization plugins in the Pi coding agent: one overlay lists every managed optimizer, toggles it, sets its intensity, and warns when two enabled plugins overlap in coverage."
    },
    {
      title: "ForgeKit Studio - Overlay CMS",
      detail:
        "An Overlay CMS a client site vendors into its own repo: an inline editor where an AI drafts inside a bounded region that a human approves before publish. In development."
    }
  ],
  skills: [
    "JavaScript (15 yrs) / TypeScript (strict)",
    "React 19 / Next.js",
    "React Native / Expo",
    "TanStack Start / Query",
    "Node.js / NestJS",
    "Pixi.js / WebGL / Three.js / OpenCV",
    "Storybook 10+ / Chromatic",
    "Chakra UI / shadcn / Tamagui / Ark UI",
    "Tailwind CSS / Figma Code Connect",
    "MCP / Claude Code / Cursor",
    "AI evaluation & red-teaming",
    "Nx / Turborepo / Vite / Oxlint",
    "Redux Toolkit / Zustand",
    "Supabase / PostgreSQL",
    "Vitest / Playwright / RTL",
    "WCAG 2.1 AA"
  ]
}





