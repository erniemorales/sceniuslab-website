# DESIGN.md — Scenius Lab AC Visual Design System

## Design Philosophy

The visual language of sceniuslab.com draws from three sources: the kinetic energy of urban movement sports, the cosmic/space theme of the Moon Spot brand (Spotnick, space soldiers, lunar zones), and the warmth of Mexican community culture. The result should feel like a premium streetwear brand crossed with a community center's welcoming bulletin board.

---

## Color Tokens

### Primary Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `bg-primary` | #070512 (scenius-950) | Page backgrounds, cards |
| `bg-elevated` | #0f0a1e (scenius-900) | Elevated surfaces, nav |
| `bg-surface` | rgba(255,255,255,0.03) | Card backgrounds |
| `border-subtle` | rgba(255,255,255,0.05) | Card borders, dividers |
| `border-hover` | rgba(139,92,246,0.3) | Interactive border on hover |
| `text-primary` | #ffffff | Headings, primary text |
| `text-secondary` | #9ca3af (gray-400) | Body text, descriptions |
| `text-muted` | #6b7280 (gray-500) | Labels, timestamps |
| `accent-brand` | #7c3aed (scenius-500) | Primary accent, CTAs |
| `accent-pink` | #ec4899 | Secondary accent, highlights |
| `accent-cyan` | #06b6d4 | Health/wellness category |
| `accent-emerald` | #10b981 | Success, infrastructure |
| `accent-amber` | #f59e0b | Warnings, creative services |

### Gradient Definitions
```css
/* Brand gradient — used for hero text and primary CTAs */
.gradient-brand {
  background: linear-gradient(135deg, #a78bfa 0%, #7c3aed 40%, #ec4899 100%);
}

/* Glow effect for cards */
.glow-brand {
  box-shadow: 0 0 40px rgba(124, 58, 237, 0.15);
}

/* Ambient orbs */
.orb-purple { background: rgba(109, 40, 217, 0.20); }
.orb-pink { background: rgba(236, 72, 153, 0.10); }
.orb-cyan { background: rgba(6, 182, 212, 0.10); }
```

---

## Typography Scale

```
Display:   text-5xl md:text-7xl  font-bold    leading-tight
H1:        text-4xl md:text-5xl  font-bold    leading-tight
H2:        text-3xl md:text-4xl  font-semibold
H3:        text-xl               font-semibold
Body:      text-base             font-normal  leading-relaxed  text-gray-400
Body-sm:   text-sm               font-normal  leading-relaxed  text-gray-400
Caption:   text-xs  font-mono    tracking-widest uppercase      text-scenius-400
Tag:       text-xs  font-mono    bg-accent/10  text-accent      px-3 py-1 rounded-full
```

---

## Component Library

### Card (Standard)
```
Container: bg-white/[0.03] border border-white/5 rounded-2xl p-8
Hover:     hover:border-scenius-500/30 transition-all duration-300
Glow:      hover:shadow-[0_0_40px_rgba(124,58,237,0.15)]
Icon box:  w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center
```

### Button Primary
```
bg-white text-scenius-900 font-semibold rounded-full px-8 py-3.5
hover:bg-gray-100 transition-all hover:shadow-lg hover:shadow-white/10
```

### Button Secondary
```
border border-white/20 text-white font-medium rounded-full px-8 py-3.5
hover:bg-white/5 transition-all
```

### Button Accent
```
bg-scenius-600 hover:bg-scenius-500 text-white font-medium rounded-full px-5 py-2
transition-all hover:shadow-lg hover:shadow-scenius-600/25
```

### Navigation
```
Fixed top, bg-scenius-950/80 backdrop-blur-xl border-b border-white/5
Logo: "scenius" (white) + "lab" (scenius-400)
Links: text-sm text-gray-400 hover:text-white transition-colors
```

---

## Animation Specifications

### Scroll Reveal (FadeIn)
```typescript
const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};
// Use IntersectionObserver with threshold: 0.1, rootMargin: "0px 0px -50px 0px"
```

### Stagger Children
```typescript
const staggerContainer = {
  visible: {
    transition: { staggerChildren: 0.1 }
  }
};
```

### Float Animation (Ambient Orbs)
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}
.float { animation: float 6s ease-in-out infinite; }
.float-delay { animation: float 6s ease-in-out 2s infinite; }
.float-delay-2 { animation: float 6s ease-in-out 4s infinite; }
```

### Card Hover
```typescript
whileHover={{ scale: 1.02 }}
transition={{ type: "spring", stiffness: 300, damping: 20 }}
```

### Page Transition
```typescript
const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3 }
};
```

---

## Responsive Breakpoints

```
sm:  640px   — Small phones landscape
md:  768px   — Tablets
lg:  1024px  — Laptops
xl:  1280px  — Desktops
2xl: 1536px  — Large screens
```

### Layout Rules
- Max content width: `max-w-6xl` (1152px)
- Horizontal padding: `px-6` (mobile) to `px-8` (desktop)
- Section vertical spacing: `py-24`
- Card grids: 1 col mobile, 2 col tablet, 3 col desktop
- Hero: Full viewport height on desktop, auto on mobile

---

## Discipline Category Colors

Each discipline at Moon Spot has an associated accent color for visual distinction:

| Discipline | Color | Token |
|-----------|-------|-------|
| Parkour | scenius-400 (#8b5cf6) | Purple |
| Danza Aerea | pink-400 (#f472b6) | Pink |
| Trampolin | cyan-400 (#22d3ee) | Cyan |
| Breaking | amber-400 (#fbbf24) | Amber |
| Pilates | emerald-400 (#34d399) | Emerald |
| Yoga | indigo-400 (#818cf8) | Indigo |
| Salsa/Cumbia | rose-400 (#fb7185) | Rose |

---

## Image Guidelines

- **Format:** WebP preferred, fallback to JPG. PNG only for graphics with transparency
- **Aspect ratios:** 16:9 for hero/banner, 4:3 for cards, 1:1 for avatars/instructors
- **Treatment:** Slight dark overlay on hero images for text readability
- **Style:** Authentic, candid community moments preferred over posed shots
- **Placeholder:** Use gradient blur placeholders during loading (next/image blur)
- **NO stock photos** — Only real content from the Scenius Lab / Moon Spot community
