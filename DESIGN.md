# Design Brief — ZeroWaste Connect

**Purpose:** Smart food redistribution platform connecting donors and requesters to reduce waste and build community.

**Tone:** Optimistic, action-oriented, community-first. Social good should feel achievable and warm, not bureaucratic.

**Differentiation:** Emerald green primary (not generic blue/teal), glassmorphism reserved for auth pages, card-based dashboard, soft rounded corners, Figtree + DM Sans typography pairing.

## Palette

| Token | Light OKLCH | Dark OKLCH | Usage |
|-------|-------------|-----------|-------|
| primary | 0.58 0.15 163 | 0.68 0.18 165 | Donation actions, CTAs, accents |
| secondary | 0.92 0.02 280 | 0.22 0.02 240 | Card backgrounds, subtle fills |
| accent | 0.58 0.15 163 | 0.68 0.18 165 | Highlights, hover states |
| destructive | 0.55 0.22 25 | 0.65 0.19 22 | Alerts, warnings |
| background | 0.975 0.01 280 | 0.12 0.02 240 | Page backgrounds |
| card | 1.0 0 0 | 0.18 0.02 240 | Card containers, elevated surfaces |
| border | 0.88 0.02 280 | 0.28 0.02 240 | Dividers, input borders |

## Typography

| Tier | Font | Weight | Usage |
|------|------|--------|-------|
| Display | Figtree | 600–700 | Page titles, hero text, section headers |
| Body | DM Sans | 400–500 | Page copy, card text, form labels |
| Mono | Geist Mono | 400 | Stats, tracking IDs, code blocks |

## Structural Zones

| Zone | Treatment | Usage |
|------|-----------|-------|
| Header/Nav | Solid white card (light), elevated shadows | Top navigation, logo, user menu |
| Hero | Gradient background `from-emerald-50 via-blue-50 to-green-50` | Homepage hero section |
| Content | `bg-background` with `bg-card` containers | Main page layouts, card grids |
| Dashboard | Card-based grid, 4 equal columns (responsive) | Dashboard navigation grid |
| Auth Pages | Glassmorphic cards: `bg-white/30 backdrop-blur-md border border-white/20` | Login, signup forms |
| Footer | `bg-muted/40 border-t` | Minimal footer navigation |

## Component Patterns

- **Buttons:** Primary (emerald, full), Outline (border + text)
- **Cards:** Shadow elevation with `hover:scale-105` lift effect, `transition-smooth`
- **Forms:** Clean labels, emerald focus rings, clear error states (destructive red)
- **Navigation:** Underline active state, no sidebar (top nav only)

## Motion & Interactions

- **Transitions:** Default 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- **Hover:** Card scale +5%, shadow elevate, color opacity +10%
- **Load animations:** Fade-in (opacity 0→1), slide-up (translateY +8px)
- **No bouncing or whimsical effects** — restrained, professional movement

## Constraints

- No dark mode toggle (light theme only for launch)
- Emerald green (#10b981 equiv, OKLCH 0.58 0.15 163) on every page
- Glassmorphism ONLY on auth pages; avoid on dashboard/content
- Maximum 2 font families (Figtree + DM Sans)
- Responsive breakpoints: mobile (320px), tablet (640px), desktop (1024px)

## Signature Detail

Glassmorphic auth cards with subtle gradient background — creates moment of delight during login/signup while keeping main app clean and action-focused. Emerald accent reserves visual intensity for donation/request CTAs.

## Responsive Design

- Mobile-first: cards stack vertically, single-column layouts
- Tablet (640px): 2-column card grids
- Desktop (1024px+): 4-column dashboard grid, max-width 1200px container
