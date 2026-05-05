# Nova — AI Image & Video Studio

A modern, Gen Z-friendly SaaS interface for an AI platform that generates
images and videos from text prompts. Built with **React (Vite) + Tailwind CSS
v4 + Framer Motion + React Router**.

## Highlights

- **Dark + light theme** — WCAG-safe tokens, persisted to `localStorage`, flash-free via inline boot script.
- **Gen-Z palette** — purple `#8B5CF6`, pink `#EC4899`, cyan `#06B6D4`, blue `#3B82F6` with `purple→pink`, `purple→cyan`, `blue→cyan` gradients used tastefully.
- **Framer Motion animations** — page transitions, staggered cards, hover lift + glow, animated tab pill, shimmer skeletons.
- **Reusable UI primitives** — `Button`, `Card`, `Badge`, `Input`, `Textarea`, `Select`, `Tabs`, `Modal`, `GradientOrbs`, `GeneratedArt`.
- **Fully offline** — generated artwork uses deterministic inline SVG gradients (no network calls, no broken images).

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero, live-typing prompt preview, feature grid, showcase, CTA. |
| `/generate` | Product canvas — tabs for **Image** and **Video** generation with prompt, style, aspect, variations, motion controls. Skeleton loaders + modal preview. |
| `/dashboard` | Sidebar nav, stat cards, grid/list views, filters for Images / Videos / Favorites. |
| `/features` | Alternating hero rows, animated data viz, secondary grid of 6 feature tiles. |
| `/pricing` | Free / Pro / Enterprise with monthly↔yearly toggle, comparison table, FAQ accordion. |
| `/contact` | Simple form with success state. |
| `/login`, `/signup` | Split-screen auth with testimonial on a visual side panel. |
| `/about` | Story, stats, values, team grid, hiring CTA. |
| `/privacy`, `/terms` | Legal shell with TOC. |
| `*` | Custom 404. |

## Folder structure

```
src/
├── App.jsx                     # Router + layout wiring
├── main.jsx
├── index.css                   # Tailwind v4 + design tokens + utilities
├── context/
│   └── ThemeContext.jsx        # Light/dark provider
├── lib/
│   ├── cn.js                   # class-name helper
│   └── mockData.js             # Placeholder creations, styles, resolutions
├── components/
│   ├── layout/
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Logo.jsx
│   │   └── ThemeToggle.jsx
│   └── ui/
│       ├── Button.jsx
│       ├── Card.jsx
│       ├── Badge.jsx
│       ├── Input.jsx           # Input, Textarea, Select, FieldLabel
│       ├── Tabs.jsx
│       ├── Modal.jsx
│       ├── GradientOrbs.jsx
│       ├── GeneratedArt.jsx    # SVG-based AI art mock
│       └── BrandIcons.jsx      # Twitter/GitHub/Instagram/YouTube (inline)
└── pages/
    ├── Home.jsx
    ├── Generate.jsx
    ├── Dashboard.jsx
    ├── Features.jsx
    ├── Pricing.jsx
    ├── Contact.jsx
    ├── Login.jsx
    ├── Signup.jsx
    ├── AuthShell.jsx           # Split-screen auth wrapper
    ├── About.jsx
    ├── Privacy.jsx
    ├── Terms.jsx
    ├── LegalShell.jsx          # Shared legal layout with TOC
    └── NotFound.jsx
```

## Design tokens

All colors flow through CSS custom properties so both themes flip instantly:

```css
/* Light defaults → overridden in html.dark */
--bg          #FAFAFA / #09090B
--surface     #FFFFFF / #121214
--text-primary #18181B / #F4F4F5
--text-secondary #52525B / #A1A1AA
--border      #E4E4E7 / #27272A
```

Gradient utilities (`.grad-purple-pink`, `.grad-purple-cyan`, `.grad-blue-cyan`, `.grad-aurora`), `.text-gradient`, `.glass`, `.glow-*`, `.grid-bg`, `.skeleton` and `.animate-pulse-ring` are all defined in `src/index.css`.

## Scripts

```bash
npm install       # first run
npm run dev       # Vite dev server
npm run build     # production build
npm run preview   # preview dist/
npm run lint      # ESLint
```

## Tech stack

- React 19
- Vite 8
- Tailwind CSS 4 (via `@tailwindcss/vite`, CSS-first config)
- Framer Motion 12
- React Router 7
- Lucide React (icons) + custom brand SVGs

## Branding

- Template branding and attribution by Tronzlabs
- Website: [tronzlabs.com](https://tronzlabs.com)
