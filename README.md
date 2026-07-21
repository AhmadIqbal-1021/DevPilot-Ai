# DevPilot AI — Marketing Landing Page (Week 1)

DevPilot AI is an AI-powered developer workspace: it discovers GitHub
repositories, analyzes them, generates documentation and insights, and lets
teams bookmark and collaborate around the code they depend on.

This repository currently ships **Week 1 only: the public marketing landing
page.** Everything is architected so Week 2+ (repository explorer, auth,
dashboard, AI features, analytics) can be added as new routes and features
without restructuring what's already here.

**Live demo:** _add your deployed URL here after deploying_
**Video walkthrough:** _add your LinkedIn video link here_

---

## Why this stack

| Concern | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router) + React 19** | Server Components by default keep the landing page's JS payload small (only the Navbar, theme toggle, and hero animation hydrate on the client); file-based routing gives every future module — `/dashboard`, `/repos/[slug]`, `/settings` — a predictable home without a router config to maintain. |
| Language | **TypeScript** | Every prop, token, and data shape is typed, which matters more as the codebase grows past a single page. |
| Styling | **Tailwind CSS v4** | Utility classes plus a small, explicit design-token layer (see below) beat hand-rolled CSS-in-JS for a marketing page that needs to move fast and stay consistent. |
| Animation | **Framer Motion** | Declarative, interruption-safe animations for the hero reveal and mobile menu, with `prefers-reduced-motion` respected globally. |
| Theming | **next-themes** | Class-based dark mode that matches our CSS-variable tokens, with no flash-of-wrong-theme on load. |
| Server state | **TanStack Query** | Added in Week 2 for the Repository Explorer — caching, request de-duping, and `keepPreviousData` for a filterable search UI without hand-rolling any of it. |
| Icons | **lucide-react** (+ 3 hand-rolled brand SVGs) | lucide-react v1 dropped brand/social marks, so GitHub/X/LinkedIn glyphs live in `components/ui/social-icons.tsx`. |

Deliberately **not** installed yet: authentication, a global store, forms,
tables, or charts. The product roadmap needs all of these from Week 2
onward, but installing a dependency before a feature needs it just adds
surface area to maintain. See `ARCHITECTURE.md` for how each will slot in.

## Project structure

Feature-based, not type-based — a folder tells you what part of the
product it belongs to, not just what kind of file it holds.

```
app/                      # Routes only (App Router).
  layout.tsx               # Fonts, metadata, ThemeProvider + QueryProvider composition
  page.tsx                 # Composes marketing sections for "/"
  repos/page.tsx           # Repository Explorer route (Week 2)
  globals.css               # Design tokens (CSS variables) + Tailwind import

components/
  ui/                      # Generic, reusable primitives — no feature knowledge.
    button.tsx  badge.tsx  container.tsx  section.tsx  social-icons.tsx
  layout/                  # Structural chrome shared by every page.
    navbar.tsx  footer.tsx  logo.tsx  theme-toggle.tsx

features/
  marketing/
    components/            # Sections + pieces used only on the landing page.
      hero.tsx  activity-graph.tsx  features.tsx  feature-card.tsx
      workflow.tsx  testimonial.tsx  cta-banner.tsx  logo-cloud.tsx
      index.ts              # Barrel export consumed by app/page.tsx
  repos/                   # Repository Explorer (Week 2)
    components/            # repo-explorer, repo-search-input, language-filter,
                            # repo-grid, repo-card, repo-grid-skeleton,
                            # repo-error-state, repo-empty-state
    hooks/use-repo-search.ts   # TanStack Query wrapper — the feature's data seam
    utils/format.ts          # languageColor(), formatCount()

hooks/                     # Cross-feature React hooks (useHasMounted, useDebouncedValue)
lib/                       # Framework-agnostic helpers (cn(), the fetch()-wrapping apiClient)
providers/                 # App-wide context providers (ThemeProvider, QueryProvider)
config/                    # Static config (site.ts: nav links, copy, URLs)
services/                  # API layer — github.ts wraps GitHub's public REST API
types/                     # Shared types — github.ts
utils/  constants/         # Reserved for Week 3+
```

**Rule of thumb used throughout:** `components/ui` never imports from
`features/*`, and a component never calls `fetch` directly — that
separation is what lets `services/` grow into a real API layer later
without touching any UI.

## Design system

All color, spacing, radius, and shadow values are CSS variables defined
once in `app/globals.css` and consumed everywhere via `var(--token-name)`
— there are no hard-coded hex codes or pixel magic numbers in component
files. Light and dark themes are two value sets for the same variable
names, toggled by a `.dark` class on `<html>` (via `next-themes`).

- **Color:** a cool near-black dark theme (not pure `#000`) with a violet
  accent (`--color-accent`) and a sparingly-used amber "signal" color for
  live/AI cues.
- **Type:** Geist for display headings, Inter for body copy, Geist Mono
  for anything code-adjacent (timestamps, repo names, the eyebrow
  labels) — reinforcing that this is a developer product.
- **Signature element:** the hero's `ActivityGraph` reinterprets GitHub's
  contribution calendar as an ambient, pulsing grid — the one deliberately
  memorable visual, kept quiet everywhere else on the page.

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run start     # serve the production build
npm run lint       # ESLint
```

Requires Node 18.18+ (Node 20+ recommended).

## Deploying

The project is a static-friendly Next.js app (the landing route has no
server-only data fetching yet), so any of these work with zero config:

- **Vercel (recommended):** `vercel` or connect the GitHub repo in the
  Vercel dashboard — auto-detects Next.js, no settings needed.
- **Netlify:** connect the repo; build command `npm run build`, and use
  the official Next.js Runtime plugin (added automatically when Netlify
  detects Next.js).

## Week 2 — Repository Explorer

Live at `/repos`. Search public GitHub repositories by name, description,
or topic, and narrow by language — backed by GitHub's public Search
Repositories API (no auth required, rate-limited to 10 requests/minute
per IP by GitHub).

- **Loading:** a skeleton grid matching the real card layout on first
  load; subsequent filter changes keep the previous results visible
  (dimmed via a live-region status) instead of re-showing a skeleton.
- **Error:** GitHub's rate limit / network failures / 5xx responses each
  map to a plain-language message with a "Try again" button — never a
  raw error or blank page.
- **Empty:** zero matches is treated as its own state, distinct from an
  error, with guidance to adjust the search or filter.
- **Search + filter:** a debounced text input (name/description/topic)
  combined with an independent language `<select>` — both drive the same
  TanStack Query key, so switching either refetches correctly.

## Roadmap

See `ARCHITECTURE.md` for the full extension plan. Week 3+ adds
authentication, a user dashboard, saved repositories (bookmarking),
analytics, AI-generated summaries, and team collaboration — each as its
own `features/<name>/` module behind the same `services/` + `hooks/` seam
this week established.
