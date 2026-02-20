# Stitch Prompts — Scenius Lab AC Website

These prompts are designed for Google Stitch (via stitch-mcp) to generate UI screens that will be converted to Next.js React components. Each prompt follows the enhance-prompt skill pattern for optimal Stitch output.

---

## Screen 1: Homepage Hero

```
A dark-themed hero section for a community movement space in Mexico City.
Background: Deep purple (#070512) with subtle floating gradient orbs in purple and pink.
A faint grid pattern overlay for depth.

Top: Fixed navigation bar with glass-morphism effect (backdrop-blur), showing
"sceniuslab" logo on the left (scenius in white, lab in purple #8b5cf6).
Navigation links: Comunidad, Disciplinas, Eventos, Nosotros.
CTA button "Unete" in purple rounded-full pill.

Hero content (left-aligned, max-width 720px):
- Small caps purple mono label: "COMUNIDAD / CDMX"
- Large bold heading (60-80px): "El movimiento empieza aqui." with gradient text
  (purple to pink) on "movimiento"
- Subtitle in gray-400: "Scenius Lab es una comunidad de artes corporales y cultura
  del movimiento en la Ciudad de Mexico. Parkour, danza aerea, trampolin, breaking,
  yoga y mas. Ven a entrenar."
- Two buttons: "Explora Disciplinas" (white bg, dark text, rounded-full)
  and "Agenda tu Clase" (border white/20, rounded-full)

Below hero: 4 stat cards in a row — "7+ Disciplinas", "CDMX", "Todas las Edades", "400m2"

Style: Modern, minimal, dark mode. Inter font family. Rounded corners on everything.
Spacious layout with generous padding. Playful but professional.
```

---

## Screen 2: Events Section

```
A dark-themed events preview section for a community sports center website.
Background: #070512 with very subtle white/5 top border.

Section header (left-aligned):
- Purple mono small caps label: "PROXIMOS EVENTOS"
- Large bold heading: "No te pierdas nada"
- Gray-400 subtitle: "Jams, clases abiertas, talleres y noches de baile social."

Three event cards in a horizontal row (responsive to stack on mobile):
Each card has:
- A gradient-tinted image placeholder at top (16:9 ratio, rounded-t-2xl)
- Below: date badge (small, purple bg, white text, rounded-full)
- Event title in white bold
- Short description in gray-400
- A row of tags: category tag (colored per discipline) and "Abierto" or "Cupo limitado"
- Bottom: "Ver detalles" link in purple with arrow icon

One larger featured event card spanning full width below the three cards:
- Horizontal layout: image left (40%), content right
- Larger title, full description, instructor name, and "Reservar" CTA button

Color coding: Each event type uses its discipline color (parkour=purple, aerial=pink,
trampoline=cyan, breaking=amber).
Animation hint: Cards should have hover glow effect and slight scale-up.
```

---

## Screen 3: Disciplines Grid

```
A dark-themed disciplines/sports overview page for a movement academy.
Background: #070512.

Page header:
- Purple mono label: "DISCIPLINAS"
- Large heading: "Encuentra tu movimiento"
- Gray-400 subtitle: "Desde parkour hasta yoga. Cada disciplina es una forma
  diferente de expresion."

Grid of 7 discipline cards (3 columns desktop, 2 tablet, 1 mobile):
Each card is a vertical card with:
- A large icon area (colored background matching discipline: purple for parkour,
  pink for aerial dance, cyan for trampoline, amber for breaking, emerald for pilates,
  indigo for yoga, rose for salsa/cumbia)
- Discipline name in bold white
- 2-line description in gray-400
- "Desde $XXX MXN/clase" price indicator in small gray text
- Colored tag with discipline category
- "Ver horarios en Moon Spot" link in purple (links to moonspotmx.com — placeholder until built)
- Subtle border (white/5) with hover state (border-purple/30 + glow)

Card styling: bg-white/[0.03], rounded-2xl, p-8, smooth transitions.

NOTE: These discipline cards are teasers for sceniuslab.com. Full scheduling,
booking, and payment live on moonspotmx.com (separate commercial site, not yet built).
Each card's CTA links out to moonspotmx.com.

At bottom: A full-width banner CTA:
"No sabes cual elegir? Ven a una clase de prueba gratis."
With "Agenda tu Clase" button in white bg with dark text.
```

---

## Screen 4: Community Gallery

```
A dark-themed community gallery section for a sports and movement community.
Background: #070512.

Section header:
- Purple mono label: "COMUNIDAD"
- Large heading: "La familia Moon Spot"
- Subtitle in gray-400: "Movimiento, amistad y cultura. Esto es lo que pasa
  cuando la gente se junta a crear."

Masonry-style photo gallery with 8-12 placeholder images:
- Mix of sizes: some tall (portrait), some wide (landscape), some square
- Each image has a subtle dark overlay on hover revealing:
  - A caption or tag at bottom
  - The event or class it was from
- Rounded-xl corners on all images
- Gap of 4px between images

Below gallery: A testimonial carousel/slider showing:
- Large quote marks in purple
- Quote text in white, italic, text-xl
- Member name and discipline below in gray-400
- Dot navigation indicators

Bottom CTA: "Comparte tu historia" with link to community form

Overall feel: Authentic, warm, real people doing real things. Not polished
or corporate — candid, joyful, sweaty, creative.
```

---

## Screen 5: About / Nosotros

```
A dark-themed about page for Scenius Lab AC, a civil association running
a movement academy in Mexico City.
Background: #070512.

Two-column layout (text left, visual right):

Left column:
- Purple mono label: "NOSOTROS"
- Large heading: "Inteligencia colectiva a traves del movimiento"
- Body text in gray-400 explaining:
  "Scenius es la inteligencia colectiva que surge cuando personas creativas
  se reunen y se empujan mutuamente hacia un trabajo extraordinario.
  Eso es lo que cultivamos."
  "Somos una asociacion civil que construye comunidad a traves del deporte,
  las artes corporales y la cultura del movimiento en la Ciudad de Mexico."
- A "Conoce el equipo" button

Right column:
- A card with rounded-2xl, bg-white/[0.03], containing:
  - "Nuestra mision" section with 2030 BHAG
  - "El espacio" section with zone names (Centrifuga, Despegue, etc.)
  - "Valores" list: Comunidad, Creatividad, Excelencia, Colaboracion, Sostenibilidad
  - Each value has a small purple dot indicator

Below: Team section with circular avatar placeholders and fun titles
instead of corporate ones. Each person has name, fun title, and one-line bio.

Bottom: Timeline of key milestones in a horizontal scroll or vertical list
with dot connectors.
```

---

## Screen 6: Contact / Join

```
A dark-themed contact and "join the movement" page.
Background: #070512.

Centered layout:
- Purple mono label: "CONTACTO"
- Large heading: "El siguiente paso es tuyo"
- Subtitle: "Visitanos, escribenos o simplemente aparecete. La puerta siempre
  esta abierta."

Two columns:

Left: Contact form with dark inputs:
- Name field (bg-white/5, border-white/10, rounded-xl)
- Email field
- Phone/WhatsApp field
- "Que te interesa?" dropdown (Parkour, Danza, Trampolin, etc.)
- Message textarea
- "Enviar" button (purple bg, rounded-full)
- Below form: "O escribenos directo" with WhatsApp icon and phone number

Right: Information card with:
- Google Maps embed showing the location (dark map theme)
- Address: General Manuel Rincon 103, CDMX
- Hours of operation
- Social media icons (Instagram, TikTok, WhatsApp)
- Email: contact@sceniuslab.com

Footer with minimal design: copyright, social links, legal links.
```

---

## Usage Instructions

### With stitch-mcp CLI:
```bash
# Initialize Stitch MCP
npx @_davideast/stitch-mcp init

# Generate a screen from prompt
# (paste prompt into Stitch UI or use MCP tool)

# Export screen code
# Use get_screen_code tool to download HTML

# Build full site from Stitch project
# Use build_site to map all screens to routes
```

### With stitch-loop skill:
```bash
# Install the skill globally
npx skills add google-labs-code/stitch-skills --skill stitch-loop --global

# The agent will use SITE.md + DESIGN.md + these prompts to generate
# and assemble a complete multi-page website
```

### With enhance-prompt skill:
```bash
# Install
npx skills add google-labs-code/stitch-skills --skill enhance-prompt --global

# Feed raw ideas and the skill will optimize them for Stitch
```

### Converting Stitch output to Next.js:
1. Stitch generates HTML/CSS (Tailwind classes)
2. Extract the HTML from `queue/` directory
3. Convert to React TSX components with proper typing
4. Add Framer Motion animations per DESIGN.md specs
5. Wire into Next.js App Router pages
6. Replace placeholder content with real data
