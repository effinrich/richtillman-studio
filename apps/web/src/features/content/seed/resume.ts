import { ATLAS } from "@richtillman/ui/atlas.ts"
import type { ResumeContent } from "./types"

export const RESUME_SECTIONS: ResumeContent = {
  summary:
    "Staff Software Engineer, 15 years across five 0-to-1 startups, IC to Engineering Director. I build Nx monorepos, design systems, and frontend platforms from Figma through production. Creator of ForgeKit, an open-source CLI and MCP suite with {{featured_npm_downloads}} npm downloads in 12 months. Seeking Staff or Principal roles in developer experience, AI platform, and design systems.",
  experience: [
    {
      title: "Founder and Staff Engineer, Independent",
      company: "ForgeKit (open source)",
      period: "Jun 2024 - Present",
      highlights: [
        "Built and maintain ForgeKit: an open-source suite of MCP servers, a Figma plugin, and a deterministic Nx monorepo generator, published as 11 npm packages.",
        "Designed the agent context layer as harness and spec tooling for AI coding agents, shipped as reusable MCP servers rather than one-off scripts."
      ]
    },
    {
      title: "Consultant, AI Model Evaluation & Red-Teaming",
      company: "Independent (frontier AI labs)",
      period: "Nov 2025 - Present",
      highlights: [
        "Evaluated, ranked, and red-teamed frontier AI model output against React and TypeScript rubrics across three contract engagements for confidential clients, authoring adversarial cases to expose model failure modes."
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
      title: "Lead Frontend Engineer",
      company: "Freebird",
      period: "Sep 2016 - Jan 2021",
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
      title: "ForgeKit",
      detail:
        "Independent open-source developer-tooling venture (Jun 2024 to Present): an open-source CLI and MCP server suite connecting Figma, React, and Storybook. {{featured_npm_downloads}} npm downloads in 12 months across two published Figma-to-React MCP packages."
    },
    {
      title: "ForgeKit Core CLI",
      detail:
        "TypeScript CLI for scaffolding Nx monorepos with React 18, Storybook 10+, Vitest, Playwright, and GitHub Actions CI/CD; targets Chakra UI, shadcn/ui, and Tamagui across web and universal React Native. Used to scaffold ForgeKit itself."
    },
    {
      title: "ForgeKit Figma MCP",
      detail:
        "MCP server extracting Figma variables and design tokens; generates typed theme configs for Chakra UI, Tailwind, and shadcn, enabling AI-driven design-to-code workflows."
    },
    {
      title: "ForgeKit Storybook MCP",
      detail:
        "MCP server exposing Storybook metadata, argTypes, and usage patterns for story generation, documentation, and component testing. Direct experience designing the context an agent needs to complete a task correctly."
    },
    {
      title: "ForgeKit UI",
      detail:
        `${ATLAS.uiKit.components} components on Ark UI v5 and Panda CSS v2, ${ATLAS.uiKit.pageBlocks} open-code page blocks, two semantic themes, a machine-readable registry, an installable agent skill, and an MCP server with ${ATLAS.uiKit.mcpTools} tools and ${ATLAS.uiKit.mcpResources} resources. ${ATLAS.uiKit.downloads12mo} npm downloads since 30 Nov.`
    },
    {
      title: "Agent skills",
      detail:
        "Installable agent skills published for teams: npx skills add effinrich/forgekit-ui teaches an agent the design system, the registry and the zero-inline-style contract; npx skills add effinrich/feature-based-skill installs the portable architecture skill."
    },
    {
      title: "GhostCraft",
      detail:
        "AI writing studio (ghostcraft.app): a Gemini AI copilot inside a distraction-free editor, four atmospheric themes, Firestore autosave with version snapshots, and a client-side PDF, Markdown, and JSON export engine. React, Tailwind v4, ProseMirror. Public interactive demo."
    },
    {
      title: "Santa Chat AI",
      detail:
        "AI-powered Santa Claus experience: real-time chat, live phone calls, and SMS with Santa via ElevenLabs text-to-speech and Twilio, Stable Diffusion images, Stripe subscription tokens, and per-user personalization (parents’ child’s name). An ElevenLabs 300K-token grant. Next.js, React, Chakra UI, Zustand, MongoDB."
    },
    {
      title: "Textation",
      detail:
        "AI character chat and avatar platform, pivoted from Santa Chat AI: custom characters with LLM chat, ElevenLabs text-to-speech, Deepgram speech-to-text, image generation, SadTalker talking-head video, and live WebSocket voice, with Stripe payments and Twilio SMS. Next.js, React, Chakra UI, Zustand, MongoDB."
    },
    {
      title: "MCP Atlas",
      detail:
        "Curated, link-verified directory of 18 official and community Model Context Protocol servers, searchable and filterable. Astro with Zod-validated content collections and islands architecture; Lighthouse 100 accessibility, 100 performance (measured Nov 2026)."
    },
    {
      title: "TokenCast",
      detail:
        "Paste design tokens (Figma variables, CSS custom properties, or a Tailwind config), get a live preview and exportable theme code for Tailwind, Chakra, and shadcn/ui, with server-rendered Save and Share links. React Router, React 19, Supabase; Lighthouse 100 performance, 91 accessibility (measured Nov 2026)."
    },
    {
      title: "Hira",
      detail:
        `${ATLAS.hira.testFiles} test files on an offline-first app: Expo and TanStack DB with durable offline transactions, Firebase rules tested in the emulator, and a Cloudflare Worker API with durable rate limiting. CI fails the build if a quality gate is loosened. Shipping now.`
    },    {
      title: "Tidy App",
      detail:
        "Offline-first React Native + Expo app; Zustand + TanStack Query; Supabase; Figma Code Connect; 90% test coverage. Built with both Claude Code and Cursor, including production use of Cursor's background agent (verified via git co-author trailers on merged PRs). tidyapp.me."
    },
    {
      title: "Serial One",
      detail:
        "Dec 2021 to Jan 2022: Turborepo monorepo browsing live Candy Digital NFT sale listings (MLB-licensed digital trading cards), filterable by player name and rarity tier, with Coinbase Commerce crypto-donation checkout. Next.js, React, Chakra UI, MongoDB, SWR. app.serialone.io."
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
