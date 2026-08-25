# Omar Ali Portfolio Website - Build Specification

> Master implementation brief for a coding agent. Build the portfolio in the order defined here. Treat factual content as source-controlled data, keep the core site usable without animation, and do not invent metrics, links, job details, or technologies.

## 1. Project Summary

Build a polished, responsive portfolio for **Omar Ali**, a software and communication networks engineer whose work combines:

- Software engineering
- Networking and infrastructure
- AI-assisted systems

The central concept is **The Engineer's System**: the visitor enters a cohesive engineering interface in which software, networks, and AI are three connected domains. The main site should remain clear and recruiter-friendly. A terminal is used as a focused networking feature, not as the visual language for every section.

Primary positioning:

> Software x Networks x AI

Primary value statement:

> I build software systems where applications, infrastructure, and intelligence come together.

The experience should feel distinctive because its animation explains systems: requests move through services, packets move between nodes, and documents pass through a retrieval pipeline. Motion must clarify Omar's engineering work rather than decorate every element.

## 2. Agent Operating Rules

1. Read this entire specification before editing code.
2. Inspect the existing repository before scaffolding. Preserve useful existing work and follow the repository's package manager and conventions.
3. If the repository is empty, initialize the application described in Section 5.
4. Build in the phase order in Section 18. Do not start optional effects before the static V1 is complete.
5. Use the content in Section 11 as the factual source of truth.
6. Do not fabricate project metrics, employment details, testimonials, client logos, project screenshots, source links, or proficiency percentages.
7. Mark unverified or missing content as a typed `TODO` in the content data. Do not expose `TODO` text in production UI.
8. Keep content separate from presentation. Repeated content must come from typed data files.
9. Default to React Server Components. Add `"use client"` only at the smallest boundary that requires state, browser APIs, or Motion.
10. Every phase ends with its acceptance checks. Fix failures before continuing.
11. Do not add a CMS, database, authentication, WebGL, Three.js, analytics, or a custom backend unless requested later.
12. Do not publish Omar's phone number by default. Email, LinkedIn, and GitHub are sufficient for the contact section.

## 3. Product Goals

The website must communicate within the first screen that Omar is not limited to one discipline. It should:

- Present Omar as a software engineer with real networking/infrastructure depth and applied AI experience.
- Make selected projects the main evidence, not a wall of skill badges.
- Show how each project combines two or more domains.
- Offer a conventional navigation path for all visitors.
- Offer an optional terminal interaction for technical visitors.
- Remain fast, accessible, and understandable with JavaScript animations disabled or reduced.
- Work well on mobile, tablet, laptop, and wide desktop screens.
- Be easy to update by changing content data rather than component markup.

## 4. Scope

### Required V1

- Sticky navigation
- Hero and brief boot sequence
- Three-domain identity section
- Selected work with four case studies
- Persistent scroll-linked engineering graph connecting Omar, his three disciplines, and the selected projects
- Engineering stack map
- Network terminal or terminal panel
- AI systems/RAG visualization
- Experience log
- About, education, certifications, involvement, and languages
- Contact section and footer
- Responsive layouts
- Reduced-motion behavior
- SEO metadata and social sharing image
- Accessibility, performance, and deployment checks

### Optional after V1 passes all checks

- Floating terminal launcher
- Scroll progress indicator
- Pointer-reactive background grid on devices with a fine pointer
- Subtle packet animations in architecture diagrams
- Project detail routes if enough verified material exists
- Small command palette for navigation

### Explicitly out of scope for V1

- Full-page terminal navigation
- 3D scenes or WebGL
- Heavy particle engines
- Custom cursor replacement
- Blog, CMS, admin panel, authentication, or user accounts
- Fake interactive network scanning or security theater
- Contact-form backend without a defined delivery service and abuse protection
- Skill percentage bars
- Autoplay audio or video

## 5. Technology Stack

Use stable, mutually compatible releases and commit the lockfile.

| Concern | Choice | Notes |
| --- | --- | --- |
| Framework | Next.js with App Router | TypeScript, React Server Components by default |
| Language | TypeScript with strict mode | Avoid `any`; type all content objects and component props |
| Styling | Tailwind CSS | Use CSS custom properties for semantic design tokens |
| Animation | Motion for React | Install `motion`; import from `motion/react`. This is the current package for the library previously known as Framer Motion |
| Icons | Lucide React | Use sparingly; icons need accessible labels when meaning is not visible in text |
| Fonts | `next/font` | Geist or Manrope for UI; JetBrains Mono for technical elements |
| Images | `next/image` | Use local optimized assets wherever possible |
| Testing | Project's existing test stack; otherwise Vitest + Testing Library for logic and Playwright for one smoke path | At minimum test terminal parsing and core navigation |
| Quality | ESLint, TypeScript, production build | All must pass before handoff |
| Hosting | Vercel preferred, or any compatible Next.js host | Deployment is the last phase |

For a new repository, use the official project initializer with TypeScript, ESLint, Tailwind, App Router, and the default `@/*` alias. Use the user's preferred package manager if known; otherwise use `npm` consistently.

Install only dependencies that are actually used. Do not add an animation library in addition to Motion.

## 6. Design Direction

### Concept

The page is a minimal futuristic engineering interface, not a generic hacker screen. It combines three visual languages:

- **Software:** product UI, API routes, service blocks, component trees
- **Networks:** terminal output, topology lines, packets, status indicators
- **AI:** connected nodes, chunks, embeddings, retrieval flow

The domains must look related through shared typography, spacing, surfaces, border treatment, and motion timing.

### Tone

- Precise
- Technical but approachable
- Calm and confident
- Modern rather than sci-fi theatrical
- Evidence-led rather than adjective-heavy

Avoid neon overload, Matrix-style backgrounds, fake code rain, excessive glow, glassmorphism on every surface, and repeated fade-up animations.

### Color tokens

Define tokens in `app/globals.css`. The following are starting values, not permission to hardcode colors throughout components:

```css
:root {
  --background: #080a0f;
  --surface: #0d1117;
  --surface-raised: #151a23;
  --text-primary: #f5f7fa;
  --text-muted: #8b95a5;
  --border: rgb(255 255 255 / 0.09);
  --software: #3b82f6;
  --network: #22c55e;
  --ai: #8b5cf6;
  --focus: #67e8f9;
  --danger: #fb7185;
}
```

Check all foreground/background combinations. Muted text must still meet WCAG AA for normal text.

### Typography

- UI/headings: Geist, Manrope, or a similarly clean sans-serif.
- Technical labels, terminal text, IDs, and commands: JetBrains Mono.
- Do not set entire sections in monospace.
- Use fluid type with `clamp()` or responsive Tailwind utilities.
- Keep body copy around 60-75 characters per line.

### Layout

- Max content width: approximately `1200px` to `1280px`.
- Page gutters: 20-24px mobile, 32-48px tablet, 64px wide desktop.
- Major section spacing: 96px mobile, 128-160px desktop.
- Use a subtle grid or topology line motif behind selected sections.
- Maintain clear reading order even when diagrams use absolute positioning.
- Alternate dense technical sections with quieter text-led sections.

### Reusable visual motifs

- Domain dots and short labels
- Thin connection lines
- Status chips such as `ONLINE`, `READY`, and `ACTIVE`
- Numeric section markers such as `01`, `02`, `03`
- Architecture nodes with visible labels
- A restrained 1px border system

### Persistent engineering system graph

The strongest page-wide visual idea is a continuous network graph that connects Omar's identity to his disciplines and then to the projects that combine them. Treat this as a required storytelling system for V1, not as a decorative background or an optional particle effect.

Conceptual topology:

```text
                              OMAR
                                |
                 +--------------+--------------+
                 |              |              |
              SOFTWARE       NETWORKS          AI
                 |              |              |
                 +-------+------+-------+------+
                         |              |
                       MINSAT           |
                                        |
              SOFTWARE + AI -------- FoodSense

              SOFTWARE + NETWORKS --- AD Bot

              SOFTWARE + AI -------- CV Analyzer
```

Required domain-to-project mapping:

- MINSAT: Software + Networks/telecom context + AI
- FoodSense: Software + AI
- AD Bot: Software + Networks/infrastructure
- CV Analyzer: Software + AI

Behavior:

- Begin with an `OMAR` root node in or immediately below the hero.
- Branch into labeled Software, Networks, and AI nodes in the identity section.
- Continue the visual spine into selected work, connecting each project only to its verified domains.
- Progressively emphasize the relevant path as its section or project becomes active in the viewport.
- Draw or illuminate paths in the visitor's scrolling direction; previously visited paths may remain visible at lower intensity to preserve orientation.
- Keep the graph subordinate to the content. It must never cross body text, obscure controls, or reduce contrast.
- Use a deterministic SVG/path system or carefully positioned CSS connectors. Do not use a random particle or force-directed graph library.
- Derive nodes and edges from typed data rather than duplicating project relationships in JSX.
- The graph must degrade to a fully visible static topology when JavaScript is unavailable.
- Under reduced motion, show the final connected state immediately with no path drawing, packet travel, parallax, or scroll-linked movement.

Desktop presentation:

- The graph may use a page-level SVG layer spanning the Hero, Identity, and Projects sections, or coordinated section-level SVG segments whose endpoints align seamlessly.
- Prefer coordinated section segments if a page-level overlay becomes fragile across responsive content heights.
- Active nodes use their domain color; inactive paths use the shared border/muted token.

Mobile presentation:

- Convert the wide graph into a simple vertical system rail or small self-contained connector diagram within each section.
- Preserve the same semantic mapping, but do not attempt to squeeze the desktop topology into the viewport.
- Project/domain relationships must be readable without hover and without tracing long lines across the screen.

## 7. Information Architecture

Use a single-page homepage for V1 with stable anchors:

1. `#home` - Hero / engineering system initialization
2. `#identity` - Software x Networks x AI
3. `#work` - Selected projects
4. `#stack` - Engineering stack map
5. `#network` - Network lab / terminal
6. `#ai` - AI systems visualization
7. `#experience` - Engineering log
8. `#about` - Education, involvement, certifications, languages
9. `#contact` - Contact and availability

Navbar labels may be shorter than section titles:

- Work
- Stack
- Experience
- About
- Contact
- `>_` terminal action

On mobile, use a normal accessible menu. The terminal must never be the only way to navigate.

## 8. Suggested Project Architecture

Adapt paths if the repository already follows a strong convention.

```text
app/
  globals.css
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
  opengraph-image.tsx              # or a verified static OG image

components/
  layout/
    Navbar.tsx
    MobileNav.tsx
    SectionShell.tsx
    Footer.tsx
  sections/
    Hero.tsx
    Identity.tsx
    Projects.tsx
    Stack.tsx
    NetworkLab.tsx
    AISystems.tsx
    Experience.tsx
    About.tsx
    Contact.tsx
  projects/
    ProjectCard.tsx
    ProjectCaseStudy.tsx
    ProjectArchitecture.tsx
    DomainTag.tsx
  terminal/
    Terminal.tsx
    TerminalDialog.tsx
    TerminalHistory.tsx
    TerminalPrompt.tsx
  diagrams/
    EngineeringSystemGraph.tsx
    SystemGraphSegment.tsx
    NetworkDiagram.tsx
    RagPipeline.tsx
    SystemNode.tsx
    Connector.tsx
    Packet.tsx
  motion/
    MotionProvider.tsx
    Reveal.tsx
    DrawPath.tsx
    ReducedMotionBoundary.tsx
  ui/
    Button.tsx
    Badge.tsx
    SectionHeading.tsx
    ExternalLink.tsx
    SkipLink.tsx

content/
  profile.ts
  projects.ts
  experience.ts
  skills.ts
  systemGraph.ts
  terminal.ts

lib/
  terminal/
    commands.ts
    parser.ts
  motion.ts
  constants.ts
  metadata.ts

hooks/
  useTerminal.ts
  useMediaQuery.ts

types/
  content.ts
  terminal.ts

public/
  images/
    projects/
  documents/
    omar-ali-cv.pdf                 # only after Omar supplies/approves the public CV
```

### Rendering boundaries

- Keep `app/page.tsx` and static sections server-rendered when possible.
- Put interactive Motion diagrams behind focused client components.
- Do not turn the whole page into a client component for convenience.
- Load optional terminal-dialog code dynamically if it materially reduces initial JavaScript.
- Ensure meaningful project text is present in the initial HTML and is not generated only after client hydration.

## 9. Content Data Model

Use typed data. A suggested model:

```ts
export type Domain = "software" | "network" | "ai" | "infrastructure";

export interface Project {
  id: string;
  number: string;
  title: string;
  organization?: string;
  summary: string;
  domains: Domain[];
  technologies: string[];
  highlights: string[];
  architecture: {
    nodes: Array<{ id: string; label: string; domain: Domain }>;
    edges: Array<{ from: string; to: string; label?: string }>;
  };
  repositoryUrl?: string;
  liveUrl?: string;
  featured: boolean;
}
```

Requirements:

- Keep labels and descriptions in content files.
- Keep diagram topology in project data where practical.
- Validate external URLs before displaying them.
- If a URL is not verified, omit the link rather than linking to a guessed destination.
- Do not include fake screenshots. Use well-designed architecture diagrams until real media is supplied.

## 10. Component Responsibilities

### `Navbar`

- Shows `OA` monogram, anchor links, terminal trigger, and contact CTA.
- Becomes a compact sticky bar after the hero.
- Highlights the current section without relying on color alone.
- Supports keyboard navigation and an accessible mobile menu.

### `Hero`

- Contains a short initialization sequence followed by the real hero content.
- Shows Omar's name, three-domain positioning, one-sentence value statement, and two actions.
- Primary CTA: `Explore selected work` -> `#work`.
- Secondary CTA: `Open terminal` -> network terminal dialog or `#network`.
- Hero content must exist in the DOM during the boot sequence; animation must not harm indexing or accessibility.

### `Identity`

- Introduces Software, Networks, and AI as connected disciplines.
- Each domain includes a short plain-language description and representative capabilities.
- Interaction may emphasize a selected domain, but all content remains available without hover.

### `EngineeringSystemGraph`

- Owns the continuous visual story from Omar to Software/Networks/AI and onward to the four selected projects.
- Reads a typed node/edge model from `content/systemGraph.ts`; project relationships must agree with `content/projects.ts`.
- Coordinates active nodes and paths using the current visible section/project.
- Renders stable static labels and connections before enhancement.
- Uses SVG paths with non-scaling strokes where practical and keeps labels in normal HTML when that improves responsiveness and accessibility.
- Exposes a concise text summary of the same relationships; the visual graph is not the only source of this information.
- Supports desktop continuous/segmented topology, mobile vertical-rail topology, reduced motion, and no-JavaScript fallback.

### `Projects`

- Renders four ordered case studies from data.
- Uses generous horizontal rows or stacked case-study panels, not four generic equal cards.
- Shows the contribution, problem/impact, technologies, and a compact architecture diagram.
- Visual domain weighting must not imply made-up numeric proficiency.

### `Stack`

- Presents a grouped engineering map instead of percentages.
- Categories: Software, Networking/Infrastructure, AI Systems, Data/Tools.
- Every item must be supported by the CV.

### `NetworkLab`

- Presents a Cisco/Linux-inspired terminal in a clearly labeled section.
- Uses a deterministic local command parser; never executes shell commands.
- Includes visible command suggestions for visitors unfamiliar with terminals.

### `AISystems`

- Explains a RAG flow: Documents -> Chunks -> Embeddings -> Vector Store -> Retrieval -> Local LLM -> Response.
- Labels the visualization as a conceptual representation of the MINSAT assistant, not a disclosure of confidential production architecture.
- Includes a readable textual description beside or below the diagram.

### `Experience`

- Uses an engineering-log timeline with organization, role, date, location, and verified highlights.
- Keep dates and titles exactly aligned with the CV unless Omar provides an update.

### `About`

- Combines education, certifications, IEEE involvement, and languages.
- Avoid a long generic biography; use concise evidence-led blocks.

### `Contact`

- Shows email, GitHub, LinkedIn, location, and availability copy.
- Use direct links. If a contact form is not backed by a real delivery service, do not include one.
- Provide a clear copy-email interaction with a non-intrusive confirmation.

### `Footer`

- Ends with a subtle terminal sign-off such as `omar@portfolio:~$ logout`.
- Repeats the essential links and `Tunis, Tunisia`.
- Do not claim `AVAILABLE` unless Omar has explicitly approved that status.

## 11. Verified Content Mapping

The following content is grounded in Omar's CV. Light editing for clarity is allowed; changing facts is not.

### Profile

- Name: Omar Ali
- Location: Tunis, Tunisia
- Headline: Software Engineer - Network Engineering
- Summary: Software and communication networks engineer focused on full-stack applications, backend APIs, internal tools, and AI-assisted systems.
- GitHub profile: `https://github.com/OMAR13ALi`
- LinkedIn profile: `https://linkedin.com/in/omar13ali`
- Email: `omaralienig@gmail.com`
- Phone exists in the CV but should remain off the public website unless Omar opts in.

Recommended public hero copy:

```text
OMAR ALI
Software x Networks x AI

I build software systems where applications, infrastructure, and intelligence come together.
```

### Selected work

#### 01 - MINSAT

- Context: Final-year engineering project at Orange Tunisia.
- Period: February 2025 - June 2025.
- Summary: A centralized full-stack platform supporting subscriber-management and charging-team workflows.
- Verified outcome: Reduced charging-team operations from minutes to seconds.
- AI contribution: Internal local RAG system and chatbot used to identify claims and workflows for the charging team.
- Domains: Software, AI, telecom/network context.
- Repository/live link: not provided; do not invent one.
- Confidentiality: show only CV-approved descriptions. Do not fabricate screens, datasets, infrastructure details, model names, or client architecture.

Suggested diagram, labeled conceptual:

```text
Operations UI -> Application Services -> Charging Workflows
                         |
                         +-> Local RAG Assistant
```

#### 02 - FoodSense

- Technologies: React Native, Expo, Supabase, Perplexity Sonar API, AI orchestration.
- Summary: AI-powered nutrition tracker.
- Verified implementation: Four-layer orchestration pipeline for request routing, web-search decisions, model fallbacks, and response optimization.
- Verified optimization approach: Selective Sonar search, fallback models, and cached AI responses to improve response quality while reducing cost and latency.
- Domains: Software, AI.
- CV link text: `github.com/FoodSense`. Verify the exact repository URL before exposing it.

Suggested conceptual diagram:

```text
React Native -> Supabase
      |
      v
AI Orchestration -> Search Decision -> Sonar / Fallback Model -> Cached Response
```

#### 03 - AD Bot

- Technologies: Angular, FastAPI, Windows Server, WinRM, Active Directory.
- Summary: Full-stack Active Directory administration tool.
- Verified capabilities: Manage users, groups, computers, and organizational units.
- Verified integration: Angular UI to FastAPI to secure PowerShell/WinRM automation.
- Domains: Software, infrastructure/network administration.
- CV link text: `github.com/ADBot`. Verify the exact repository URL before exposing it.

Suggested diagram:

```text
Angular -> HTTP -> FastAPI -> WinRM/PowerShell -> Windows Server / Active Directory
```

#### 04 - CV Analyzer

- Technologies: FastAPI, OCR, ReportLab, Gemma 3 API.
- Summary: MENA-focused resume analyzer.
- Verified capabilities: OCR content extraction, ATS-oriented scoring, recommendations, optimized PDF report generation, and LLM-based analysis.
- Domains: Software, AI.
- CV link text: `github.com/cvanalyzer`. Verify the exact repository URL before exposing it.

Suggested diagram:

```text
CV Upload -> OCR -> Structured Analysis -> Gemma 3 API -> ATS Recommendations -> PDF Report
```

### Professional experience

#### Orange Tunisia

- Role: Final-Year Project Intern - MINSAT
- Location: Tunis, Tunisia
- Dates: February 2025 - June 2025
- Highlights: Use the three verified MINSAT bullets above.

#### Koolny

- Role: Part-time Software Engineer
- Location: Remote
- Dates: 2025 - Present in the supplied CV; confirm that `Present` is still correct before launch.
- Verified work:
  - Developing an AI system that predicts product CO2 footprints.
  - Built and maintained Express.js and MongoDB REST APIs integrated with React Native screens and a Next.js dashboard.
  - Contributed to debugging, feature iteration, and integration across frontend, backend, and database layers.

### Education

- National Engineering School of Gabes (ENIG), Gabes, Tunisia
  - Engineering Degree in Communication and Network Engineering
  - 2023 - 2026
- Preparatory Institute for Engineering Studies of Gabes (IPEI Gabes), Gabes, Tunisia
  - Preparatory Cycle in Mathematics and Physics
  - 2021 - 2023

### Technical skills

Group these as a map; do not assign percentages.

- Languages/frameworks: Java, JavaScript, Spring, Angular, React, Next.js, React Native, Express.js, FastAPI, Cisco CLI.
- Databases/tools: MySQL, MongoDB, Supabase, Git, GitHub, Atoll, Windows Server, Active Directory, WinRM.
- Domains: AI full-stack development, REST APIs, dashboard development, network infrastructure, cybersecurity fundamentals.

The site itself uses TypeScript, but do not add TypeScript to Omar's personal skill list solely because this portfolio uses it. Add it only if Omar confirms it belongs on the CV/profile.

### Certifications

- CCNA 1
- CCNA 2
- Ethical Hacker - Cisco

Use the exact official certification names only after Omar verifies their preferred public wording and credential links. Do not add verification badges without credential URLs.

### Involvement

- IEEE ENIG Student Branch, Treasurer, 2023 - 2024, Gabes, Tunisia.
- Managed student-branch treasury activities and participated in IEEE technical and community events.
- IEEE Computer Society, IEEEXtreme, TSYP, Active Member and Participant, 2023 - 2024, Tunisia.
- Ranked 300th in IEEEXtreme 2024 and participated in TSYP.

### Languages

- Arabic: Native
- English: B2
- French: proficiency level is not visible in the supplied CV; display `French` without a level or confirm it before launch.

## 12. Terminal Specification

The terminal is a UI simulation backed by local data. It must never pass user text to a shell, `eval`, network request, or dynamic code execution.

### Initial prompt

```text
omar@portfolio:~$ _
```

### Required commands

| Command | Behavior |
| --- | --- |
| `help` | Lists commands and examples |
| `whoami` | Shows name and the Software x Networks x AI positioning |
| `skills` | Shows grouped capabilities |
| `projects` | Lists the four selected projects and domain tags |
| `experience` | Lists Orange Tunisia and Koolny roles |
| `certifications` | Lists CCNA 1, CCNA 2, and Ethical Hacker - Cisco |
| `network` | Shows networking/infrastructure skills |
| `ai` | Shows applied AI systems and relevant projects |
| `contact` | Shows email, GitHub, and LinkedIn |
| `clear` | Clears terminal history while retaining an accessible status message |

Aliases such as `show projects` and `show skills` are optional. Unsupported commands must return a helpful error and suggest `help`.

### Interaction requirements

- Command matching is case-insensitive and trims whitespace.
- Keep a command history accessible with Up/Down arrows.
- `Escape` closes the terminal only when it is in a dialog.
- Provide clickable example commands for touch users.
- Do not hijack global keyboard input.
- Use a real label for the input, visually hidden if necessary.
- Announce command output using a polite live region without rereading the entire history.
- Limit history growth to a sensible number of entries.
- Links in output must be real anchors and keyboard reachable.
- Unit test parsing, aliases, unknown commands, blank input, and `clear`.

## 13. Animation Guidelines

### Core principle

Animation must represent engineering relationships or support orientation. Prefer a small number of memorable, meaningful sequences over motion on every element.

### Boot sequence

Suggested lines:

```text
INITIALIZING ENGINEERING PROFILE...
> loading software modules...
> network interfaces detected...
> AI engine online...
SYSTEM READY
```

Rules:

- Total duration: approximately 1.8-2.4 seconds; never exceed 3 seconds.
- Allow immediate skip via a visible button and keyboard.
- Under `prefers-reduced-motion: reduce`, skip the sequence and show final hero content immediately.
- Do not replay during ordinary in-page navigation.
- Prefer playing once per browser session. If session storage is unavailable, fail directly to the final hero.
- Do not delay access to navigation or primary content.

### Meaningful section motion

- Software/API diagrams: animate a request marker from frontend to backend to data layer.
- Network diagrams: animate a packet along a connection path.
- AI diagram: reveal documents, chunks, retrieval, model, and response in order.
- Project architecture: draw connector paths as the case study enters the viewport.
- Experience: reveal log entries in chronological order with restrained timing.
- Persistent system graph: progressively draw or emphasize the route from Omar to the active discipline and project as the visitor moves from Hero to Identity to Selected Work.

### Persistent graph scroll behavior

- Prefer `IntersectionObserver` or section-level visibility state for discrete activation. Use continuous scroll values only when they materially improve the path-drawing effect.
- Keep scroll-linked work off React state on every frame; use Motion values, transforms, or CSS custom properties where appropriate.
- The current project activates only its verified domain edges.
- Scrolling backward must restore the correct earlier state without replaying a long entrance sequence.
- Do not pin the page or trap scrolling to tell the graph story.
- Do not move content to follow the graph; the graph adapts to the document layout.
- Recalculate geometry safely on resize and font load without visible jumping.

### Motion tokens

Centralize durations and easing in `lib/motion.ts`:

- Microinteraction: 120-180ms
- Standard transition: 220-320ms
- Section reveal: 400-650ms
- Diagram sequence: 700-1200ms total
- Stagger: 40-90ms

Use consistent easing. Avoid spring overshoot for serious text and layout; springs are acceptable for small controls or nodes.

### Performance rules

- Animate `transform`, `opacity`, and SVG stroke properties when possible.
- Do not continuously animate large blurred elements.
- Avoid layout-triggering animation of width, height, top, and left when transform can express the result.
- Pause looping decorative motion when offscreen or when the document is hidden.
- Use CSS transitions for simple hover/focus color changes.
- Use Motion only where its sequencing, presence, gesture, or scroll behavior adds value.
- Trigger section sequences once unless replay has a clear user action.

### Reduced motion

- Use Motion's reduced-motion support plus CSS media queries.
- Replace path travel, parallax, scaling, and typewriter effects with immediate visibility or short opacity changes.
- Never remove content in reduced-motion mode.
- No auto-scrolling or smooth-scroll dependency for navigation.

## 14. Responsive Requirements

Design mobile-first. Do not treat mobile as the desktop layout shrunk down.

### Small screens (approximately below 640px)

- Use a single-column reading order.
- Hero name must not overflow at 320px width.
- Replace complex wide diagrams with vertically stacked nodes.
- Terminal fits the viewport; allow internal horizontal scrolling only for unavoidable command output.
- Provide tappable command chips beneath the terminal input.
- Navigation uses an accessible menu with a clear close control.
- Disable cursor-following and hover-only effects.
- Project architecture remains readable without hover.
- Replace the continuous desktop graph with a vertical rail or compact per-project domain connectors while preserving all relationships.

### Medium screens (approximately 640-1024px)

- Use one or two columns based on content density.
- Keep project summaries and diagrams balanced; stack when labels collide.
- Ensure sticky elements do not cover headings after anchor navigation.

### Large screens (above approximately 1024px)

- Use split case-study layouts with text and diagrams.
- Keep maximum line lengths readable.
- Background effects remain inside the content frame and never reduce text contrast.
- Align the Hero, Identity, and Selected Work graph segments so the system reads as one continuous topology.

### Orientation and input

- Test portrait and landscape mobile.
- Support keyboard, mouse, touch, coarse pointer, and zoom up to 200%.
- Never make essential information hover-only.

## 15. Accessibility Requirements

Target WCAG 2.2 AA.

- Use semantic landmarks: header, nav, main, section, footer.
- Include a working `Skip to content` link.
- Preserve one logical `h1`; section headings use a valid hierarchy.
- Every section has an accessible name.
- Keyboard focus is always visible with sufficient contrast.
- Interactive targets are at least 44x44 CSS pixels where practical.
- Mobile menu and terminal dialog trap focus correctly, restore focus on close, and close on Escape.
- Do not use a dialog if the terminal is embedded directly in the document.
- Decorative diagrams are hidden from assistive technology; meaningful diagrams include adjacent text or an accessible summary.
- The persistent engineering graph includes a concise accessible summary listing Omar's three disciplines and each project's domain connections. Do not expose dozens of raw SVG paths to the accessibility tree.
- Color is never the only domain indicator; use text labels and/or shapes.
- All icons used as controls have accessible names.
- External-link behavior is communicated without clutter.
- Avoid automatically moving focus during the boot sequence.
- Respect reduced motion.
- Text and interactive controls meet AA contrast.
- At 200% zoom, content reflows without loss or two-dimensional page scrolling.
- Terminal status and copied-email confirmation are announced politely.
- Run automated accessibility checks and perform a manual keyboard pass.

## 16. Performance, SEO, and Privacy Requirements

### Performance targets

On a production build and representative mobile throttling, aim for:

- Lighthouse Performance: 90 or higher
- Accessibility: 95 or higher, with no known critical failures
- Best Practices: 95 or higher
- SEO: 95 or higher
- LCP: 2.5 seconds or less
- CLS: 0.1 or less
- INP: 200ms or less when measurable

These are release targets, not reasons to falsify or suppress tooling results.

### Implementation requirements

- Use Server Components for static content.
- Load interactive client code at the section/component level.
- Use `next/image` with explicit dimensions or aspect ratios.
- Use `next/font` and only required weights/subsets.
- Avoid large video backgrounds and third-party particle libraries.
- Reserve space for all images and diagrams to prevent layout shift.
- Lazy-load below-the-fold media and nonessential interactive modules.
- Keep SVG diagrams simple and reusable.
- Implement the persistent graph without a graph-layout or particle dependency; animate only its visible paths and nodes.
- Avoid measuring the entire document on every scroll event. Cache geometry and update it only when layout inputs change.
- Test with JavaScript disabled: core identity, work, experience, and contact content must remain readable.

### SEO

- Write a unique page title and meta description centered on Omar's three-domain positioning.
- Add canonical metadata using the final production domain.
- Add Open Graph and social-card metadata.
- Add `robots.ts` and `sitemap.ts` after the final domain is known.
- Use descriptive anchor text.
- Consider a `Person` JSON-LD object containing only verified public data.
- Do not publish phone number or unverified employment availability in structured data.

Suggested title:

```text
Omar Ali | Software, Network & AI Engineer
```

Suggested description:

```text
Portfolio of Omar Ali, a software and communication networks engineer building full-stack applications, infrastructure tools, and AI-assisted systems.
```

### Privacy and security

- No analytics or tracking in V1 unless Omar selects and approves a provider.
- No third-party scripts for visual effects.
- External links use safe attributes where relevant.
- The terminal is a closed command map, never an execution surface.
- If a contact form is later added, validate input server-side, rate-limit submissions, use spam protection, and never expose provider secrets to the browser.

## 17. Visual and Content QA Matrix

Test at minimum:

- 320x568 mobile
- 390x844 mobile
- 768x1024 tablet
- 1366x768 laptop
- 1440x900 desktop
- 1920x1080 wide desktop

Also test:

- Keyboard-only navigation
- Screen-reader landmarks and control names
- 200% browser zoom
- Reduced-motion mode
- High-contrast/focus visibility
- Touch input
- Slow network/mobile throttling
- No-JavaScript core-content rendering
- Broken or absent project URLs
- Long terminal command output
- Browser refresh at each section anchor

## 18. Implementation Phases and Acceptance Criteria

### Phase 0 - Repository and content audit

Tasks:

1. Inspect the repository, package manager, existing components, styles, and assets.
2. Record any conflict between existing code and this specification.
3. Create typed content files using Section 11.
4. Mark project URLs, public CV file, French level, Koolny `Present` status, and availability as verification items.
5. Confirm that no sensitive Orange Tunisia information beyond the CV enters the site.

Acceptance:

- Existing work is preserved or intentionally integrated.
- Factual content is centralized.
- Missing information has safe internal TODOs and no invented public values.

### Phase 1 - Scaffold and quality baseline

Tasks:

1. Initialize Next.js only if needed.
2. Enable TypeScript strict mode and the `@/*` alias.
3. Install Motion and Lucide only if used.
4. Configure scripts for development, lint, type-check, test, and build.
5. Create the folder structure and a simple page composition.
6. Add a basic smoke test or test setup.

Acceptance:

- Development server starts.
- Lint, type-check, and production build pass.
- The homepage renders all planned section placeholders in semantic order.
- No unnecessary dependencies are installed.

### Phase 2 - Design system and shell

Tasks:

1. Implement color, typography, spacing, radius, border, shadow, and motion tokens.
2. Configure UI and mono fonts through `next/font`.
3. Build `SectionShell`, `SectionHeading`, `Button`, `Badge`, `ExternalLink`, and `SkipLink`.
4. Build responsive Navbar, mobile menu, main landmark, and Footer.
5. Add the subtle global grid/noise treatment using CSS with no large bitmap dependency.

Acceptance:

- Tokens are reused; components do not scatter magic colors.
- Keyboard focus and skip link work.
- Mobile navigation is usable at 320px.
- The shell has no horizontal overflow.

### Phase 3 - Static content-complete V1

Tasks:

1. Build all required sections without complex animation.
2. Render the four projects from data.
3. Render all experience, education, certifications, involvement, skills, languages, and contact data.
4. Add text alternatives/descriptions for planned diagrams.
5. Verify external links before making them visible.
6. Render a static version of the engineering system graph with the verified Omar -> domains -> projects mapping.

Acceptance:

- A recruiter can understand Omar's identity, experience, and work without animation.
- All required CV content is present and accurate.
- No project link points to a guessed URL.
- Core content is readable with JavaScript disabled.
- The static graph or its equivalent relationship summary is understandable before motion is added.

### Phase 4 - Hero and identity motion

Tasks:

1. Implement the final hero layout and CTAs.
2. Add the boot sequence within the timing and skip rules.
3. Add the three-domain identity interaction.
4. Add reduced-motion behavior and session replay rules.
5. Establish the graph's Omar root node and its Software, Networks, and AI branches across Hero and Identity.

Acceptance:

- Hero final content appears within 3 seconds and instantly under reduced motion.
- Skip works by pointer and keyboard.
- Navigation is usable throughout the sequence.
- Identity content is not hover-only.
- Hero and Identity graph segments align on desktop and become a clear vertical/stacked relationship on mobile.

### Phase 5 - Project case studies and architecture diagrams

Tasks:

1. Build distinctive stacked case studies.
2. Add project-specific conceptual diagrams from data.
3. Animate connector drawing and request/packet flow when appropriate.
4. Provide static diagram state for reduced motion and no-JavaScript rendering.
5. Clearly label conceptual architecture where exact internal architecture is not public.
6. Continue the page-wide system graph into Selected Work and connect every project to its verified domains.
7. Add scroll-linked path emphasis for the active project with static and reduced-motion fallbacks.

Acceptance:

- Each project communicates problem/context, Omar's work, stack, and domain intersection.
- Animations correspond to the displayed architecture.
- No confidential or invented implementation detail appears.
- Mobile diagrams have no collisions or clipped labels.
- The complete graph reads as Omar -> Software/Networks/AI -> MINSAT/FoodSense/AD Bot/CV Analyzer.
- Each project activates only its verified domain connections.
- Scrolling forward and backward produces the correct graph state without scroll trapping or layout jumps.

### Phase 6 - Engineering stack map

Tasks:

1. Build the Software, Networking/Infrastructure, AI, and Data/Tools map.
2. Show connections between domains and relevant projects.
3. Add restrained node/connector reveals.

Acceptance:

- Every technology is CV-supported.
- No percentages or unsupported proficiency claims appear.
- Map content has an equivalent readable list for assistive technology and small screens.

### Phase 7 - Network terminal

Tasks:

1. Implement the pure parser and typed command registry.
2. Build terminal history, prompt, output, command chips, and optional dialog.
3. Add keyboard history, clear behavior, error suggestions, and accessible announcements.
4. Add automated parser tests.

Acceptance:

- All required commands return accurate content.
- Unknown and blank commands fail safely.
- No user input reaches executable code or a shell.
- Keyboard, touch, and screen-reader behavior is usable.
- Parser tests pass.

### Phase 8 - AI systems visualization

Tasks:

1. Build the conceptual RAG pipeline.
2. Pair the diagram with plain-language copy connecting it to MINSAT.
3. Animate the sequence once on entry.
4. Provide a static reduced-motion state.

Acceptance:

- Pipeline order is understandable without animation.
- Visualization is labeled conceptual and avoids confidential details.
- Text remains readable over all backgrounds.
- Animation stops when offscreen.

### Phase 9 - Experience, about, and contact polish

Tasks:

1. Style the experience as an engineering log.
2. Refine education, certifications, IEEE involvement, and languages.
3. Add direct contact actions and copy-email feedback.
4. Add final footer sign-off.
5. Add a CV-download action only after an approved public CV is present.

Acceptance:

- Dates, roles, and organizations match the verified content.
- No unapproved phone number or availability claim is visible.
- Copy-email and links work by keyboard and touch.
- CV button is absent when no approved document exists.

### Phase 10 - Responsive, accessibility, and performance pass

Tasks:

1. Test the full QA matrix in Section 17.
2. Fix overflow, collisions, focus order, contrast, touch targets, and heading issues.
3. Run automated accessibility checks and a manual keyboard pass.
4. Profile production performance and reduce client boundaries, looping motion, fonts, images, and dependency weight.
5. Verify reduced-motion and no-JavaScript experiences.

Acceptance:

- No known critical accessibility failures.
- No horizontal page overflow at required sizes or 200% zoom.
- Target Lighthouse and Core Web Vitals thresholds are met or documented with evidence and a concrete reason.
- Reduced-motion mode contains no forced waiting or large motion.

### Phase 11 - SEO, final QA, and deployment

Tasks:

1. Add final metadata, canonical URL, social card, sitemap, robots, and optional verified JSON-LD.
2. Run all tests, lint, type-check, and production build.
3. Check every visible link and CTA.
4. Review spelling, dates, mobile layouts, and public-data choices with Omar.
5. Deploy only after content approval.
6. Run post-deployment smoke and performance checks on the production URL.

Acceptance:

- All automated checks pass.
- No placeholder, TODO, broken link, or guessed URL is visible.
- Social preview and metadata use the production domain.
- Production homepage and anchor links work.
- Omar has a short list of content fields that can be updated later.

## 19. Exact Implementation Order

Follow this dependency order:

```text
repository audit
  -> typed content
  -> app scaffold and quality scripts
  -> design tokens and fonts
  -> semantic page shell
  -> navbar and footer
  -> static hero and identity
  -> static project case studies
  -> static Omar-to-domains-to-projects engineering graph
  -> static stack, network, AI, experience, about, contact
  -> boot sequence
  -> persistent graph scroll activation
  -> project architecture motion
  -> stack map interaction
  -> terminal parser and UI
  -> RAG visualization
  -> responsive pass
  -> accessibility pass
  -> performance pass
  -> SEO and social metadata
  -> final content approval
  -> deployment and production QA
```

Do not jump directly from scaffolding to particles, cursor effects, or terminal polish.

## 20. Global Definition of Done

The portfolio is complete only when all of the following are true:

- The first screen clearly communicates `Omar Ali` and `Software x Networks x AI`.
- Project work is the strongest and most detailed part of the page.
- A continuous engineering graph visibly connects Omar to Software, Networks, and AI, then connects those disciplines to the projects that combine them.
- The graph remains accurate, readable, responsive, accessible through an equivalent text summary, and static under reduced motion or no JavaScript.
- MINSAT, FoodSense, AD Bot, and CV Analyzer match the supplied CV.
- Orange Tunisia and Koolny experience is accurate.
- Education, certifications, involvement, skills, and languages are represented accurately.
- The terminal is optional, safe, keyboard accessible, and touch friendly.
- Animation explains systems and respects reduced motion.
- The page is fully usable without waiting for the boot sequence.
- Core content is server-rendered and readable without animation.
- The site works from 320px mobile through wide desktop and at 200% zoom.
- There are no critical accessibility issues, broken links, visible TODOs, or console errors.
- Lint, type-check, tests, and production build pass.
- Performance targets are met or any exception is explicitly documented.
- Metadata, social preview, sitemap, and canonical URL use the production domain.
- No confidential, unverified, or invented information is published.

## 21. Handoff Checklist for Omar

Before launch, request confirmation for only the items still unresolved:

- Exact public URLs for FoodSense, AD Bot, and CV Analyzer
- Whether Koolny should still say `2025 - Present`
- French proficiency level, if one should be displayed
- Whether `AVAILABLE` or another work-status label is accurate
- Approved downloadable CV file
- Final production domain
- Whether a contact form is wanted and which delivery provider will be used
- Any real screenshots that are safe and polished enough to publish

The site must still build and look complete when these optional items are absent.

## 22. Final Agent Response Format

When implementation is complete, report:

1. What was built.
2. Which verification commands passed.
3. Accessibility and performance results.
4. Any content fields intentionally omitted because they were unverified.
5. The production URL if deployment was requested and completed.
6. A short list of files Omar should edit to update content later.

Do not claim completion while any required acceptance criterion is knowingly failing.
