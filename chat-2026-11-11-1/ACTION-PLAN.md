# SEO/GEO Plan — Orkas

**Target:** https://orkas.ai/  
**Snapshot:** 11 November 2026  
**Scope:** Strategy plan based on a fresh homepage crawl plus five representative pages. This is a recommendation plan, not a source-code or production change.

## Executive summary

Orkas already exposes a useful buyer journey: homepage, use cases, pricing, comparisons, docs, and security. The sample was indexable and technically strong; the clearest near-term opportunities are to make each page's purpose immediately quotable, give every keyword cluster one owner, and strengthen first-party evidence before expanding content. The site has no measured query/traffic baseline in this run, so keyword targets below are hypotheses, not demand forecasts.

### Snapshot and evidence boundaries

- **SEO Health: 82/100** in the combined report; **technical audit alone: 90/100**. No critical or high technical findings. The combined score includes content/media findings and covers assessed checks only.
- **GEO readiness: 86/100** for the homepage. This is an on-page readiness score, **not** a measure of actual AI citations or share of voice. Entity status was returned as `recognized`; this does not prove any model mentions or cites Orkas.
- Homepage live crawl: HTTP 200, indexable, 2,262 words, and Organization, SoftwareApplication, WebSite, and FAQPage structured data detected. Six of eight images lacked alt text. The opening paragraph was 44 characters. Both counts are measured crawl facts; the answer-first recommendation is an estimated heuristic.
- Sampled page scores: `/pricing/` 98 SEO / 90 GEO; `/compare/` 100 / 90; `/use/` 98 / 90; `/docs/` 100 / 90; `/security/` 96 / 90. All five fetched successfully with HTTP 200. The crawler reported very short openings on the sampled pages (11–16 characters); treat the opportunity to add direct answers as an estimated content recommendation.
- Performance/Core Web Vitals were not assessed. No rankings, search traffic, conversions, competitor share, or AI citations were measured. No Search Console or Bing query export was available in this run.
- The keyword phrases below were harvested from web-search result text and processed as phrasing candidates. This is not a dedicated Google autocomplete/PAA pull; the phrases are not volume, difficulty, or ranking evidence. Search-derived claims are not labeled Measured.

## Keyword clusters and page ownership

| Cluster / candidate phrases                                                                                                                   | Intent hypothesis                   | One owner                                                               | Plan                                                                                                                                                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **AI agents for business; AI agent for business**                                                                                             | Commercial / category evaluation    | Homepage — https://orkas.ai/                                            | Keep the home page as the category landing page. Define what Orkas is, who it is for, what work it supports, and how to evaluate it. Validate exact wording and demand in query data before retitling.                                     |
| **AI agents for small business; AI agent team for small business; AI team for small business; open-source AI team for a one-person business** | Commercial + use-case research      | Use cases — https://orkas.ai/use/                                       | Expand the existing hub around verified jobs/workflows and audience fit. Do not imply a workflow is supported unless product proof exists. Consider separate industry/task URLs only if query/page data and product evidence justify them. |
| **AI automation for SMBs; AI employee automation**                                                                                            | Informational / problem exploration | Blog — https://orkas.ai/blog/                                           | Use one explainer/guide cluster to teach where agents fit in business workflows, then link to the matching use case, docs, and pricing page. Keep “AI employee” as a secondary wording test until its audience fit is verified.            |
| **AI agents vs agentic AI**                                                                                                                   | Informational / comparison          | Blog explainer; product comparisons remain at https://orkas.ai/compare/ | Explain terms and limits in an editorial guide. Keep `/compare/` for product-to-product evaluation (its current title names ChatGPT, Codex, n8n, and more). Avoid overlapping pages targeting the same question.                           |
| Pricing, credits, cloud sync (buyer-stage topic inferred from the existing page title)                                                        | Transactional / plan evaluation     | https://orkas.ai/pricing/                                               | Make plan differences, included usage, credits, sync behavior, limits, and next step easy to compare. Verify all pricing and plan facts against the live product.                                                                          |
| Setup, agents, skills, automations, connectors (topics from the existing docs title)                                                          | Navigational / implementation       | https://orkas.ai/docs/                                                  | Keep setup and capability instructions canonical here; link from use cases and comparisons rather than duplicating full instructions.                                                                                                      |
| API keys, local-first data, key handling (topics from the existing security title)                                                            | Trust / risk evaluation             | https://orkas.ai/security/                                              | Make verifiable security and data-flow facts easy to find; link the relevant implementation documentation. Do not publish unverified assurances.                                                                                           |

**Cannibalization rule:** one canonical owner per query cluster. Homepage owns the broad product category; `/use/` owns outcomes and jobs; `/compare/` owns product comparisons; blog owns definitions and how-to education; pricing owns plans; docs owns setup; security owns risk/data handling. Link supporting content to the owner instead of cloning its full answer.

## Core-page intent map

| Owner URL / observed role                                                          | Primary question to answer                                                       | Answer-ready passage/block to add or sharpen                                                                                                                                 | Evidence / trust block                                                                                                                                | Recommended matching schema                                                                                                                                                                                        |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| https://orkas.ai/ — “Direct your AI team by chat, and scale your business.”        | What is Orkas, who is it for, and what can the AI team do?                       | A concise 1–2 sentence definition in the opening, followed by a “how it works” sequence and links to use cases, pricing, docs, and security. Use only verified capabilities. | A product demo or screenshots, supported workflow list, actual integrations, and an explicit route to pricing/docs.                                   | Existing Organization + WebSite + SoftwareApplication types; keep fields consistent with visible copy and verified company profiles. FAQPage only when it matches visible Q&A; do not rely on it for rich results. |
| https://orkas.ai/use/ — “AI Agent Use Cases…”                                      | What work can a team of agents actually do, and what requires human review?      | Workflow cards: job → input/context → steps → output → human checkpoint; add a direct summary before the cards.                                                              | First-party demos or reproducible examples, supported tools/integrations, workflow boundaries, and any outcome evidence with a source.                | WebPage; BreadcrumbList for the deep page. Add Article only if a section is genuinely editorial.                                                                                                                   |
| https://orkas.ai/compare/ — “AI Agent Comparisons — ChatGPT, Codex, n8n & More”    | How does Orkas differ from the named alternatives, and which workflow fits each? | A dated comparison table with criteria, a short answer at the top, and links to the matching use case, docs, and pricing.                                                    | Cite first-party product documentation for Orkas claims and official product documentation for competitor facts; disclose comparison method and date. | WebPage + BreadcrumbList. Article only if this is an editorial comparison; avoid unsupported Product markup.                                                                                                       |
| https://orkas.ai/pricing/ — “Plans, Credits & Cloud Sync”                          | Which plan/credit model fits me, what is included, and what are the limits?      | Direct plan-fit summary followed by a plan/credits/sync comparison, examples, limits, and concise FAQs that reflect actual plan terms.                                       | Current plan facts, billing/usage definitions, date of verification, and direct links to terms/docs.                                                  | WebPage + BreadcrumbList. Product/Offer only if the visible offers and required fields are accurate and current.                                                                                                   |
| https://orkas.ai/docs/ — “Agents, Skills, Automations, Connectors”                 | How do I get started and configure the relevant capability?                      | A short setup answer, prerequisites, ordered steps, expected outcome, troubleshooting, and links to the relevant use case.                                                   | Versioned instructions, verified screenshots/examples, ownership and “last reviewed” date.                                                            | WebPage + BreadcrumbList; Article/TechArticle only where the page is a substantive guide.                                                                                                                          |
| https://orkas.ai/security/ — “API Keys, Local-First Data & No Proxy for Your Keys” | Where do data and API keys go, and what controls can a customer verify?          | An opening answer plus a simple data-flow/control summary; link to detailed docs and clearly identify limitations.                                                           | Security owner/reviewer, source-of-truth policy/docs, exact data-flow and key-handling facts, and visible review date.                                | WebPage + BreadcrumbList; Organization details remain consistent site-wide.                                                                                                                                        |

## Content and GEO program

1. **Answer-first product pages.** Add a direct, factual opening answer on the homepage and each priority buyer page. The first paragraph should say what the page answers; then provide the detailed proof. Do not use a generic “AI is changing everything” lead-in.
2. **Workflow-led use-case content.** Expand `/use/` with only product-supported workflows. For each, show trigger/input, context/tools, agent steps, output, human approval/escalation, and a demo or other first-party proof. Create a separate URL only for a distinct query cluster and a distinct workflow with adequate evidence.
3. **Comparison content.** Keep the existing product comparison page focused on named alternatives and objective criteria. Publish an “AI agents vs. agentic AI” explainer separately only after query validation; distinguish category definitions from product claims and cite authoritative primary sources.
4. **Pricing content.** Clarify plans, credits, cloud sync, usage limits, and plan-fit examples using live approved facts. Keep all numbers/date-sensitive claims traceable to current first-party documentation.
5. **Docs and security as trust assets.** Make setup instructions actionable and the security page specific, reviewable, and consistent with docs. Link them from product/use-case pages at the point where a buyer asks about setup, data, or API keys.
6. **GEO citation readiness.** Prefer short direct answers, descriptive headings, workflow tables, explicit limitations, first-party documentation links, and descriptive alt text. Keep Organization/WebSite identity consistent. Use `sameAs` only for verified official profiles. Do not equate the GEO score or entity status with actual AI citations.
7. **Editorial trust contract.** For every substantial guide/comparison: show a named author and qualified human reviewer, a visible published/updated date, and primary-source citations for statistics, standards, or claims. Every factual product claim should map to an approved first-party source. Do not add FAQs or FAQPage JSON-LD solely to chase rich results; keep markup one-to-one with visible content.

## Execution sequence

1. **SEO lead + analytics owner — S/M effort — 1–2 weeks.** Export page-level Google Search Console and Bing Webmaster query data if available; map query clusters to exactly one URL and record a baseline. Validation window: before content expansion, then first 28-day comparison after publishing.
2. **Product marketing + security reviewer — M effort — 1–2 weeks, in parallel with step 1.** Build a source-of-truth proof inventory for product capabilities, workflows, pricing, integrations, data flow, and security. Validation window: editorial review before any copy is published.
3. **SEO/content lead + product writer — M effort — 1–2 weeks after steps 1–2.** Add/adjust answer-first blocks and internal links on the home, use, compare, pricing, docs, and security pages. Validation window: live crawl immediately after publish; page-level query review after 28 days.
4. **Content owner + subject-matter reviewer — M/L effort — 2–4 weeks after query selection.** Produce one task-led use-case guide and one distinct category/comparison explainer from validated clusters. Validation window: fact check at publish, query/click review at 28 and 60 days.
5. **Web/content editor — S effort — within the next content release.** Add accurate alt text to meaningful images and tighten overlong titles/descriptions. Validation window: recrawl immediately after publication.
6. **SEO lead — S effort — monthly review after launch.** Compare page-level query ownership, indexability, clicks/impressions/CTR/position, and content changes; separately request an AI visibility probe if actual model mentions/citations are a future KPI. No AI visibility baseline was collected here.

## P0/P1 execution cards

### P0-1 — Establish query-to-page ownership before expanding content

- **Evidence (Measured / Estimated):** The crawler and report found two opportunity rows, both inferred/Estimated with low confidence; zero rows had measured query metrics. No Search Console/Bing export was present. Rankings and traffic are unknown.
- **Action:** Export query + page rows from Search Console/Bing if available, reconcile the target market, map each validated cluster to one canonical owner URL, and document overlaps/cannibalization. If exports are unavailable, retain the map above as an Estimated hypothesis and say so.
- **Leading indicator:** Every priority cluster has one owner URL and a baseline (impressions, clicks, CTR, average position) or an explicit “no data” status.
- **Failure criterion:** Priority clusters remain unmapped, multiple pages target the same intent without a documented role, or a baseline is presented without returned query/page rows.

### P0-2 — Approve first-party proof and trust facts

- **Evidence (Measured / unverified):** The live crawl confirms that pricing, use-case, comparison, docs, and security pages exist; it confirms homepage schema types. The actual factual support behind individual product, pricing, and security claims was not reviewed in this bounded crawl.
- **Action:** Create a reviewed source-of-truth sheet with each approved capability, workflow, integration, plan/credit fact, security/data-flow fact, demonstration or proof asset, source owner, and review date. Require a named author/reviewer for editorial claims.
- **Leading indicator:** Every new or materially revised P1 claim links to an approved first-party source or an authoritative external source; security and pricing statements have a current reviewer/date.
- **Failure criterion:** Any P1 page contains unsupported, contradictory, outdated, or unverifiable product/security/pricing claims at editorial review.

### P1-1 — Make key pages answer-first and quotable

- **Evidence (Measured + Estimated):** Homepage opening paragraph is 44 characters; sampled pricing, compare, use, docs openings were 14, 14, 16, and 11 characters. The crawler-based content/GEO heuristic flags no direct answer up top; this is an Estimated content judgment, not evidence of AI citation failure.
- **Action:** Add a factual 1–2 sentence direct answer within the first 30% of each buyer page, then make the rest of the page substantiate that answer with steps, tables, and links. Use the P0-2 approved facts.
- **Leading indicator:** Recrawl shows each priority page opening answers its primary question directly and links to the relevant proof/next step.
- **Failure criterion:** The answer remains buried, opening text stays generic, or the new answer cannot be substantiated by first-party evidence.

### P1-2 — Build workflow-led content from validated clusters

- **Evidence (Observed / Estimated):** Search-result text surfaced phrasings including “AI agents for business,” “AI agents for small business,” “AI team for small business,” “AI automation for SMBs,” and “AI agents vs agentic AI.” These are phrase candidates only; no volume, difficulty, rankings, or user demand was measured. The site already has `/use/`, `/compare/`, `/blog/`, and agent-related navigation.
- **Action:** After P0-1, choose 1–2 clusters with actual fit and evidence; expand `/use/` for verified workflows and publish a separate educational guide only when its intent is distinct. Link each piece to one owner URL and avoid duplicating the same answer across product pages.
- **Leading indicator:** Each selected cluster has one owner, a unique answer block, first-party workflow proof, internal links, and a page-level Search Console baseline; review impressions/clicks/CTR and qualified on-page actions where analytics are available.
- **Failure criterion:** Content duplicates an existing owner page, relies on unsupported use cases, or receives no relevant page-level impressions/engagement after the agreed 60-day observation window; reassess the topic rather than multiplying similar URLs.

### P1-3 — Add first-party proof and editorial trust blocks

- **Evidence (Measured / unverified):** `/pricing/`, `/compare/`, `/use/`, `/docs/`, and `/security/` were reachable and have relevant page titles. The crawl did not verify the detail or freshness of underlying proof, author/reviewer information, or citations.
- **Action:** Add workflow evidence to use cases, dated methodology and primary-source citations to comparisons, current plan facts to pricing, and a reviewed data-flow/controls summary to security. On editorial content show author, qualified reviewer, visible published/updated date, and citations for factual/statistical claims.
- **Leading indicator:** Every high-value factual claim has a source; trust pages expose a named owner/reviewer and current review date; users can navigate from claim to proof.
- **Failure criterion:** Key copy remains generic, unverifiable, inconsistent with docs, or lacks sources/reviewer/date where needed.

### P1-4 — Fix homepage image alt coverage

- **Evidence (Measured):** Six of eight homepage images lack alt text in the live crawl.
- **Action:** Add concise, descriptive alt text to meaningful content images; use empty alt for purely decorative images. Do not stuff keywords.
- **Leading indicator:** Recrawl confirms appropriate alt coverage for all informative images.
- **Failure criterion:** Informative images remain unlabeled or alt text inaccurately describes the visual.

## P2 polish and validation

- Homepage title is 61 characters and meta description 171 characters; `/use/` title is 64 characters and `/pricing/` meta description 253 characters. Tighten where it improves clarity and likely snippet fit, then recrawl. Leading indicators: homepage title ≤60 characters and descriptions near 150–160 characters; failure: still over the agreed limits or loses the page's core intent. These are low-severity measured length findings, not a guarantee of ranking or CTR gains.
- Keep existing FAQPage markup only if it accurately matches visible Q&A. Do not forecast FAQ rich results; the report flags the limited current eligibility of FAQ rich results for most sites.
- Run Core Web Vitals separately; no performance evidence was assessed in this snapshot.

## Evidence ledger

- **Measured:** Current crawl/audit values and sample status/page scores above. Source: fresh Skill crawl/report on 11 November 2026. Measurements describe this snapshot only.
- **Estimated:** Keyword-to-page intent mapping, content recommendations, and answer-first findings. Search-derived phrase candidates are not search-volume data.
- **Unverified:** Search rankings/traffic/conversions, keyword volume/difficulty, page-level query ownership, individual AI citations/share of voice, current first-party claims beyond page titles/schema, and Core Web Vitals.
- **Search phrase examples:** https://colchislab.com/ai-agents-for-small-business/ and https://www.producthunt.com/products/kutrimbots?launch=1303058 surfaced relevant wording in web-search result text. These pages are discovery context, not independent demand metrics or competitor measurements.

## Appendix A — Deterministic diagnosis action plan (verbatim)

The following is the report runner's `action_plan_md` snapshot, retained for auditability. Its inferred keyword rows are low-confidence tool-generated hypotheses, not selected targets in the strategy above.

# SEO/GEO Action Plan

- URL: https://orkas.ai/
- Evidence: live fetch
- Health score: 82/100 (covers assessed checks only)
- Findings: 0 critical · 0 high · 2 medium · 3 low
- Fetched: 2026-11-11T23:00:28Z
- Not assessed: audit_coverage (performance) — no assessment evidence in supplied audit results

## Medium

### 1. Images missing alt text _(media)_

- Evidence: 6 of 8 images lack alt
- Fix: Add descriptive alt text to content images (accessibility + image search).
- Leading indicator: alt coverage reaches 100% on recrawl
- Failure criterion: images still missing alt
- Data tier: Measured

### 2. No direct answer in the opening _(content)_

- Evidence: first paragraph is 44 chars
- Fix: Front-load a 1–2 sentence direct answer in the first 30% of the page (GEO answer-first pattern).
- Leading indicator: first paragraph carries an extractable direct answer; AI-citation eligibility improves
- Failure criterion: recrawl still buries the answer
- Data tier: Estimated

## Low

### 1. Title may truncate in results _(content_meta)_

- Evidence: title length 61 chars
- Fix: Tighten to ~50–60 characters.
- Leading indicator: title ≤60 chars on recrawl
- Failure criterion: title still >60 chars
- Data tier: Measured

### 2. Meta description may truncate _(content_meta)_

- Evidence: description length 171 chars
- Fix: Trim to ~150–160 characters.
- Leading indicator: description ≤160 on recrawl
- Failure criterion: description still >165
- Data tier: Measured

### 3. FAQPage no longer yields rich results for most sites _(schema)_

- Evidence: FAQPage present
- Fix: Keep the markup if the visible content matches, but don't expect a FAQPage rich result (Google restricted it).
- Leading indicator: no reliance on a deprecated rich result
- Failure criterion: n/a
- Data tier: Estimated

## Keyword Opportunities

- Scope: one-run opportunity snapshot; not a historical trend.
- Opportunities: 2 total · 0 measured · 2 estimated

### K1. best orkas direct tools _(content_gap; priority Medium / 54)_

- Target page: https://orkas.ai/
- Evidence: inferred from page title/H1/topic: Orkas — Direct your AI team by chat, and scale your business.
- Fix: Validate demand in Search Console/Bing or SERP research; if relevant, add a dedicated answer-first section or page.
- Leading indicator: The query appears in console data or starts receiving impressions after publication.
- Failure criterion: No measured impressions or citations appear after the observation window.
- Data tier: Estimated

### K2. orkas direct guide _(content_gap; priority Low / 40)_

- Target page: https://orkas.ai/
- Evidence: inferred from page title/H1/topic: Orkas — Direct your AI team by chat, and scale your business.
- Fix: Validate demand in Search Console/Bing or SERP research; if relevant, add a dedicated answer-first section or page.
- Leading indicator: The query appears in console data or starts receiving impressions after publication.
- Failure criterion: No measured impressions or citations appear after the observation window.
- Data tier: Estimated

## GEO (Generative Engine Optimization)

- GEO score: 86/100
- Entity resolution: recognized

### G1. No extractable answer up top

- Evidence: opening paragraph 44 chars
- Fix: Open with a 1–2 sentence direct answer in the first 30% (answer-first).
- Leading indicator: opening carries a quotable direct answer
- Failure criterion: answer still buried
- Data tier: Estimated

### G2. Images missing alt text

- Evidence: 6 images lack alt
- Fix: Add descriptive alt so engines can read the visuals.
- Leading indicator: alt coverage 100%
- Failure criterion: alt still missing
- Data tier: Measured
