# SITE.md — Scenius Lab AC Website Vision & Roadmap

## Site Vision

sceniuslab.com is the digital front door for Scenius Lab AC's community of movement, sports, and culture in Mexico City. The site should feel alive — like walking into Moon Spot's 400m2 space and hearing music, seeing people train, and feeling the energy of the community. Every visitor should leave knowing exactly how to get involved.

**Build Philosophy:** Frontend-first. Launch a polished placeholder that looks and feels like a legitimate community hub. Backend features, integrations, and dynamic content get layered in incrementally. Ship fast, iterate often.

---

## Entity Architecture

sceniuslab.com represents the **non-profit civil association** only. The commercial brand (Moon Spot) lives at moonspotmx.com (not yet built). The sites will link to each other but remain architecturally and visually independent.

```
sceniuslab.com (THIS SITE)
├── Non-profit community platform
├── Events, courses, certifications, live music
├── Community stories, galleries, member spotlights
├── Disciplines overview (teaser/preview cards)
└── Links OUT to moonspotmx.com for class booking

moonspotmx.com (FUTURE — separate project)
├── Academy operations (timetables, booking, payments)
├── Apparel brand and e-commerce
├── Student/client portal
├── Instructor profiles with full detail
└── Links BACK to sceniuslab.com for community content
```

**Rule:** Discipline cards on sceniuslab.com show name, description, price range, and a "Ver horarios en Moon Spot" CTA that links to moonspotmx.com. Full scheduling, payment, and booking belong on the commercial site.

---

## Sitemap

```
sceniuslab.com/
│
├── / (Homepage — Community Hub)
│   ├── Hero: "El movimiento empieza aqui" with ambient animation
│   ├── Upcoming Events: Next 3-4 events with quick RSVP
│   ├── Disciplines Preview: Visual grid of sports/arts (links to /disciplinas)
│   ├── Community Highlight: Featured member story or photo gallery
│   ├── Join CTA: "Unete al movimiento" with form or WhatsApp link
│   └── Instagram/Social Feed: Latest community posts
│
├── /comunidad (Community)
│   ├── Events feed with filters (upcoming, past, type)
│   ├── Photo/Video gallery from jams and events
│   ├── Member spotlights and testimonials
│   ├── Courses and certifications overview
│   └── Community survey / feedback form
│
├── /disciplinas (Disciplines)
│   ├── Overview grid: All disciplines with visual cards
│   ├── Per-discipline teaser: Description, instructor name, price range
│   ├── CTA per card: "Ver horarios" linking to moonspotmx.com (placeholder until built)
│   └── "Prueba una clase" banner CTA
│
├── /eventos (Events)
│   ├── Event listing with card layout
│   ├── Event categories: jams, open classes, workshops, live music, social nights
│   ├── Past events archive with media galleries
│   └── RSVP / registration via WhatsApp or Google Forms (Phase 1)
│
├── /nosotros (About)
│   ├── Mission and vision of Scenius Lab AC
│   ├── The Moon Spot space: photos, zone map
│   ├── Team profiles with personality (fun titles, not corporate)
│   ├── History and milestones timeline
│   └── "Scenius" concept explanation
│
└── /contacto (Contact)
    ├── Contact form (static in Phase 1, n8n integration in Phase 2)
    ├── WhatsApp direct link
    ├── Location map (Google Maps embed)
    ├── Social media links
    └── Space rental inquiry option
```

---

## Build Strategy: Frontend-First Phases

### Phase 1 — Static Placeholder (Current Sprint)
Ship a polished, fully responsive Next.js frontend with hardcoded content. No backend, no CMS, no dynamic data. The goal is a site that looks and feels real.

- All content lives in markdown files under `content/` directory (frontmatter + body)
- Images use gradient placeholders with discipline colors until real photos are sourced
- Event dates and details are hardcoded but structured for easy future replacement
- Forms submit to WhatsApp links or mailto (no server-side processing)
- Moon Spot CTAs link to a "Proximamente" placeholder page until moonspotmx.com exists

### Phase 2 — Content Management
Introduce markdown-driven content that non-technical team members can update.

- gray-matter parses frontmatter from `content/` files at build time
- Events, disciplines, and testimonials become data-driven from markdown
- next-seo handles per-page metadata from frontmatter
- Image pipeline: real community photos replace gradient placeholders
- Contact form connects to n8n automation for CRM pipeline

### Phase 3 — Backend Features
Layer in dynamic functionality as moonspotmx.com comes online.

- Deep links between sceniuslab.com and moonspotmx.com
- Booking widget or iframe from Moon Spot scheduling system
- Member login area for course progress and certifications
- Event RSVP with real-time capacity tracking
- Analytics dashboard integration
- Blog/newsletter system

---

## Content Directory Structure

```
content/
├── events/
│   ├── jam-parkour-marzo.md
│   ├── noche-salsa-abril.md
│   └── taller-danza-aerea.md
├── disciplines/
│   ├── parkour.md
│   ├── danza-aerea.md
│   ├── trampolin.md
│   ├── breaking.md
│   ├── pilates.md
│   ├── yoga.md
│   └── salsa-cumbia.md
├── team/
│   ├── ernesto-morales.md
│   └── [instructor-name].md
├── testimonials/
│   ├── member-01.md
│   └── member-02.md
└── pages/
    ├── nosotros.md
    └── contacto.md
```

Each markdown file uses frontmatter for structured data:
```yaml
---
title: "Parkour"
slug: "parkour"
category: "discipline"
color: "purple"
priceRange: "$200-350 MXN/clase"
instructor: "TBD"
status: "active"
moonspotLink: "https://moonspotmx.com/disciplinas/parkour"
---
```

---

## Design Principles

1. **Movement in the UI** — The site celebrates physical movement; the interface should reflect this with smooth, playful animations that feel kinetic
2. **Dark canvas, bright energy** — Dark backgrounds (scenius-950) with vibrant accent colors that pop like neon lights in a training space
3. **Cards as windows** — Each card is a window into an experience (event, class, story). On hover, they come alive with glow and subtle motion
4. **Photography is king** — Real photos of real community members training, performing, laughing. Stock photos are strictly forbidden
5. **Mobile-first** — Most community members will access from phones. Touch targets, swipe gestures, and fast load times are non-negotiable
6. **Progressive disclosure** — Show the essence first, let curiosity drive deeper exploration
7. **Placeholder-ready** — Every section should look complete even with placeholder content. Gradient backgrounds, descriptive alt-text, and polished layouts that work without real images

---

## Page Priority & Sprint Plan

### Sprint 1: Foundation + Stability
- [ ] Scaffold Next.js 15 with pnpm, TypeScript, Tailwind CSS v4.1+
- [ ] Set up stability infrastructure (dev-stable.js, cleanup.js, logs/)
- [ ] Configure port range (3100-3200), .env.development
- [ ] Set up fonts (Inter, JetBrains Mono, Space Grotesk)
- [ ] Create shared layout (Nav, Footer, theme)
- [ ] Build animation primitives (FadeIn, SlideUp, Stagger, GlowCard)
- [ ] Homepage hero section redesigned for community focus
- [ ] Verify: build passes, all pages render, Lighthouse 90+

### Sprint 2: Community Core
- [ ] Homepage remaining sections (events preview, disciplines grid, community highlight)
- [ ] /comunidad page with events feed and gallery placeholders
- [ ] /disciplinas page with 7 visual cards (teaser for moonspotmx.com)
- [ ] Set up content/ directory with markdown files for each discipline

### Sprint 3: Events & Depth
- [ ] /eventos listing page with category filtering
- [ ] Event card layout with hardcoded upcoming events
- [ ] /nosotros with team profiles, mission, space zones, timeline

### Sprint 4: Integration & Polish
- [ ] /contacto with form + WhatsApp + map
- [ ] SEO optimization via next-seo (per-page metadata)
- [ ] Performance audit and optimization (Lighthouse 95+ target)
- [ ] Social media link integration
- [ ] Analytics setup (Vercel Analytics or Plausible)
- [ ] Final build verification against success criteria

---

## Content Roadmap

### Immediate (available now)
- Discipline descriptions and pricing from Drive documents
- Moon Spot zone descriptions from brand manual
- Team information (Ernesto as founder)
- Community survey data for testimonials/insights
- Scenius Lab AC legal and contact information

### Needed (to source)
- Professional photos of the space, classes, and community
- Video content from events and jams
- Instructor bios and headshots
- Event calendar data (upcoming schedule)
- Member testimonials (written or video)
- Course and certification program descriptions
- Live music event history and upcoming schedule

### Future content
- Blog posts about movement culture in CDMX
- Training tips and discipline guides
- Community achievement showcases
- Partner/sponsor acknowledgments
- Certification program landing pages
- moonspotmx.com cross-promotion content
