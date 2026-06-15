# Hillside School Website

A modern, **fully responsive** React + TypeScript landing website for Hillside School, built with a mobile-first philosophy. Designed to look polished on everything from a 320 px phone up to a 4K ultrawide.

## Overview

Hillside School's web presence — responsive down to the smallest device, with thoughtful breakpoints, fluid type, and touch-friendly interactions across every page:

- **Home** — animated hero, value pillars, campus highlights
- **Admissions** — process timeline, requirements, FAQ accordion
- **Academics** — program cards, curriculum overview
- **About** — history, mission, leadership team
- **Contact** — adaptive form, location info, embedded map

## Built With

- **React 19** — concurrent rendering, view transitions
- **Vite 7** — instant HMR, optimized production builds
- **TypeScript** — strict mode, end-to-end type safety
- **Tailwind CSS** — utility-first, mobile-first responsive utilities
- **GSAP** — scroll-triggered, breakpoint-aware animations
- **Lenis** — smooth scroll with reduced-motion fallback
- **Lucide React** — crisp, tree-shakeable SVG icons
- **React Router DOM** — client-side routing with view transitions

## Responsive Design

### Philosophy

> **Mobile-first.** Every component is designed for the smallest screen first, then progressively enhanced for larger viewports. There is no desktop-only code path.

### Breakpoints

Defined in `tailwind.config.ts` and used consistently across the app:

| Token | Min-width | Typical devices            |
| ----- | --------- | -------------------------- |
| `sm`  | 640 px    | Large phones, small tablets in portrait |
| `md`  | 768 px    | Tablets in portrait        |
| `lg`  | 1024 px   | Tablets in landscape, small laptops |
| `xl`  | 1280 px   | Laptops, desktop monitors  |
| `2xl` | 1536 px   | Large desktop, ultrawide   |

Below `sm` we treat the layout as the **base** layer (no prefix). Every component ships a clean mobile layout by default.

### Fluid Typography

Headings and hero copy use `clamp()` to scale smoothly between breakpoints — no jarring jumps on resize:

```ts
// tailwind.config.ts
fontSize: {
  'display': 'clamp(2.25rem, 5vw + 1rem, 4.5rem)',
  'h1':      'clamp(1.875rem, 3.5vw + 0.75rem, 3rem)',
  'h2':      'clamp(1.5rem, 2.5vw + 0.5rem, 2.25rem)',
  'lead':    'clamp(1rem, 0.5vw + 0.875rem, 1.25rem)',
}
```

### Layout Patterns

| Component      | Mobile (base)         | `md`            | `lg+`                |
| -------------- | --------------------- | --------------- | -------------------- |
| **Navbar**     | Hamburger drawer      | Inline links    | Inline links + CTA   |
| **Hero**       | Stacked, full-width   | Stacked, 80%    | Two-column split     |
| **Feature grid** | 1 col               | 2 cols          | 3–4 cols             |
| **Leadership** | Single card, vertical | 2-up            | 3–4-up               |
| **Footer**     | Stacked columns       | 2-col grid      | 4-col grid + brand   |
| **Forms**      | Full-width inputs     | Constrained 640 | Two-column on `xl`   |
| **Tables**     | Card-stack on mobile  | Scrollable      | Full layout          |

### Touch & Interaction

- All interactive targets are at least **44 × 44 px** (`min-h-11 min-w-11`) on mobile.
- Hover-only effects are paired with focus-visible states for keyboard users.
- Swipe-friendly carousels use `touch-action: pan-y` and momentum scrolling.
- No horizontal scroll on any viewport ≥ 320 px wide.
- Sticky elements (header, CTA bar) use `safe-area-inset-*` for notched devices.

### Images & Media

- All images use `srcset` and `sizes` for the right resolution per breakpoint.
- Aspect ratios are pinned with `aspect-video`, `aspect-square`, etc. — no layout shift on load.
- SVGs are preferred for icons and illustrations (crisp at any DPR).
- Hero imagery falls back to a low-res gradient placeholder while the high-res loads (`blur-up` technique).

### Animations

GSAP timelines are wrapped in `matchMedia` so they only run on the viewports they were designed for:

```ts
gsap.matchMedia().add('(min-width: 768px)', () => {
  // desktop-only parallax / split-screen reveal
});
gsap.matchMedia().add('(max-width: 767px)', () => {
  // mobile-only fade-and-slide
});
```

`Lenis` smooth scroll is disabled when `prefers-reduced-motion: reduce` is set.

### Accessibility (paired with responsive)

- Semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`).
- Visible focus rings on all interactive elements.
- `prefers-reduced-motion` respected globally.
- Color contrast ≥ 4.5:1 for body text, 3:1 for large text.
- Skip-to-content link for keyboard users.

## Project Structure

```
.
├── app/
│   ├── public/             # Static assets, favicons, OG image
│   ├── src/
│   │   ├── components/     # Reusable UI (Navbar, Footer, Button, …)
│   │   ├── pages/          # Route-level components
│   │   ├── hooks/          # useMediaQuery, useReducedMotion, …
│   │   ├── styles/         # Tailwind entry, custom CSS
│   │   ├── lib/            # Helpers, animation presets
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── tailwind.config.ts
│   ├── postcss.config.js
│   └── vite.config.ts
├── images/                 # Top-level image assets
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js **20.x** or later
- npm **10.x** or later

### Install

```bash
npm install
```

### Develop

```bash
npm run dev
```

Vite will print a local URL. Open it in your browser, then test across viewports:

- **Chrome DevTools** → Toggle Device Toolbar (`Cmd/Ctrl + Shift + M`)
- **Responsively App** or **Polypane** for multi-viewport previews
- **Firefox** → Responsive Design Mode (`Cmd/Ctrl + Shift + M`)

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Available Scripts

| Script              | What it does                                      |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Start Vite dev server with HMR                    |
| `npm run start`     | Alias for `npm run dev`                           |
| `npm run build`     | Type-check (tsc) then produce the production bundle |
| `npm run preview`   | Serve the built `dist/` locally                   |
| `npm run lint`      | ESLint over the app source                        |

## Responsive Testing Checklist

Before shipping a change, walk through this on a real device or in DevTools:

- [ ] 320 px (iPhone SE) — no horizontal scroll, all text readable
- [ ] 375 px (iPhone 13/14) — primary baseline for mobile QA
- [ ] 414 px (iPhone Plus) — slightly larger phones
- [ ] 768 px (iPad portrait) — tablet layouts engage
- [ ] 1024 px (iPad landscape) — desktop nav appears
- [ ] 1280 px — full desktop layout
- [ ] 1536 px+ — large screens, content max-width engaged
- [ ] Landscape on mobile — no clipped CTAs, no overlapping nav
- [ ] Touch targets ≥ 44 px in Chrome's touch overlay

## Performance Budget

Responsive shouldn't mean slow. The target budgets:

- **LCP** ≤ 2.5 s on 4G mobile
- **CLS** ≤ 0.1
- **INP** ≤ 200 ms
- **JS bundle** ≤ 180 KB gzipped (entry chunk)
- **Hero image** ≤ 120 KB (AVIF/WebP with JPEG fallback)

## Contributing

PRs welcome. When adding a new component, please:

1. **Build mobile-first.** Default styles = smallest viewport.
2. **Add breakpoints upward** using `md:`, `lg:`, `xl:`.
3. **Test the full matrix** above before requesting review.
4. **Respect reduced motion** and the existing focus-ring pattern.
5. **Avoid horizontal overflow** at any width ≥ 320 px.

## License

No license file is included. Add one (e.g. MIT, Apache-2.0) before publishing this project as open source.
