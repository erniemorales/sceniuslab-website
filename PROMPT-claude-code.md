# Master Prompt: Build sceniuslab.com with Claude Code + Stitch

**Copy and paste this prompt into Claude Code (via Antigravity IDE or terminal) to kick off the build.**

---

## The Prompt

```
Read CLAUDE.md, SITE.md, DESIGN.md, and stitch-prompts.md in this project root. These files contain the complete context for building sceniuslab.com — a community-first website for Scenius Lab AC, a movement and sports community in Mexico City.

THE TASK:
Convert this project from a single-page index.html into a full Next.js 15 application with App Router, React 19, TypeScript, Tailwind CSS v4.1+, and Framer Motion. This is a frontend-first placeholder build — no backend, no CMS. Content is hardcoded and structured for easy future replacement.

CRITICAL RULES:
- Use pnpm as the ONLY package manager. Never npm or yarn.
- Pin all dependency versions explicitly in package.json.
- Tailwind CSS MUST be v4.1 or higher (v4.0.x has known issues).
- Port range: 3100-3200. Never use port 3000.
- No emojis anywhere in code, comments, or content.

STEP 0 — PRE-BUILD RESEARCH:
Before installing anything, verify current LTS versions:
- Check Node.js LTS version (must be >= 20.17.0)
- Check latest stable Next.js 15.x version
- Check latest Tailwind CSS v4.x version (must be >= 4.1.0)
- Check latest Framer Motion version
- Scan for port conflicts in the 3100-3200 range
Log all resolved versions to console before proceeding.

STEP 1 — STABILITY INFRASTRUCTURE:
Before writing any app code, set up the reliability layer:
- Create scripts/dev-stable.js (development monitor with auto-recovery)
- Create scripts/cleanup.js (port cleanup and artifact removal)
- Create logs/ directory with .gitkeep
- Create .env.development with:
    NEXT_PUBLIC_SITE_NAME=Scenius Lab AC
    NEXT_PUBLIC_SITE_URL=http://localhost:3100
    NEXT_PUBLIC_CONTACT_EMAIL=contact@sceniuslab.com
    NEXT_PUBLIC_WHATSAPP=+525512345678
    NEXT_PUBLIC_MOONSPOT_URL=https://moonspotmx.com
    PORT=3100
- Add to package.json scripts:
    "dev": "next dev -p 3100"
    "dev:stable": "node scripts/dev-stable.js"
    "dev:clean": "node scripts/cleanup.js && next dev -p 3100"
    "clean": "node scripts/cleanup.js"
    "build": "next build"
    "start": "next start -p 3100"
    "logs": "tail -f logs/dev.log"
    "logs:error": "tail -f logs/error.log"
    "lint": "next lint"

STEP 2 — PROJECT SCAFFOLDING:
- Initialize Next.js 15 with App Router, TypeScript, Tailwind CSS v4.1+, ESLint using pnpm
- Install dependencies with pnpm: framer-motion, lucide-react, date-fns, @radix-ui/react-slot, next-seo, gray-matter
- Install dev dependencies: @tailwindcss/postcss, autoprefixer
- Set up the project structure as defined in CLAUDE.md
- Configure fonts (Inter, JetBrains Mono, Space Grotesk) via next/font/google
- Create globals.css with the custom animations from DESIGN.md
- Set up tailwind config with the scenius color system from CLAUDE.md
- Preserve the existing index.html as reference (rename to index-legacy.html)
- Create content/ directory with subdirectories: events/, disciplines/, team/, testimonials/, pages/
- Create placeholder markdown files for all 7 disciplines with frontmatter

STEP 3 — SHARED LAYOUT:
- Create app/layout.tsx with metadata, fonts, and theme
- Build the navigation component matching DESIGN.md specs (glass-morphism, responsive)
- Build the footer component
- Create animation wrapper components: FadeIn, SlideUp, StaggerContainer, GlowCard

STEP 4 — HOMEPAGE (Community Hub):
- Build app/page.tsx as the main community hub
- Hero section: "El movimiento empieza aqui" with gradient text, floating orbs, stats
- Events preview: 3-4 cards with discipline color coding
- Disciplines preview: Visual grid linking to /disciplinas
- Community highlight: Testimonial or member spotlight section
- Join CTA: "Unete al movimiento" with prominent action

STEP 5 — REMAINING PAGES:
- /comunidad: Events feed placeholder, photo gallery grid, testimonials
- /disciplinas: 7 discipline cards with color coding, pricing, and CTAs
  NOTE: Each discipline card links to moonspotmx.com for scheduling (placeholder link until that site exists)
- /eventos: Event listing page with card layout and category tags
- /nosotros: Mission, team, space zones, values, timeline
- /contacto: Form, WhatsApp link, map placeholder, social links

STEP 6 — BUILD VERIFICATION:
After all pages are built, run the full verification suite:
1. pnpm build — must complete with zero errors
2. pnpm start — server must start on port 3100
3. Verify each route responds:
   curl -s -o /dev/null -w "%{http_code}" http://localhost:3100/
   curl -s -o /dev/null -w "%{http_code}" http://localhost:3100/comunidad
   curl -s -o /dev/null -w "%{http_code}" http://localhost:3100/disciplinas
   curl -s -o /dev/null -w "%{http_code}" http://localhost:3100/eventos
   curl -s -o /dev/null -w "%{http_code}" http://localhost:3100/nosotros
   curl -s -o /dev/null -w "%{http_code}" http://localhost:3100/contacto
4. All routes must return 200
5. Check that no console errors appear in browser
6. Verify responsive layout at 375px, 768px, and 1280px widths

SUCCESS CRITERIA:
- [ ] pnpm build completes with zero errors and zero warnings
- [ ] All 6 routes return HTTP 200
- [ ] Navigation works between all pages
- [ ] Mobile responsive at 375px width
- [ ] Lighthouse performance score >= 90
- [ ] No console errors in browser
- [ ] Dark mode renders correctly (scenius-950 background)
- [ ] Animations play smoothly (no jank)
- [ ] All discipline cards display with correct color coding
- [ ] WhatsApp CTA links are functional

DESIGN RULES:
- Follow DESIGN.md exactly for colors, typography, components, and animations
- Dark mode only (bg-scenius-950 as base)
- All animations via Framer Motion (no CSS-only animations except floating orbs)
- Mobile-first responsive design
- Server Components by default, 'use client' only for interactive elements
- Placeholder images use gradient backgrounds with discipline colors
- No emojis anywhere in the code or content

CONTENT LANGUAGE:
- All user-facing content in Spanish
- All code, comments, and documentation in English
- CTAs: "Unete al movimiento", "Explora Disciplinas", "Agenda tu Clase", "Ver detalles"
- Moon Spot discipline CTAs: "Ver horarios en Moon Spot" (link to moonspotmx.com)

IMPORTANT:
- Do NOT delete or overwrite the legacy index.html until the new site is verified
- Commit after each major step
- Test responsive layout at each stage
- If any step fails, log the error to logs/error.log and attempt recovery before proceeding
```

---

## Follow-up Prompt: Stitch Integration

After the base Next.js app is built and verified, use this prompt to integrate Stitch-generated designs:

```
Now integrate Google Stitch designs into the project.

1. Read stitch-prompts.md for the 6 screen prompts
2. Use the stitch-mcp tools (build_site, get_screen_code) to generate UI for each page
3. For each Stitch screen:
   a. Retrieve the HTML using get_screen_code
   b. Save to queue/ directory
   c. Convert HTML to React TSX components with proper TypeScript types
   d. Add Framer Motion animations per DESIGN.md
   e. Replace placeholder content with the Spanish copy from stitch-prompts.md
   f. Wire into the corresponding Next.js route

Use the enhance-prompt skill if any prompts need refinement before sending to Stitch.
Use the react-components skill to assist with HTML-to-React conversion.
Use the design-md skill to validate the design system consistency.

After conversion, run a full build (pnpm build) and fix any TypeScript errors.
Verify all routes still return 200 after integration.
```

---

## Follow-up Prompt: Drive + NotebookLM Content

Use this prompt to pull real content from connected MCPs:

```
Now populate the site with real content from Google Drive and NotebookLM.

GOOGLE DRIVE (MCP):
- Search for Moon Spot brand identity assets (logos, fonts, colors)
- Pull discipline descriptions and pricing from "Estrategia de Reestructuracion" doc
- Get community survey data from "Encuesta de Comunidad" folder
- Look for event photos and community gallery images

NOTEBOOKLM (MCP):
- Query the Scenius Lab notebook for:
  - Accurate discipline descriptions
  - Instructor information
  - Event history and upcoming schedule
  - Community testimonials
  - Course and certification details

Replace all placeholder content with real data. Update the markdown files in content/
directory with real information. For images that are not yet available,
create descriptive alt-text placeholders that describe what photo should go there
(e.g., alt="Clase de parkour en Zona Centrifuga con 8 alumnos entrenando").

After content replacement, run pnpm build and verify all routes still return 200.
```

---

## Optional: Skills & Agent Enhancement Prompt

```
Install and use the following Stitch skills for enhanced workflow:

npx skills add google-labs-code/stitch-skills --skill stitch-loop --global
npx skills add google-labs-code/stitch-skills --skill enhance-prompt --global
npx skills add google-labs-code/stitch-skills --skill design-md --global
npx skills add google-labs-code/stitch-skills --skill react-components --global
npx skills add google-labs-code/stitch-skills --skill shadcn-ui --global

These skills provide:
- stitch-loop: End-to-end multi-page site generation from SITE.md
- enhance-prompt: Optimize vague prompts for better Stitch output
- design-md: Validate and maintain design system documentation
- react-components: Convert Stitch HTML to production React components
- shadcn-ui: Component library best practices for Radix-based UI

After installing, the agent can use these skills alongside stitch-mcp tools
to create a seamless design-to-code pipeline.
```

---

## Troubleshooting Quick Reference

If the build fails during any step:

| Issue | Fix |
|-------|-----|
| Port 3100 in use | Run `pnpm clean` or `lsof -ti:3100 \| xargs kill -9` |
| Tailwind not rendering | Verify v4.1+, check postcss.config.mjs, check globals.css @import |
| TypeScript errors on build | Run `pnpm tsc --noEmit` to isolate, fix types before rebuild |
| Framer Motion SSR error | Ensure component has 'use client' directive |
| Next.js hydration mismatch | Check for browser-only code in Server Components |
| pnpm lockfile conflict | Delete pnpm-lock.yaml, run `pnpm install` fresh |
