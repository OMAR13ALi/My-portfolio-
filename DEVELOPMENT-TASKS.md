# Omar Ali Portfolio — Development Tasks

> Execution ledger derived from [`project-spec.md`](./project-spec.md). The specification remains the source of truth for product behavior and factual content. Complete tasks in order, run the listed checks, and do not start the post-V1 backlog until the V1 release gate passes.

## How to use this file

- Mark a task complete only after its implementation and verification steps pass.
- Keep each task to one focused 30–90 minute change. Split it further if unrelated files or behaviors become involved.
- Before a Next.js-specific change, read the relevant guide in `node_modules/next/dist/docs/` as required by `AGENTS.md`.
- Preserve Server Components by default. Add `"use client"` only to the smallest interactive boundary.
- Never invent public content. Track missing facts in the verification register and omit unsafe values from rendered UI.
- Run the targeted check after every task, the milestone gate after every phase, and the full release gate before deployment.
- If a task exposes a failing prerequisite, fix that prerequisite before moving forward; do not accumulate known failures.

### Task states

- `[ ]` ready or pending
- `[x]` verified complete
- `BLOCKED` requires an external fact, asset, approval, or completion of the V1 release gate

### Standard verification commands

These scripts are created in Phase 1:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test
npm.cmd run test:e2e
npm.cmd run build
npm.cmd run verify
```

`verify` should run lint, type-checking, unit/component tests, and the production build. Run E2E separately against a production server so failures are easy to diagnose.

## Current baseline

- [x] **B-001 — Confirm repository shape.** Next.js 16.3.2, React 19.2.8, Tailwind CSS 4, strict TypeScript, App Router, npm lockfile, and `@/*` alias are present.
- [x] **B-002 — Confirm current implementation.** The homepage, layout, metadata, and global styles are still the default starter; no useful portfolio components need migration.
- [x] **B-003 — Run the initial lint check.** `npm.cmd run lint` passes.
- [x] **B-004 — Record the initial build blocker.** `npm.cmd run build` fails in the offline environment because `next/font/google` cannot download Geist and Geist Mono.
- [x] **B-005 — Confirm missing quality tooling.** There are no direct Vitest, Testing Library, Playwright, Motion, or Lucide dependencies and no type-check, unit-test, or E2E scripts.

## Verification register

These facts must not block local development. Use the listed safe fallback until Omar confirms them.

| Item | Safe V1 fallback | Launch status |
| --- | --- | --- |
| FoodSense repository/live URL | Omit project link | Needs confirmation |
| AD Bot repository/live URL | Omit project link | Needs confirmation |
| CV Analyzer repository/live URL | Omit project link | Needs confirmation |
| Koolny end date | Display `2025`; do not claim `Present` | Needs confirmation |
| French proficiency | Display `French` without a level | Safe fallback approved by spec |
| Work availability | Omit availability status | Needs confirmation |
| Public CV file | Omit CV download action | Needs approved file |
| Production domain | Omit canonical URL, sitemap host, and deployment-specific metadata | Blocks launch metadata/deployment |
| Contact form provider | Do not render a form; use direct contact links | Out of scope for V1 |
| Phone number | Never publish by default | Explicitly excluded |

---

## Phase 0 — Content and repository audit

- [x] **P0-001 — Read the installed Next.js project-structure and Server/Client Component guides.**
  - Depends on: baseline complete.
  - Deliverable: note the selected root-level `components/`, `content/`, `lib/`, `hooks/`, and `types/` convention in the implementation PR/commit.
  - Verify: planned folders do not create routes and `app/page.tsx` remains a Server Component.
  - Implementation note: use root-level `components/`, `content/`, `lib/`, `hooks/`, and `types/` folders beside `app/`. Only App Router special files inside `app/` define routes. Keep `app/page.tsx` and static section components as Server Components; add `"use client"` only to focused interactive leaves that require state, effects, browser APIs, or Motion.

- [x] **P0-002 — Create the shared content type module.**
  - Deliverable: strict types for `Domain`, `Project`, project architecture nodes/edges, external links, experience, education, certification, involvement, language, skill group, terminal command, and graph node/edge records.
  - Verify: no `any`; `npm.cmd run typecheck` passes once the script exists.
  - Verification note: before the Phase 1 script exists, `.\\node_modules\\.bin\\tsc.cmd --noEmit` and `npm.cmd run lint` pass; `types/content.ts` contains no `any`.

- [x] **P0-003 — Create verified profile and contact data.**
  - Deliverable: Omar's name, location, headline, summary, hero copy, email, GitHub, and LinkedIn from specification Section 11.
  - Verify: phone and availability are absent from public data.
  - Verification note: `content/profile.ts` contains only verified public profile and direct-contact data; TypeScript, ESLint, and the phone/availability content check pass.

- [x] **P0-004 — Create the MINSAT project record.**
  - Deliverable: verified context, period, summary, outcome, technologies/domains, highlights, and conceptual topology; no guessed URL or confidential detail.
  - Verify: content matches specification lines 504–521.
  - Verification note: `content/projects.ts` contains the CV-approved MINSAT record and conceptual topology only. Public project links and unnamed implementation details are typed internal TODOs with an `omit` fallback; TypeScript and ESLint pass.

- [x] **P0-005 — Create the FoodSense project record.**
  - Deliverable: verified stack, orchestration behavior, domains, and conceptual topology; keep the URL internal/unverified or absent.
  - Verify: content matches specification lines 523–539.
  - Verification note: `content/projects.ts` contains the verified FoodSense stack, orchestration behavior, and conceptual topology. The repository URL remains an internal typed TODO with an `omit` fallback; TypeScript and ESLint pass.

- [x] **P0-006 — Create the AD Bot project record.**
  - Deliverable: verified stack, capabilities, integration flow, domains, and topology; no guessed URL.
  - Verify: content matches specification lines 541–554.
  - Verification note: `content/projects.ts` contains the verified AD Bot stack, administration capabilities, and conceptual Angular-to-Active Directory flow. The repository URL remains an internal typed TODO with an `omit` fallback; TypeScript and ESLint pass.

- [x] **P0-007 — Create the CV Analyzer project record.**
  - Deliverable: verified stack, capabilities, domains, and topology; no guessed URL.
  - Verify: content matches specification lines 556–568.
  - Verification note: `content/projects.ts` contains the verified CV Analyzer stack, capabilities, and conceptual OCR-to-report flow. The repository URL remains an internal typed TODO with an `omit` fallback; TypeScript and ESLint pass.

- [x] **P0-008 — Create experience and education data.**
  - Deliverable: Orange Tunisia, safe Koolny date fallback, ENIG, and IPEI records.
  - Verify: organizations, locations, roles, and dates contain no invented updates.
  - Verification note: `content/experience.ts` contains the Orange Tunisia, Koolny, ENIG, and IPEI records. Koolny safely displays `2025` only and retains an internal typed TODO for confirmation; TypeScript and ESLint pass.

- [x] **P0-009 — Create skills, certifications, involvement, and languages data.**
  - Deliverable: grouped CV-backed capabilities, exact certification labels, IEEE records, Arabic, English B2, and French without a level.
  - Verify: TypeScript is not added to Omar's personal skills solely because this site uses it; no percentages appear.
  - Verification note: `content/skills.ts` contains four CV-backed skill groups, exact certification labels, IEEE records, and language data. French has no public level and an internal typed TODO; TypeScript and skill percentages are absent; TypeScript and ESLint pass.

- [x] **P0-010 — Create the system-graph data.**
  - Deliverable: Omar root, Software/Networks/AI nodes, four project nodes, and verified edges derived from the project domain mappings.
  - Verify: MINSAT connects to Software, Networks, and AI; FoodSense and CV Analyzer to Software and AI; AD Bot to Software and Networks.
  - Verification note: `content/systemGraph.ts` derives all project nodes and edges from `content/projects.ts`, normalizing infrastructure to the Networks branch and deduplicating domains. The accessible summary states the same verified mapping; TypeScript and ESLint pass.

- [x] **P0-011 — Create terminal command content.**
  - Deliverable: typed registry data for all required commands, sourced from the same content modules.
  - Verify: terminal output does not duplicate or contradict project/profile data.
  - Verification note: `content/terminal.ts` defines the closed command registry and safe terminal summaries derived from the shared profile, project, experience, skill, and certification modules. Internal TODO metadata is excluded; TypeScript and ESLint pass.

- [x] **P0-012 — Add content invariant tests.**
  - Deliverable: tests for unique IDs, valid graph endpoints, exact project order, required project/domain relationships, safe optional URLs, and required terminal commands.
  - Verify: targeted content test suite passes.
  - Verification note: `npm.cmd run test:content` passes using dependency-free Node assertions; it covers record and graph ID uniqueness, architecture/graph endpoints, project order and mappings, URL protocols, terminal commands, and terminal/shared-content consistency.

### Phase 0 gate

- [x] All public facts come from typed content.
- [x] All missing facts use the verification-register fallback.
- [x] No visible `TODO`, guessed URL, phone number, availability claim, or confidential detail can be rendered.

---

## Phase 1 — Deterministic quality baseline

- [x] **P1-001 — Make font loading offline-safe.**
  - Depends on: read the installed Next.js fonts guide.
  - Deliverable: committed, licensed local WOFF2 assets for the selected UI and mono fonts, loaded with `next/font/local`; remove Google-font network dependence.
  - Verify: production build no longer performs a Google Fonts request.
  - Verification note: the installed Next.js 16 font guide was followed; committed Geist Sans and Geist Mono Latin WOFF2 assets are loaded once from `app/fonts` with `next/font/local`, with the upstream SIL OFL 1.1 notice included. No Google font import remains, and lint, TypeScript, and the offline production build pass.

- [x] **P1-002 — Install only the required runtime dependencies.**
  - Deliverable: direct dependencies for `motion` and `lucide-react`.
  - Verify: lockfile is updated and each dependency has an identified V1 use.
  - Verification note: `motion` is reserved for the Phase 4 engineering-system storytelling and `lucide-react` for the Phase 2 interface controls. Both are direct runtime dependencies, the npm lockfile is synchronized, the audit reports zero vulnerabilities, and TypeScript, ESLint, and the production build pass.

- [x] **P1-003 — Install unit/component test dependencies.**
  - Depends on: read the installed Next.js Vitest guide.
  - Deliverable: Vitest, React plugin, jsdom, Testing Library packages, and TypeScript path resolution.
  - Verify: packages are direct dev dependencies with no second unit-test framework.
  - Verification note: the installed Next.js 16 Vitest guide was followed. Vitest, the React plugin, jsdom, and Testing Library packages are direct dev dependencies; Vite's native `resolve.tsconfigPaths` handles `@/*`; no second unit-test framework is installed.

- [x] **P1-004 — Configure Vitest and shared test setup.**
  - Deliverable: jsdom configuration, `@/*` resolution, DOM matchers, and predictable cleanup.
  - Verify: an intentionally minimal test runs once without watch mode.
  - Verification note: `vitest.config.mts` uses jsdom, React, native TypeScript path resolution, and one deterministic forked worker; `tests/setup.ts` installs DOM matchers and cleanup. `vitest run` exits with the page test passing.

- [x] **P1-005 — Install and configure Playwright.**
  - Depends on: read the installed Next.js Playwright guide.
  - Deliverable: Chromium-first configuration with `baseURL`, production `webServer`, trace-on-first-retry, desktop and mobile projects, plus axe integration.
  - Verify: the starter homepage smoke test passes locally; install other browser engines only when they are used by the QA matrix.
  - Verification note: the installed Next.js 16 Playwright guide was followed. Chromium and its matching headless shell are installed; desktop/mobile Chromium projects run against `next start` with `baseURL`, trace-on-first-retry, and axe. Both smoke profiles pass; Firefox and WebKit are not installed.

- [x] **P1-006 — Add quality scripts.**
  - Deliverable: `typecheck` (`next typegen` followed by `tsc --noEmit`), `test`, `test:watch`, `test:e2e`, and aggregate `verify` scripts.
  - Verify: every script exits deterministically and CI-oriented scripts do not enter watch mode.
  - Verification note: all requested scripts are present. `test` composes content invariants with `vitest run`, `test:e2e` builds before Playwright, and `verify` runs lint, type-checking, unit/content tests, and the production build without watch mode.

- [x] **P1-007 — Replace the starter page with a semantic section skeleton.**
  - Deliverable: server-rendered `header`, `main`, named section placeholders in specified anchor order, and `footer`.
  - Verify: one `h1`, logical headings, all nine anchors, and no client directive on the page.
  - Verification note: the starter UI is replaced by a server-rendered Omar Ali skeleton with `header`, `main`, `footer`, one `h1`, eight `h2` headings, and all nine anchors in the required order. `app/page.tsx` has no client directive.

- [x] **P1-008 — Add the first page smoke tests.**
  - Deliverable: unit/component assertion for the synchronous page structure and Playwright assertion for title, `h1`, and main landmark.
  - Verify: targeted Vitest and Playwright tests pass.
  - Verification note: Vitest asserts landmarks, heading hierarchy, and anchor order. Playwright asserts title, `h1`, and the main landmark and runs an axe serious/critical check in desktop and mobile Chromium; all tests pass.

### Phase 1 gate

- [x] `npm.cmd run lint` passes.
- [x] `npm.cmd run typecheck` passes.
- [x] `npm.cmd run test` passes.
- [x] `npm.cmd run build` passes without network-dependent font fetching.
- [x] The production homepage passes the initial Playwright smoke path.

---

## Phase 2 — Design system and page shell

- [x] **P2-001 — Implement semantic design tokens.**
  - Deliverable: specification colors plus spacing, typography, border, radius, shadow, focus, and motion custom properties in `app/globals.css`.
  - Verify: domain colors and text/background combinations meet WCAG AA; components do not need raw repeated hex values.
  - Verification note: `app/globals.css` now centralizes the dark surfaces, domain and focus colors, fluid type, layout spacing, borders, radii, shadows, and motion timings. Measured foreground ratios across the background and raised surface range from 6.95:1 to 18.45:1; components consume semantic variables rather than repeating hex values.

- [x] **P2-002 — Implement the global CSS foundation.**
  - Deliverable: dark color scheme, box sizing, body defaults, selection, anchor offset, visible focus, reduced-motion rules, and overflow safeguards.
  - Verify: 320px viewport and 200% zoom have no page-level horizontal scrolling.
  - Verification note: the global foundation includes dark color-scheme, border-box sizing, selection and focus treatments, sticky-header anchor offsets, media safeguards, reduced-motion overrides, and clipped page-level overflow. The 320×568 Playwright flow reports at most one CSS pixel of rounding overflow; the responsive breakpoint also covers the equivalent 320px CSS viewport at 200% zoom.

- [x] **P2-003 — Build `SectionShell` and `SectionHeading`.**
  - Deliverable: consistent width, gutters, spacing, accessible section labels, and numeric markers.
  - Verify: valid heading hierarchy and anchor offsets beneath sticky navigation.
  - Verification note: `SectionShell` owns semantic section naming, the 78rem content frame, fluid gutters, and optional topology treatment; `SectionHeading` provides decorative numeric markers and one consistent `h2` pattern. Unit and browser tests preserve the single `h1`, eight `h2` headings, stable anchor order, and offset targets.

- [x] **P2-004 — Build `Button`, `Badge`, and `ExternalLink`.**
  - Deliverable: typed variants, domain labels that do not rely on color alone, and safe external-link behavior.
  - Verify: keyboard focus, accessible names, and touch-target sizing.
  - Verification note: the primitives expose closed typed variants, keep domain names visible beside their color markers, render buttons as native buttons or links, and apply `target="_blank"` with `noopener noreferrer` plus an accessible new-tab notice. Unit tests cover semantics and all interactive styles use visible focus with 44px minimum targets.

- [x] **P2-005 — Build and test `SkipLink`.**
  - Deliverable: first-focusable skip control targeting `main`.
  - Verify: keyboard activation moves focus to the main content.
  - Verification note: `SkipLink` is the first interactive element, becomes visible on focus, targets the focusable `#main-content` landmark, and the desktop/mobile Chromium E2E path verifies Enter moves focus to `main`.

- [x] **P2-006 — Build the desktop navbar.**
  - Deliverable: OA monogram, specified anchor links, terminal action, contact CTA, sticky behavior, and non-color active indication.
  - Verify: all links reach existing anchors and focus remains visible.
  - Verification note: the sticky server-rendered navbar includes every specified action; a focused client navigation leaf observes only the relevant sections and exposes the current location with `aria-current` plus a persistent underline. E2E assertions verify every stable anchor exists and the shared focus treatment remains visible.

- [x] **P2-007 — Build the accessible mobile menu.**
  - Deliverable: focused Client Component for open/close state, explicit close button, Escape handling, and focus restoration.
  - Verify: Testing Library keyboard tests and 320px Playwright flow pass.
  - Verification note: `MobileNav` contains the only menu state, reports expanded state, opens an accessible modal navigation panel, focuses its explicit close control, traps Tab/Shift+Tab, closes on Escape or navigation, restores trigger focus on dismissal, and prevents background scrolling. Three focused component tests and the 320×568 browser flow pass.

- [x] **P2-008 — Build the footer.**
  - Deliverable: essential links, Tunis location, and restrained terminal sign-off without an availability claim.
  - Verify: repeated links are valid and keyboard reachable.
  - Verification note: the footer renders verified Tunis location, email, GitHub, LinkedIn, home/work anchors, and a neutral system-ready sign-off. It contains no phone or availability claim; semantic link assertions and the axe browser scan pass.

- [x] **P2-009 — Add the restrained grid/topology background.**
  - Deliverable: CSS-only treatment contained behind selected sections.
  - Verify: it creates no extra asset request, contrast loss, or motion.
  - Verification note: selected shells use layered CSS gradients and static topology nodes behind an isolated content layer. The treatment has no image request or animation, ignores pointer input, and the serious/critical axe scan remains clean.

### Phase 2 gate

- [x] Shared tokens and primitives are used consistently.
- [x] Skip navigation, desktop navigation, and mobile menu pass keyboard tests.
- [x] The shell works at 320px, tablet width, desktop width, and 200% zoom without overflow.
- [x] Milestone lint, type-check, unit tests, and production build pass.

---

## Phase 3 — Static content-complete V1

- [x] **P3-001 — Build the static Hero.**
  - Deliverable: Omar's name, `Software x Networks x AI`, verified value statement, work CTA, and terminal CTA present in initial HTML.
  - Verify: first screen communicates the positioning at 320px and 1366px without animation.
  - Verification note: the server-rendered Hero presents the verified name, positioning, value statement, domain labels, work CTA, and terminal CTA in a restrained engineering-system layout. Production Playwright checks at 320×568 and 1366×768 confirm the complete first screen remains visible without horizontal overflow or animation.

- [x] **P3-002 — Build the static Identity section.**
  - Deliverable: three labeled disciplines with plain-language descriptions and CV-backed capabilities.
  - Verify: all information is available without hover or JavaScript.
  - Verification note: the Identity section renders Software, Networks, and AI as static semantic articles with plain-language descriptions and only CV/project-backed capabilities. Every label, description, and capability is present in the initial server-rendered HTML with no hover or client-state dependency.

- [x] **P3-003 — Build shared project-domain and architecture primitives.**
  - Deliverable: `DomainTag`, accessible `SystemNode`, deterministic `Connector`, and static project architecture renderer.
  - Verify: diagrams have adjacent text summaries and decorative paths are hidden from assistive technology.
  - Verification note: shared typed `DomainTag`, `SystemNode`, `Connector`, and `ProjectArchitecture` components render deterministic edge lanes from the project topology records. Visible nodes retain their labels and domains, connector SVGs are `aria-hidden`, and every conceptual figure includes its typed adjacent text summary; focused component tests pass for both implemented projects.

- [x] **P3-004 — Build the MINSAT case study.**
  - Deliverable: context, contribution, outcome, domains, technologies, confidentiality-safe conceptual diagram, and no project link.
  - Verify: displayed claims exactly match typed data.
  - Verification note: MINSAT renders its approved context, period, summary, contributions, verified outcome, three domains, technology labels, and conceptual workflow directly from `content/projects.ts`. Unit/browser assertions cover the claims and architecture, and no repository/live link or confidential implementation detail is exposed.

- [x] **P3-005 — Build the FoodSense case study.**
  - Deliverable: orchestration and optimization evidence plus conceptual diagram; omit unverified URL.
  - Verify: displayed claims exactly match typed data.
  - Verification note: FoodSense renders the verified four-layer orchestration and optimization evidence, Software/AI domains, technology list, and conceptual decision/fallback/cache flow directly from typed project data. Unit/browser assertions confirm the content and topology, and the unverified repository URL remains omitted.

- [x] **P3-006 — Build the AD Bot case study.**
  - Deliverable: administration capabilities, Angular-to-AD flow, domain labels, and no unverified URL.
  - Verify: displayed claims exactly match typed data.
  - Verification note: AD Bot now renders its verified administration capabilities, Software/Networks/Infrastructure labels, technology list, and conceptual Angular → HTTP → FastAPI → WinRM/PowerShell → Active Directory flow from `content/projects.ts`. Unit and browser coverage confirm the record and diagram, and no repository/live URL is rendered.

- [x] **P3-007 — Build the CV Analyzer case study.**
  - Deliverable: OCR-to-report flow, verified capabilities, domain labels, and no unverified URL.
  - Verify: displayed claims exactly match typed data.
  - Verification note: CV Analyzer now renders its verified OCR, ATS analysis, recommendation, PDF-report, and LLM capabilities with Software/AI labels and the complete conceptual OCR-to-report flow. Unit and browser coverage confirm the typed claims and architecture, and the unverified repository URL remains omitted.

- [x] **P3-008 — Compose and alternate the project case-study layouts.**
  - Deliverable: ordered, generous stacked rows rather than four generic equal cards; responsive text/diagram alternation.
  - Verify: no clipped diagram labels or invented media at required viewport sizes.
  - Verification note: all four records render in the specified order as generous stacked case studies; desktop rows alternate copy and architecture while mobile preserves a logical copy-first source order. Production Playwright and screenshot review at 320×568 and 1366×768 confirm figures remain inside the viewport with wrapped labels and no invented media.

- [x] **P3-009 — Build the static desktop engineering graph.**
  - Deliverable: deterministic Omar → domains → projects topology derived from graph data, using coordinated section segments if a page-level SVG is fragile.
  - Verify: no path crosses body text or controls; all verified relationships are visible.
  - Verification note: `EngineeringSystemGraph` derives its root, domains, project nodes, and every SVG path from `content/systemGraph.ts`. The dedicated desktop topology frame keeps paths away from copy and controls, displays all twelve verified edges, and remains fully visible before any Phase 4 enhancement.

- [x] **P3-010 — Build the mobile graph rail and accessible summary.**
  - Deliverable: compact vertical/per-project connectors and a concise text description of every relationship.
  - Verify: mappings remain understandable without hover, color, SVG traversal, or JavaScript.
  - Verification note: below 768px the graph becomes a compact labeled Omar/domain/project rail. A server-rendered figcaption and explicit domain-to-project list repeat every mapping in text, while the decorative SVG/rail stay out of the accessibility tree; tests confirm the correct desktop/mobile presentation and shared summary.

- [x] **P3-011 — Build the static Stack map.**
  - Deliverable: Software, Networking/Infrastructure, AI Systems, and Data/Tools groups with project relationships and readable list fallback.
  - Verify: every item is CV-supported and no percentages appear.
  - Verification note: the Stack section renders all four typed skill groups as semantic capability lists with verified in-page project relationships. Content invariants validate every relationship target, component coverage checks every skill and link, and the presentation contains no percentages or unsupported proficiency claims.

- [x] **P3-012 — Build the static Network Lab section.**
  - Deliverable: labeled terminal presentation, explanatory copy, initial prompt, and visible command suggestions without parser behavior yet.
  - Verify: terminal shell fits 320px and handles horizontal command output internally.
  - Verification note: `NetworkLab` now renders a server-side, read-only terminal presentation with a visible `whoami` prompt, shared command-registry suggestions, and an explicit safety explanation. Browser coverage at 320px confirms its nowrap output scrolls inside the terminal while the page remains free of horizontal overflow.

- [x] **P3-013 — Build the static AI Systems section.**
  - Deliverable: Documents → Chunks → Embeddings → Vector Store → Retrieval → Local LLM → Response diagram plus plain-language MINSAT context.
  - Verify: the diagram is explicitly labeled conceptual and readable without animation.
  - Verification note: the server-rendered MINSAT RAG story uses a typed seven-stage ordered pipeline, an adjacent plain-language explanation, and an explicit conceptual/confidentiality-safe label. Content invariants lock the required sequence, and the layout remains a readable vertical flow on narrow screens without animation.

- [x] **P3-014 — Build the Experience log.**
  - Deliverable: Orange Tunisia and Koolny records with safe dates and verified highlights.
  - Verify: timeline semantics and chronological order are accessible.
  - Verification note: the engineering log renders Orange Tunisia and Koolny from `content/experience.ts` in an ordered semantic list, with role headings, `<time>` values, locations, and every verified highlight. The safe public period strings remain unchanged and the related MINSAT case study is linked by a stable in-page anchor.

- [x] **P3-015 — Build About content.**
  - Deliverable: education, certifications, IEEE involvement, and languages in concise evidence-led blocks.
  - Verify: certification wording contains no unsupported credential badge or URL.
  - Verification note: About now renders every typed education, certification, involvement, and language record in concise semantic evidence blocks. French is shown without a guessed level, and certification labels carry neither external credential URLs nor verification-badge claims.

- [x] **P3-016 — Build Contact content.**
  - Deliverable: direct email, GitHub, LinkedIn, location, and neutral contact copy; no form, phone, CV button, or availability badge.
  - Verify: all visible contact links are real and keyboard reachable.
  - Verification note: Contact renders the verified email, GitHub, LinkedIn, and Tunis location as direct keyboard-reachable links with neutral copy. Unit and browser assertions confirm the exact destinations, safe external-link attributes, and the absence of forms, telephone links, CV actions, and availability claims.

- [x] **P3-017 — Add static-content E2E coverage.**
  - Deliverable: anchor navigation, project order, core content, link safety, and mobile menu smoke paths.
  - Verify: suite passes against the production build.
  - Verification note: production Playwright coverage now exercises anchor navigation on desktop and mobile, the fixed project order, graph/stack presentation, every new static section, exact contact destinations, external-link safety, mobile-menu keyboard behavior, accessibility, and 320px terminal/page containment. All browser checks pass against the optimized production build.

- [x] **P3-018 — Add a no-JavaScript browser project.**
  - Deliverable: Playwright context with JavaScript disabled asserting identity, projects, experience, graph summary, and contact remain readable.
  - Verify: no-JavaScript smoke path passes.
  - Verification note: Playwright now includes a dedicated `no-javascript-chromium` project. Its production smoke path verifies the hero, identity, ordered projects, graph summary, Orange Tunisia/Koolny experience, education, contact email, stable anchors, and horizontal containment with JavaScript disabled.

### Phase 3 gate

- [x] A recruiter can understand the entire portfolio without animation.
- [x] All required content is server-rendered and accurate.
- [x] Static desktop/mobile graph presentations match the content data.
- [x] No guessed URL, visible placeholder, fake screenshot, or optional launch claim appears.
- [x] Milestone verification and static/no-JavaScript E2E suites pass.

---

## Phase 4 — Motion and engineering-system storytelling

- [x] **P4-001 — Add focused motion utilities.**
  - Deliverable: centralized timing/easing tokens, reduced-motion detection, visibility helpers, and reusable path/reveal primitives.
  - Verify: importing motion does not make `app/page.tsx` or static sections Client Components.
  - Verification note: centralized timing, boot, reveal, path, visibility, and reduced-motion utilities keep `app/page.tsx` and the section shells server-rendered; lint, TypeScript, unit tests, and the production build pass.

- [x] **P4-002 — Implement the boot-sequence state model.**
  - Deliverable: immediate-content DOM, once-per-session behavior, storage-failure fallback, visible skip, and maximum three-second timing.
  - Verify: unit tests cover first visit, replay suppression, skip, reduced motion, and unavailable session storage.
  - Verification note: the 2.3-second state model claims the session safely, fails directly to ready when storage is unavailable, and has passing first-visit, replay, skip, reduced-motion, and storage-failure tests.

- [x] **P4-003 — Add Hero boot presentation.**
  - Deliverable: specified initialization lines and final hero transition without blocking navigation or moving focus.
  - Verify: pointer and keyboard skip work; final content is immediate under reduced motion.
  - Verification note: the specified five-line boot console overlays but never removes or blocks the real Hero, supports pointer and Escape/Enter skip without focus movement, and is absent on replay and under reduced motion.

- [x] **P4-004 — Add Identity emphasis.**
  - Deliverable: selected-domain visual emphasis with all copy permanently available.
  - Verify: keyboard/touch behavior works and color is not the sole state indicator.
  - Verification note: explicit 44px selection controls expose `aria-pressed` and visible Select/Selected labels while every domain description and capability stays readable; component and desktop/mobile browser tests pass.

- [x] **P4-005 — Implement graph activation state.**
  - Deliverable: `IntersectionObserver`-based active section/project state; only verified project edges activate.
  - Verify: unit tests cover all four project-to-domain active states.
  - Verification note: one IntersectionObserver selects discrete Hero, Identity, and project targets; pure state tests prove all four projects activate only edges derived from the verified system graph.

- [x] **P4-006 — Animate Hero and Identity graph segments.**
  - Deliverable: restrained forward path drawing/emphasis from Omar to the three domains.
  - Verify: static graph remains visible before enhancement and reduced motion shows the final state immediately.
  - Verification note: coordinated Hero origin and Identity branch segments carry the Omar-to-domains signal forward; base paths remain static in server HTML and selected overlays draw only when motion is allowed.

- [x] **P4-007 — Animate project graph segments.**
  - Deliverable: active project path emphasis, lower-intensity visited state, and correct backward-scroll restoration.
  - Verify: Playwright scrolls forward and backward without trapping, layout jumps, or incorrect edges.
  - Verification note: active project paths draw at full intensity, earlier paths retain lower-intensity orientation, and the desktop/mobile Playwright path verifies forward traversal plus backward restoration to Identity.

- [x] **P4-008 — Make graph geometry resilient.**
  - Deliverable: cached geometry updates on relevant resize/font events rather than every scroll frame.
  - Verify: resize desktop ↔ tablet and zoom tests show aligned endpoints without console errors.
  - Verification note: deterministic viewBox geometry is cached and refreshed through ResizeObserver plus the font-ready event, never on scroll; browser resize and 200% zoom checks preserve aligned endpoints across all 12 paths without console errors.

- [x] **P4-009 — Add project architecture motion one project at a time.**
  - Deliverable: request/packet/path motion that explains each displayed architecture and runs only when appropriate.
  - Verify: every diagram retains a complete static and reduced-motion state.
  - Verification note: each project diagram runs a bounded request or packet sequence on entry, pauses offscreen/document-hidden, and retains its complete labelled topology in static, reduced-motion, and no-JavaScript modes.

- [x] **P4-010 — Add restrained Stack reveals.**
  - Deliverable: node/connector reveal with readable list unchanged.
  - Verify: no continuous animation and no information hidden until motion completes.
  - Verification note: once-only Motion reveals use the shared section timing while stack text and links render at full visibility before enhancement; there is no loop or motion-dependent content.

- [x] **P4-011 — Add the RAG sequence.**
  - Deliverable: ordered, once-on-entry pipeline animation that pauses when offscreen.
  - Verify: reduced motion and no-JavaScript render the complete pipeline immediately.
  - Verification note: the seven verified conceptual stages emphasize in order once on entry, pause offscreen or when the document is hidden, and render complete immediately for reduced motion and no JavaScript.

### Phase 4 gate

- [x] Motion explains relationships rather than decorating all content.
- [x] Reduced-motion mode has no path travel, parallax, scaling, typewriter delay, or forced wait.
- [x] Scrolling in both directions restores correct graph state.
- [x] No high-frequency scroll state causes React rerenders on every frame.
- [x] Milestone verification and motion E2E tests pass.

---

## Phase 5 — Terminal, test-first

- [x] **P5-001 — Write terminal parser tests before implementation.**
  - Deliverable: failing tests for whitespace, case-insensitivity, every required command, optional accepted aliases, unknown commands, blank input, and `clear`.
  - Verify: failures demonstrate the missing behavior rather than configuration errors.
  - Verification note: parser and history tests were added first and failed only on the intentionally absent `lib/terminal` modules. The completed parser suite covers trimming, case-insensitivity, all ten commands, the documented `show projects`/`show skills` aliases, unknown and blank input, and `clear`.

- [x] **P5-002 — Implement the closed parser and command registry.**
  - Deliverable: pure parser returning typed render data or status actions from a fixed command map.
  - Verify: parser suite passes and source contains no shell, `eval`, `Function`, dynamic import, or network execution path.
  - Verification note: the pure parser resolves only the fixed typed registry and returns discriminated local render, blank, unknown, or clear results. The focused security scan finds no shell/process, `eval`, `Function`, dynamic import, fetch, XHR, WebSocket, or client library execution path.

- [x] **P5-003 — Implement bounded terminal history.**
  - Deliverable: focused hook/reducer for entries, sensible maximum length, Up/Down traversal, and `clear` status retention.
  - Verify: unit tests cover boundaries, draft restoration, clear, and maximum history.
  - Verification note: a pure reducer and focused client hook cap both output and command history at 20 entries, restore drafts after Up/Down traversal, hold at both boundaries, ignore blank submissions, and preserve the concise clear announcement.

- [x] **P5-004 — Build terminal history and prompt UI.**
  - Deliverable: real input label, typed output rendering, internal overflow, clickable suggestions, and reachable output links.
  - Verify: Testing Library tests cover submit, blank command, suggestion click, and keyboard history.
  - Verification note: the embedded Network Lab now has a labelled input, typed command-specific output, internally bounded scrolling, 44px command chips, and real email/GitHub/LinkedIn anchors. Component tests cover submission, blank input, touch suggestions, links, and keyboard history.

- [x] **P5-005 — Add accessible terminal announcements.**
  - Deliverable: polite live region announcing only new output/status rather than rereading history.
  - Verify: DOM assertions confirm concise announcements after command and clear actions.
  - Verification note: visual history is a non-live labelled region while a separate atomic polite status reports only the newest output or action. DOM tests verify command, blank, unknown, and clear announcements without making the accumulated history live.

- [x] **P5-006 — Add the optional terminal dialog presentation.**
  - Deliverable: Hero/navbar triggers, focus trap, Escape close, explicit close control, and focus restoration; the in-page Network Lab remains available.
  - Verify: keyboard E2E path opens, executes a command, closes, and restores focus.
  - Verification note: one deep client provider presents the same terminal in a modal from Hero, desktop navigation, and mobile navigation while the embedded Network Lab remains in the document. Unit and desktop/mobile browser tests verify initial focus, trapping, explicit and Escape close, execution, and restoration to the correct launcher.

- [x] **P5-007 — Add complete terminal E2E coverage.**
  - Deliverable: required commands, unknown command suggestion, touch chip, history keys, clear, long output, output link, and dialog behavior.
  - Verify: suite passes on desktop and mobile projects.
  - Verification note: production Playwright coverage exercises every command, unknown help guidance, touch chips, Up/Down draft restoration, clear, bounded long output, external link semantics, both dialog launch paths, focus behavior, mobile containment, axe, reduced motion, and the no-JavaScript recruiter path; all 29 configured browser tests pass.

### Phase 5 gate

- [x] Every required command returns accurate shared content.
- [x] Terminal input cannot execute code or send a request.
- [x] Keyboard, touch, reduced-motion, and screen-reader-oriented behavior pass tests.
- [x] Parser unit tests and terminal E2E tests pass with the milestone gate.

---

## Phase 6 — Content polish and direct interactions

- [ ] **P6-001 — Refine the Experience log presentation.**
  - Deliverable: restrained chronological styling and optional once-only reveal.
  - Verify: source order stays logical and reduced motion is immediate.

- [ ] **P6-002 — Refine About evidence blocks.**
  - Deliverable: balanced education, certification, involvement, and language layout without a generic biography wall.
  - Verify: 320px and tablet layouts have no collisions.

- [ ] **P6-003 — Implement copy-email interaction.**
  - Deliverable: focused Client Component with clipboard success/failure feedback and polite announcement.
  - Verify: component tests mock success and failure; email link remains a functional fallback.

- [ ] **P6-004 — Complete contact/footer polish.**
  - Deliverable: consistent direct actions, location, and sign-off.
  - Verify: no phone, availability, contact form, or absent CV action appears.

- [ ] **P6-005 — Run a factual-content diff against the specification.**
  - Deliverable: review every rendered claim against typed data and specification Section 11.
  - Verify: no contradiction, changed date, invented metric, or unsupported technology remains.

### Phase 6 gate

- [ ] Experience, education, certifications, involvement, skills, and languages match verified content.
- [ ] Copy-email and all direct links work with keyboard and touch.
- [ ] Milestone verification passes.

---

## Phase 7 — SEO and social presentation

- [ ] **P7-001 — Read the installed Next.js metadata and Open Graph guide.**
  - Deliverable: implementation notes use current Next.js 16 file conventions and metadata APIs.
  - Verify: no deprecated convention is planned or introduced.

- [ ] **P7-002 — Add base metadata.**
  - Deliverable: verified title, description, authorship, social title/description, and safe metadata base behavior without a guessed production domain.
  - Verify: production HTML contains the intended title and description.

- [ ] **P7-003 — Create and test the social image.**
  - Deliverable: deterministic local or generated Open Graph image using Omar's name and three-domain positioning.
  - Verify: correct dimensions, readable text, no external asset dependency, and successful production render.

- [ ] **P7-004 — Add safe `Person` JSON-LD.**
  - Deliverable: only verified name, location, role/description, GitHub, LinkedIn, and public site URL once known; omit phone and availability.
  - Verify: structured data parses and contains no unverified field.

- [ ] **P7-005 — Add robots and sitemap files. — BLOCKED by production domain.**
  - Deliverable: current Next.js metadata file conventions using the final origin.
  - Verify: generated URLs use the production HTTPS domain and no placeholder.

- [ ] **P7-006 — Add canonical metadata. — BLOCKED by production domain.**
  - Deliverable: canonical homepage URL and consistent social URLs.
  - Verify: page source contains the production URL exactly once in the correct metadata locations.

### Phase 7 gate

- [ ] Title, description, social image, and verified structured data work in a production build.
- [ ] Domain-dependent tasks remain blocked rather than using localhost or a guessed URL.
- [ ] Milestone verification passes.

---

## Phase 8 — Responsive and accessibility QA

- [ ] **P8-001 — Test and fix 320×568.**
  - Verify: name, navigation, terminal, graph rail, diagrams, and contact fit without page-level horizontal scrolling.

- [ ] **P8-002 — Test and fix 390×844.**
  - Verify: touch targets, project layouts, terminal chips, and section spacing remain usable.

- [ ] **P8-003 — Test and fix 768×1024 in portrait and landscape.**
  - Verify: one/two-column transitions and graph/diagram labels do not collide.

- [ ] **P8-004 — Test and fix 1366×768 and 1440×900.**
  - Verify: sticky navigation, graph alignment, split project layouts, and above-the-fold positioning work at common laptop sizes.

- [ ] **P8-005 — Test and fix 1920×1080.**
  - Verify: content remains within the intended maximum width and background effects stay subordinate.

- [ ] **P8-006 — Complete the keyboard-only pass.**
  - Verify: skip link, navbar, mobile menu, all CTAs, copy email, terminal, dialog, links, and Escape behavior work in logical order.

- [ ] **P8-007 — Complete automated accessibility checks.**
  - Deliverable: axe checks for the homepage and opened interactive states.
  - Verify: no critical or serious violations; document any false positive with evidence rather than suppressing broadly.

- [ ] **P8-008 — Complete the landmark/name manual audit.**
  - Verify: landmarks, heading hierarchy, control names, live regions, diagram summaries, and external-link meaning are understandable with accessibility inspection.

- [ ] **P8-009 — Test 200% zoom and text reflow.**
  - Verify: no content loss, clipped controls, overlapping graph, or two-dimensional page scrolling.

- [ ] **P8-010 — Test reduced motion.**
  - Verify: immediate Hero, complete static graph/diagrams, no scroll-linked travel, and no forced waiting.

- [ ] **P8-011 — Test no JavaScript.**
  - Verify: identity, projects, experience, contact, and relationship summary remain complete and readable.

- [ ] **P8-012 — Test high contrast and focus visibility.**
  - Verify: controls, active navigation, domain labels, and diagram meaning do not disappear or depend only on color.

- [ ] **P8-013 — Test refresh at every stable anchor.**
  - Verify: each section heading remains visible below sticky navigation and the page does not jump after font loading.

### Phase 8 gate

- [ ] Required viewport matrix, portrait/landscape, touch, keyboard, reduced-motion, no-JavaScript, high-contrast, and 200% zoom checks pass.
- [ ] No known critical accessibility issue remains.
- [ ] Automated E2E/accessibility suites and milestone verification pass.

---

## Phase 9 — Performance and release readiness

- [ ] **P9-001 — Audit Server/Client boundaries.**
  - Deliverable: move client directives down to interactive leaves and avoid shipping static content through client bundles.
  - Verify: project text remains in initial HTML and client bundle ownership is explainable.

- [ ] **P9-002 — Audit assets, fonts, and dependency weight.**
  - Deliverable: only required font weights/assets, explicit image dimensions, lazy below-fold media, and no unused dependency.
  - Verify: production build output and network waterfall contain no avoidable large request.

- [ ] **P9-003 — Audit animation runtime cost.**
  - Deliverable: transform/opacity/SVG stroke animation, cached graph geometry, offscreen pause, and no continuous large blur/layout animation.
  - Verify: representative scroll produces no repeated layout-thrashing warning or console error.

- [ ] **P9-004 — Run Lighthouse on representative mobile throttling.**
  - Target: Performance ≥90, Accessibility ≥95, Best Practices ≥95, SEO ≥95, LCP ≤2.5s, CLS ≤0.1, INP ≤200ms when measurable.
  - Verify: save measured results; fix regressions or document concrete evidence for any remaining exception.

- [ ] **P9-005 — Validate all visible links and actions.**
  - Verify: every anchor, email link, GitHub/LinkedIn link, terminal link, CTA, skip link, menu action, and dialog action works; absent project/CV links are not rendered.

- [ ] **P9-006 — Search for unsafe release content.**
  - Verify: no visible TODO, placeholder, localhost URL, guessed domain, phone, availability claim, fake screenshot, broken asset, or console error remains.

- [ ] **P9-007 — Run the complete automated release gate.**
  - Verify: lint, type-check, unit/component tests, production build, and Playwright suites all pass from a clean install-compatible state.

### Phase 9 gate

- [ ] All automated checks pass.
- [ ] Performance targets pass or any exception has measured evidence and a concrete reason.
- [ ] The verification register contains no unsafe visible fallback.
- [ ] The site is technically release-ready pending external content/domain approval.

---

## Phase 10 — Content approval and deployment

- [ ] **P10-001 — Request final content confirmations. — BLOCKED by Omar.**
  - Confirm: three project URLs, Koolny status, optional French level, availability wording, approved CV, final domain, contact-form preference/provider, and safe screenshots.
  - Apply only supplied facts; the site must remain complete if optional items stay absent.

- [ ] **P10-002 — Apply approved optional content one item at a time.**
  - Deliverable: separate, testable updates for each confirmed URL/status/asset.
  - Verify: link, copy, asset optimization, content tests, and full build after each update.

- [ ] **P10-003 — Finish domain-dependent SEO. — BLOCKED by final domain.**
  - Deliverable: canonical URL, metadata base, sitemap, robots, JSON-LD site URL, and social URLs.
  - Verify: no localhost or stale preview domain appears in production output.

- [ ] **P10-004 — Obtain explicit launch approval. — BLOCKED by Omar.**
  - Verify: Omar approves public facts, omissions, visual result, and deployment target.

- [ ] **P10-005 — Deploy to the approved Next.js-compatible host. — BLOCKED by launch approval.**
  - Deliverable: production deployment using the committed lockfile and release configuration.
  - Verify: deployment build uses the same passing commands as local release verification.

- [ ] **P10-006 — Run post-deployment smoke tests.**
  - Verify: homepage, every anchor, metadata, social image, contact links, terminal, reduced motion, mobile navigation, robots, sitemap, and canonical URL work on the production origin.

- [ ] **P10-007 — Run post-deployment Lighthouse and record handoff.**
  - Deliverable: production metrics, known exceptions if any, production URL, intentionally omitted fields, and the short list of content files Omar can edit later.
  - Verify: final report follows specification Section 22 and makes no unsupported completion claim.

### V1 release gate

- [ ] The first screen clearly communicates Omar Ali and `Software x Networks x AI`.
- [ ] Projects are the strongest evidence on the page.
- [ ] The complete Omar → domains → projects graph is accurate, responsive, accessible, and static under reduced motion/no JavaScript.
- [ ] All CV-derived content is accurate and all unverified values are omitted or explicitly approved.
- [ ] Terminal behavior is safe, optional, keyboard accessible, and touch friendly.
- [ ] Required viewport, zoom, keyboard, accessibility, reduced-motion, no-JavaScript, link, and performance checks pass.
- [ ] Lint, type-check, tests, production build, and production smoke checks pass.
- [ ] Metadata and domain-dependent files use the final production origin.
- [ ] Omar has approved launch content and no required acceptance criterion is knowingly failing.

---

## Post-V1 backlog — do not start before the V1 release gate

- [ ] **O-001 — Floating terminal launcher. — BLOCKED by V1 gate.**
  - Preserve the in-page Network Lab, keyboard access, reduced motion, and mobile screen space.

- [ ] **O-002 — Scroll progress indicator. — BLOCKED by V1 gate.**
  - Keep it nonessential, accessible, inexpensive to update, and hidden when it adds no value.

- [ ] **O-003 — Fine-pointer reactive background grid. — BLOCKED by V1 gate.**
  - Enable only for fine pointers, respect reduced motion, and prove no measurable performance regression.

- [ ] **O-004 — Subtle packet animation variants. — BLOCKED by V1 gate.**
  - Add only where packet travel explains a real displayed network path; pause offscreen.

- [ ] **O-005 — Project detail routes. — BLOCKED by V1 gate and verified material.**
  - Create a route only when enough approved copy, architecture detail, links, and/or media exist for that project.

- [ ] **O-006 — Navigation command palette. — BLOCKED by V1 gate.**
  - Keep normal navigation primary; test focus management, keyboard shortcuts, touch fallback, and command discoverability.

Each optional item requires its own acceptance criteria, targeted tests, performance comparison, and explicit decision to enter V2 scope.
