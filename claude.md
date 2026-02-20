# CLAUDE.md — Scenius Lab AC Website

## Project Identity

**Project:** sceniuslab.com — Community-first website for Scenius Lab AC
**Entity:** Scenius Lab AC (Asociacion Civil, non-profit, Mexico City)
**Domain:** sceniuslab.com (live, deployed on Vercel)
**Stack:** Next.js 15 + App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion
**Package Manager:** pnpm (mandatory — faster, stricter, avoids phantom deps)
**Design Tool:** Google Stitch (via stitch-mcp) for UI generation
**IDE:** Google Antigravity / Claude Code
**Deploy:** Vercel (auto-deploy from main branch)
**Language:** Bilingual ES/EN — Spanish primary for community content, English for tech/international

---

## Entity Architecture (IMPORTANT)

Scenius Lab AC operates multiple brands. The websites are **linked but legally and structurally separate**.

### sceniuslab.com (THIS PROJECT)
- **Entity:** Scenius Lab AC — Asociacion Civil (non-profit)
- **Purpose:** Community hub, events, live music, certifications, courses, culture
- **Revenue model:** Grants, donations, community memberships, event tickets, cultural programming
- **Tone:** Community-first, inviting, movement culture, neighborhood warmth

### moonspotmx.com (FUTURE — separate project)
- **Entity:** Moon Spot — commercial brand under Scenius Lab AC umbrella
- **Purpose:** Movement academy (classes, timetables, bookings) + apparel brand
- **Revenue model:** Class fees, memberships, apparel sales
- **Features (future):** Timetables, payments, apparel e-commerce, student/client portal, landing pages
- **Tone:** Athletic, energetic, space-themed (Spotnick mascot)

### Relationship
- sceniuslab.com links TO moonspotmx.com for academy/class content
- moonspotmx.com links BACK to sceniuslab.com for community/events
- Shared brand DNA (colors, typography, Spotnick) but separate domains and codebases
- sceniuslab.com is non-profit; Moon Spot is the commercial arm
- **For now:** sceniuslab.com includes discipline previews as teasers pointing to moonspotmx.com (placeholder until that site is built)

---

## Current Strategy: Frontend-First Placeholder

The immediate goal is a **frontend that looks legit** — polished, professional, and alive — while backend features and integrations are added incrementally.

### Phase 1 (NOW): Static frontend placeholder
- All pages built with hardcoded content in Spanish
- Professional design with animations and responsive layout
- Placeholder data for events, disciplines, testimonials
- Contact form captures to email/WhatsApp (no backend)
- Deploy to Vercel, looks production-ready

### Phase 2 (NEXT): Content management
- Content separation via markdown frontmatter (content/ directory)
- Headless CMS or Drive integration for dynamic content
- Real event data, real photos, real testimonials

### Phase 3 (LATER): Backend features
- moonspotmx.com build (academy, timetables, payments, apparel)
- CRM integration (student management, booking system)
- n8n automations (form handling, notifications, email marketing)
- Authentication (student/member portal)
- Analytics and tracking

---

## Brand & Personality

Scenius Lab AC is NOT a tech startup page. It is the digital home of a **community of movement, sports, events, and culture** based in Mexico City. The brand should feel:

- **Playful but not childish** — Think Spotnick (the robot rabbit mascot) energy: irreverent, hype, space-themed
- **Clean but not sterile** — Whitespace matters, but inject life through micro-animations, gradients, and color
- **Community-first** — Every section should feel like an invitation to participate, not a sales pitch
- **Mexican and proud** — CDMX culture, local warmth, neighborhood vibes
- **Dark mode default** — Deep purples (scenius-950: #070512) with violet/pink/cyan accents

### Color System
```
scenius-50:  #f0f0ff    scenius-500: #7c3aed
scenius-100: #e0e0ff    scenius-600: #6d28d9
scenius-200: #c4b5fd    scenius-700: #5b21b6
scenius-300: #a78bfa    scenius-800: #4c1d95
scenius-400: #8b5cf6    scenius-900: #0f0a1e
                        scenius-950: #070512
Accent pink: #ec4899
Accent cyan: #06b6d4
Accent emerald: #10b981
Accent amber: #f59e0b
```

### Typography
- **Headings:** Inter (700-900 weight) or Space Grotesk for display
- **Body:** Inter (300-500 weight)
- **Mono/Tags:** JetBrains Mono
- **Brand-specific:** Black Ops One for Moon Spot headers (per brand manual)

### Mascot: Spotnick
An android rabbit, parkour and gymnastics enthusiast, irreverent and hyperactive. Created for "training new space soldiers." Use Spotnick in illustrations, loading states, empty states, and community interactions. Spotnick's zones in the physical space translate to website sections:
- ZONA CENTRIFUGA — Parkour bars and obstacles
- ZONA DE DESPEGUE — Trampolines
- RECARGA DE COMBUSTIBLE — Community hangout / cafe area

---

## Content Focus (PRIORITY ORDER)

### 1. Community & Events (PRIMARY)
- Upcoming events calendar (jams, open classes, exhibitions, social nights, live music)
- Community gallery (photos, videos from events)
- Testimonials and member stories
- "Unete al movimiento" CTA — invitation language, never hard sells
- Courses, workshops, and certifications listing
- Integration path: Google Forms survey data -> CRM pipeline

### 2. Disciplines Preview (links to moonspotmx.com when ready)
- Moon Spot Academy: Parkour, danza aerea, trampolin, pilates, yoga, breaking, salsa, cumbia
- Visual cards with discipline colors, brief description, pricing teaser
- CTA: "Conoce mas en Moon Spot" (links to moonspotmx.com or placeholder)
- NOTE: Full schedules, booking, and instructor profiles live on moonspotmx.com (future)

### 3. Events & Culture
- Event pages with rich media (photo galleries, video recaps)
- Jam sessions, open mat nights, community showcases, live music events
- Workshop announcements with guest artists
- Space rental info (400m2 foro)

### 4. About Scenius Lab AC
- Mission: Collective intelligence through movement and creativity
- Non-profit structure explanation (Asociacion Civil)
- BHAG: Most innovative movement and creativity hub in Latin America by 2030
- Team profiles (fun, not corporate)

### DEPRIORITIZED (future phases / separate sites)
- moonspotmx.com (academy, apparel, booking — separate project)
- Individual venture brand pages (Blue Sky Clinic, Headshots CDMX, etc.)
- B2B services (automation, DevOps)
- Investor/partner materials
- CRM/SaaS product pages

---

## Technical Architecture

### Project Structure
```
sceniuslab.com/
├── app/
│   ├── layout.tsx              # Root layout with fonts, metadata, theme
│   ├── page.tsx                # Homepage — community hub
│   ├── comunidad/
│   │   └── page.tsx            # Community — events, gallery, stories
│   ├── disciplinas/
│   │   └── page.tsx            # Disciplines preview (teaser for Moon Spot)
│   ├── eventos/
│   │   ├── page.tsx            # Events listing
│   │   └── [slug]/page.tsx     # Individual event pages
│   ├── nosotros/
│   │   └── page.tsx            # About Scenius Lab AC
│   └── contacto/
│       └── page.tsx            # Contact + join the movement
├── components/
│   ├── ui/                     # Reusable primitives (buttons, cards, badges)
│   ├── layout/                 # Nav, Footer, MobileMenu
│   ├── sections/               # Homepage sections (Hero, Events, Community)
│   └── animations/             # Framer Motion wrappers
├── content/                    # Markdown content files (frontmatter)
│   ├── home.md                 # Homepage content
│   ├── about.md                # About/mission content
│   ├── events/                 # Event data files
│   │   ├── jam-febrero-2026.md
│   │   └── ...
│   └── disciplines/            # Discipline descriptions
│       ├── parkour.md
│       └── ...
├── lib/
│   ├── fonts.ts                # Font configurations
│   ├── constants.ts            # Site-wide constants
│   ├── content.ts              # Content loading utilities (gray-matter)
│   └── utils.ts                # Utility functions
├── public/
│   ├── images/                 # Optimized images
│   ├── icons/                  # Custom icons, Spotnick variants
│   └── videos/                 # Background video assets
├── scripts/
│   ├── dev-stable.js           # Development server monitor with auto-recovery
│   └── cleanup.js              # Port and artifact cleanup utility
├── logs/                       # Development logs (gitignored)
│   ├── dev-server.log
│   └── dev-server-errors.log
├── styles/
│   └── globals.css             # Tailwind base + custom animations
├── queue/                      # Stitch MCP output staging area
├── .env.development            # Development environment config
├── CLAUDE.md                   # THIS FILE — project memory
├── SITE.md                     # Site vision, sitemap, roadmap
├── DESIGN.md                   # Visual design system documentation
├── stitch-prompts.md           # Stitch UI generation prompts
├── PROMPT-claude-code.md       # Master prompts for build execution
└── stitch.json                 # Stitch project configuration
```

### Key Dependencies
```json
{
  "next": "^15",
  "react": "^19",
  "react-dom": "^19",
  "typescript": "^5.7",
  "tailwindcss": "^4.1",
  "@tailwindcss/postcss": "^4.1",
  "postcss": "latest",
  "autoprefixer": "latest",
  "framer-motion": "^12",
  "@radix-ui/react-slot": "latest",
  "lucide-react": "latest",
  "date-fns": "latest",
  "next-seo": "latest",
  "gray-matter": "latest"
}
```

### Dependency Rules
- Use pnpm for all package management (NO npm, NO yarn)
- Research LTS/stable versions before installing — pin exact versions
- Tailwind CSS MUST be v4.1+ (mandatory minimum)
- If pnpm-lock.yaml exists, never create package-lock.json or yarn.lock
- Audit bundle size regularly — no unnecessary dependencies
- Exception: npx is allowed for third-party CLI tools (stitch-mcp, stitch-skills) that are not project dependencies

### Development Commands
```bash
pnpm dev              # Standard development server
pnpm dev:stable       # With monitoring and auto-recovery (recommended)
pnpm dev:clean        # Clean start (removes artifacts first)
pnpm clean            # Manual cleanup of ports and artifacts
pnpm build            # Production build
pnpm start            # Production server
pnpm logs             # View development logs
pnpm logs:error       # View error logs only
pnpm lint             # ESLint check
```

### Port Configuration
- **Development port range:** 3100-3200 (scan for available, avoid conflicts)
- **Default assigned port:** 3100 (update after setup)
- **CRITICAL:** Never default to port 3000 — always use assigned port from range

### Animation Guidelines (Framer Motion)
- **Page transitions:** Subtle fade + slide (200-400ms)
- **Scroll reveals:** Fade up with stagger for card grids (threshold 0.1)
- **Hover states:** Scale 1.02-1.05 with spring physics
- **Loading states:** Spotnick bouncing or floating orbs
- **Hero:** Floating ambient orbs (existing), parallax on scroll
- **Cards:** Glow effect on hover (purple box-shadow)
- **Micro-interactions:** Button press, nav highlight, toggle feedback
- **AVOID:** Excessive parallax, auto-playing carousels, scroll jacking, heavy GSAP

### Performance Rules
- All images via next/image with proper sizing and lazy loading
- Fonts preloaded with next/font
- React Server Components by default — 'use client' only when necessary
- Target: Lighthouse 95+ across all metrics
- No unnecessary dependencies — audit bundle regularly
- next-seo for proper meta tags, Open Graph, and structured data

---

## Stability Infrastructure

Adopted from the photography workflow — these scripts prevent dev server crashes, port conflicts, and hung processes.

### scripts/dev-stable.js
- Monitors the Next.js development server
- Auto-restarts on crash with configurable retry limit
- Memory optimization (4GB allocation via NODE_OPTIONS)
- Logs output to logs/ directory for debugging

### scripts/cleanup.js
- Kills processes on the assigned development port
- Removes .next cache, node_modules/.cache
- Platform-aware (macOS: lsof/kill, Windows: netstat/taskkill, Linux: fuser)
- Run before dev:clean or when switching branches

### logs/ directory (gitignored)
- dev-server.log: All stdout from development server
- dev-server-errors.log: stderr only for quick debugging

### .env.development
```
NEXT_PUBLIC_SITE_URL=http://localhost:3100
NEXT_PUBLIC_SITE_NAME=Scenius Lab AC
NEXT_PUBLIC_CONTACT_EMAIL=contact@sceniuslab.com
NEXT_PUBLIC_WHATSAPP=+525512345678
NEXT_PUBLIC_MOONSPOT_URL=https://moonspotmx.com
```

---

## Content Separation Strategy

Content is separated from code using markdown frontmatter files. This allows non-developers to edit content and prepares for future CMS integration.

### Content file format
```markdown
---
title: "Jam de Parkour Febrero"
description: "Sesion abierta de parkour para todos los niveles"
date: "2026-02-28"
category: "parkour"
image: "/images/events/jam-febrero.jpg"
location: "Moon Spot - Zona Centrifuga"
price: "Entrada libre"
---

Full description content here in markdown...
```

### Content loading (lib/content.ts)
Uses gray-matter to parse frontmatter + markdown body. Server Components read content at build time — no client-side fetching needed for Phase 1.

### Phase 1 (now): Hardcoded content in markdown files
### Phase 2: Content pulled from Google Drive or headless CMS
### Phase 3: Full CMS with admin interface

---

## MCP Integrations Available

### Google Drive
- Access Scenius Lab AC shared drive: documents, brand assets, event photos
- Owner: Ernie@sceniuslab.com
- Key folders: Moon Spot brand identity, community survey data, pricing models

### Google Stitch (stitch-mcp)
- Generate UI screens from natural language prompts
- Use `build_site` to map screens to routes
- Use `get_screen_code` to export HTML for conversion to React
- Iterate designs conversationally before implementation
- Install: `npx @_davideast/stitch-mcp init`

### Stitch Skills (google-labs-code/stitch-skills)
- `stitch-loop`: Generate complete multi-page sites from a single prompt
- `enhance-prompt`: Transform vague ideas into optimized Stitch prompts
- `design-md`: Generate design system documentation
- `react-components`: Convert Stitch designs to React components
- `shadcn-ui`: Component library integration guidance
- Install: `npx skills add google-labs-code/stitch-skills --skill stitch-loop --global`

### NotebookLM
- Research context for content accuracy
- Fact-checking community and event details
- Historical context for Moon Spot / Scenius Lab

### n8n (self-hosted infrastructure — Phase 3)
- Form submissions to CRM pipeline
- Event notification automations
- Future: booking system, email marketing

---

## Writing & Content Voice

- **Tone:** Warm, inviting, energetic. A friend who runs the coolest movement space in CDMX
- **Avoid:** Corporate jargon, "synergy", "leverage", buzzwords, hard sales language
- **Prefer:** Action verbs, community language, movement metaphors, invitation language
- **CTAs:** "Unete al movimiento", "Ven a entrenar", "Explora las disciplinas", "Reserva tu lugar"
- **No first/second person in formal documents and reports** — use impersonal or third person
- **No emojis in code, documentation, or website copy** — emojis only for social media
- **Bilingual:** Main content in Spanish, code comments and docs in English

---

## Language & Local SEO Strategy

### Primary Language: Mexican Spanish (es-MX)
- All website content, navigation, CTAs, meta tags, and Open Graph in Spanish
- `<html lang="es-MX">` as default
- Code comments and documentation files (CLAUDE.md, etc.) remain in English
- Future: English tab/toggle for international visitors (Phase 2+)

### Local SEO Focus: CDMX — Benito Juarez & Surrounding Colonias
The physical space is in Col. Gral. Pedro Maria Anaya, Benito Juarez. SEO should target the surrounding neighborhoods where the community lives:
- **Primary:** Del Valle, Narvarte, Portales, Col. Pedro Maria Anaya
- **Secondary:** Noche Buena, Mixcoac, Coyoacan, Cuauhtemoc, Alvaro Obregon, Magdalena Contreras
- **Keywords (Spanish):** parkour CDMX, danza aerea ciudad de mexico, clases de trampolin benito juarez, yoga del valle, breaking CDMX, salsa cumbia narvarte, espacios culturales benito juarez, eventos de movimiento CDMX

### Structured Data (JSON-LD)
- Use `LocalBusiness` schema with `SportsActivityLocation` type
- Include: address, geo coordinates, opening hours, price range, disciplines offered
- `areaServed`: Benito Juarez, Del Valle, Narvarte, Portales, Coyoacan
- Aggregate rating and event schema when real data is available (Phase 2+)

### Meta Tags Per Page
- Title pattern: `[Page Name] | Scenius Lab — Comunidad de Movimiento en CDMX`
- Description: 150-160 chars in Spanish, mention location and key disciplines
- Geo meta tags: `geo.region=MX-CMX`, `geo.placename=Benito Juarez`, lat/long of the space

---

## Development Workflow

1. **Design in Stitch** — Generate UI screens from prompts
2. **Review and iterate** — Refine designs conversationally
3. **Export and convert** — Stitch HTML/CSS to React + TypeScript components
4. **Add animations** — Framer Motion per guidelines above
5. **Test locally** — `pnpm dev:stable` on desktop + mobile
6. **Verify build** — `pnpm build` must pass with zero errors
7. **Deploy** — Push to main, Vercel auto-deploys
8. **Iterate** — Community feedback informs next sprint

### Git Conventions
- Branch: `feat/section-name`, `fix/issue`, `design/component`
- Commits: Present tense, imperative ("Add community events section")
- PRs: Short, descriptive, one feature per PR
- Enhanced .gitignore includes: node_modules, .next, .env*.local, logs/, queue/, *.tsbuildinfo

---

## Success Criteria (Definition of Done)

### Build Verification
- [ ] All dependencies installed with exact researched LTS/stable versions
- [ ] Tailwind CSS v4.1+ confirmed
- [ ] pnpm used exclusively (no package-lock.json, no yarn.lock)
- [ ] Development port assigned within 3100-3200 range
- [ ] `pnpm build` completes with zero errors
- [ ] `pnpm dev:stable` starts monitoring server correctly
- [ ] Stability scripts (dev-stable.js, cleanup.js) created and functional

### Page Verification
- [ ] All routes return 200 status: /, /comunidad, /disciplinas, /eventos, /nosotros, /contacto
- [ ] Navigation works across all pages (no broken links)
- [ ] Responsive layout verified at mobile (375px), tablet (768px), desktop (1280px)
- [ ] All animations render smoothly (no jank or layout shift)
- [ ] Dark mode renders correctly across all pages
- [ ] Content in Spanish with no placeholder English text visible
- [ ] No emojis anywhere in rendered output

### SEO Verification
- [ ] next-seo configured with proper meta tags per page — all in Spanish
- [ ] Open Graph images and descriptions set (Spanish)
- [ ] Structured data (JSON-LD) for organization with LocalBusiness schema
- [ ] Sitemap generated
- [ ] robots.txt configured
- [ ] `<html lang="es-MX">` set as default
- [ ] Geo meta tags for CDMX / Benito Juarez / Del Valle area
- [ ] Local SEO: colonias Del Valle, Narvarte, Portales, Mixcoac, Coyoacan, Noche Buena in structured data

### Performance Verification
- [ ] Lighthouse performance score 95+
- [ ] All images use next/image with lazy loading
- [ ] Fonts preloaded via next/font
- [ ] No unnecessary 'use client' directives
- [ ] Bundle size audited — no bloat dependencies

---

## Troubleshooting

### Development server crashes or hangs
1. Stop the server (Ctrl+C)
2. Run `pnpm clean` to remove artifacts and kill hanging processes
3. Run `pnpm dev:stable` for monitored development with auto-recovery
4. Check `logs/` directory for detailed error information

### Port conflict
1. Run `pnpm clean` to free the assigned port
2. If persistent, manually check: `lsof -i :3100` (macOS/Linux) or `netstat -ano | findstr :3100` (Windows)
3. Kill the conflicting process and restart

### Build fails after dependency update
1. Delete `node_modules` and `pnpm-lock.yaml`
2. Run `pnpm install` fresh
3. Run `pnpm build` to verify
4. Check logs/dev-server-errors.log for specifics

### Tailwind styles not applying
1. Verify tailwind.config imports v4.1+ syntax
2. Check that globals.css has proper @import directives
3. Clear .next cache: `rm -rf .next`
4. Restart dev server

---

## Current State (February 2026)

Single `index.html` landing page on Vercel with:
- Hero: "We build technology, businesses & people"
- Ventures portfolio (6 cards)
- Services, About, Contact sections
- Dark mode, Tailwind CDN, basic scroll animations, floating orbs

### Next: Community-First Rebuild
Evolve from static landing to Next.js app. Shift focus from "what Scenius does" to "what the community experiences." Frontend-first approach: make it look production-ready with placeholder content, then layer in real data and backend features.

**Build order:**
1. Next.js project scaffolding with stability infrastructure
2. Shared layout (Nav, Footer, animations, SEO)
3. Homepage redesign as community hub
4. /comunidad — Events feed, gallery, stories
5. /disciplinas — Discipline preview cards (teaser for moonspotmx.com)
6. /eventos — Event listings with rich media
7. /nosotros — Team, mission, the space
8. /contacto — Form, WhatsApp, map

---

## Important Context

- **Moon Spot location:** General Manuel Rincon 103, Col. Gral. Pedro Maria Anaya, Benito Juarez, CDMX, 03340
- **Space:** ~400m2 with themed zones (Centrifuga, Despegue, Desinfeccion, Recarga, Descarga)
- **Legal entity:** Scenius Lab AC, RFC SLA250224 E78, Rep. Legal: Ernesto Morales Torres
- **Community reach:** Benito Juarez, Cuauhtemoc, Coyoacan, Alvaro Obregon, Magdalena Contreras
- **Contact:** contact@sceniuslab.com / morales.ernesto@gmail.com
- **Insurance:** BBVA Seguros, Empresa Segura policy, valid through 05/2026
- **Disciplines:** Parkour, danza aerea, trampolin freestyle, pilates, yoga, breaking, salsa, cumbia
- **Price range:** $150-375 MXN per class depending on discipline
- **Scenius Lab AC:** Non-profit (community, events, culture, certifications, live music)
- **Moon Spot (moonspotmx.com):** Commercial brand (academy classes, apparel, bookings) — separate project
