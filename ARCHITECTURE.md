# Architecture

Living document — updated whenever a module is added. This entry covers
**Week 1: Marketing Landing Page** only.

## 1. Folder structure (current state)

```
app/                        Routes (App Router)
├─ layout.tsx                Root layout: fonts, metadata, ThemeProvider
├─ page.tsx                  "/" — composes marketing sections
└─ globals.css                Design tokens + Tailwind entry point

components/ui/               Generic primitives, zero feature knowledge
├─ button.tsx                 cva-based variant button (primary/secondary/ghost/link)
├─ badge.tsx                  Pill badge (neutral/accent/signal)
├─ container.tsx              Max-width + gutter wrapper
├─ section.tsx                 Vertical rhythm + SectionHeader
└─ social-icons.tsx           GitHub/X/LinkedIn SVGs (lucide-react v1 dropped these)

components/layout/           Structural chrome shared by every route
├─ navbar.tsx                 Sticky nav, mobile disclosure menu
├─ footer.tsx                  Link columns + social row
├─ logo.tsx                    Brand mark
└─ theme-toggle.tsx           Light/dark switch (next-themes)

features/marketing/components/  Landing-page-only sections
├─ hero.tsx                    Headline + CTA + ActivityGraph showcase
├─ activity-graph.tsx          Signature visual (see below)
├─ logo-cloud.tsx               Social-proof strip
├─ features.tsx / feature-card.tsx   Bento grid
├─ workflow.tsx                 3-step "how it works"
├─ testimonial.tsx              Quote block
├─ cta-banner.tsx                Closing CTA
└─ index.ts                      Barrel export

hooks/use-has-mounted.ts      useSyncExternalStore-based SSR-safe mount check
lib/utils.ts                  cn() — clsx + tailwind-merge
providers/theme-provider.tsx  next-themes wrapper
config/site.ts                Nav links, copy, external URLs

types/  utils/  constants/  services/   Present but empty — reserved (see §4)
```

## 2. Data flow (Week 1)

There is no server or client data-fetching yet — the landing page is
fully static content compiled at build time (`next build` prerenders `/`
as static HTML). The only client-side state is:

- **Theme** (`next-themes`, persisted to `localStorage`, read via
  `useTheme()` in `ThemeToggle`).
- **Mobile menu open/closed** (local `useState` in `Navbar`).

## 3. Component hierarchy

```
RootLayout (app/layout.tsx)
└─ ThemeProvider
   └─ Home (app/page.tsx)
      ├─ Navbar
      │  ├─ Logo
      │  ├─ ThemeToggle
      │  └─ (mobile) disclosure menu — Framer Motion height animation
      ├─ main
      │  ├─ Hero → ActivityGraph
      │  ├─ LogoCloud
      │  ├─ Features → FeatureCard × 6
      │  ├─ Workflow
      │  ├─ Testimonial
      │  └─ CtaBanner
      └─ Footer
```

## 4. State management (as adopted, not yet all installed)

| Layer | Tool | Status |
|---|---|---|
| Local UI state | React `useState`/`useSyncExternalStore` | ✅ in use (menu, theme mount-guard) |
| Global client state | Zustand | Not installed — first real need arrives with Week 2 filters/bookmark state |
| Server state | TanStack Query | Not installed — first real need arrives with Week 2's GitHub API calls |

Per the Rule of Three / no-premature-abstraction principle, Zustand and
TanStack Query are intentionally **not** dependencies yet.

## 5. API architecture (planned seam, not yet implemented)

No network calls exist in Week 1. The seam is prepared as:

```
UI component → hook (features/<x>/hooks) → service (services/<x>Service.ts) → API client (lib/api-client.ts)
```

UI components must never call `fetch` directly. When Week 2 adds the
Repository Explorer, `services/github.ts` will wrap the public GitHub
REST API behind a small typed interface so a future AI-provider swap
(e.g. adding a documentation-generation provider) only touches the
service layer, never the components that render results.

## 6. Design tokens

Defined once in `app/globals.css`:

- Color: `--color-bg`, `--color-surface`, `--color-border`,
  `--color-text-{primary,secondary,muted}`, `--color-accent{,-hover,-soft}`,
  `--color-signal{,-soft}`, `--color-success`, `--color-danger` — each has a
  light-theme value on `:root` and a dark-theme override on `.dark`.
- Radius: `--radius-{sm,md,lg,xl,full}`
- Spacing: `--space-{1..32}` (4px base scale)
- Shadow: `--shadow-{sm,md,lg,glow}`
- Motion: `--ease-premium`, `--duration-{fast,base,slow}`

Tailwind v4's `@theme inline` block maps these into utility classes
(`bg-[var(--color-surface)]`, etc.) so there is one authoring surface, not
two competing systems.

## 7. Future extension points

- **Week 2 — Repository Explorer:** new `app/repos/page.tsx` route;
  `features/repos/{components,hooks}`; `services/github.ts`; introduces
  TanStack Query for server state and Zustand for search/filter UI state.
  Reuses `Button`, `Container`, `Section`, `Badge` as-is.
- **Auth:** architecture is prepared (see `Navbar`'s isolated CTA slot) but
  intentionally unimplemented until requested. Will add `app/(auth)/`
  route group + `providers/session-provider.tsx`.
- **Dashboard / Bookmarks / Analytics / AI Summaries / Settings /
  Reports:** each becomes its own `features/<name>/` module plus an
  `app/(dashboard)/<name>/page.tsx` route, composed from the same
  `components/ui` primitives already built.

## 8. Known trade-offs accepted in Week 1

- Testimonial and logo-cloud content are placeholder/illustrative copy
  (clearly labeled as such) since no real customers exist yet — swap for
  real quotes and logos once available.
- `types/`, `utils/`, `constants/`, and `services/` folders were scaffolded
  ahead of use so Week 2 didn't require creating new top-level folders;
  `types/` and `services/` are now populated (see §9).

## 9. Week 2 — Repository Explorer (added)

Adds the first real feature module and the first live network calls in
the project.

### New/changed files
```
app/repos/page.tsx                         Route — reuses Navbar/Footer/Container/Section

types/github.ts                            GithubRepo + raw GitHub response types
lib/api-client.ts                          Single fetch() chokepoint; ApiError with a `kind`
                                            (network/rate_limited/not_found/server/unknown)
services/github.ts                         searchRepositories() — maps raw → GithubRepo,
                                            builds query qualifiers (bare term, language:X)

hooks/use-debounced-value.ts               Generic debounce hook (not GitHub-specific)
providers/query-provider.tsx               QueryClientProvider, composed in app/layout.tsx

features/repos/
  hooks/use-repo-search.ts                  useQuery wrapper: owns query/language state,
                                             debounces the query, exposes a UI-friendly
                                             {status, isInitialLoad, isRefetching, error, retry}
  components/
    repo-explorer.tsx                        Composes filters + status-driven rendering
    repo-search-input.tsx                    Text filter
    language-filter.tsx                      Second filter (native select)
    repo-grid.tsx / repo-card.tsx             Results
    repo-grid-skeleton.tsx                   Loading state (matches RepoCard's exact layout)
    repo-error-state.tsx                     Error state — friendly message + retry button
    repo-empty-state.tsx                     Empty state — zero results is not an error
  utils/format.ts                            languageColor(), formatCount()

config/site.ts                             navLinks now includes a real route ("/repos")
components/layout/navbar.tsx               Links switched from <a> to next/link
next.config.ts                             remotePatterns allows avatars.githubusercontent.com
```

### Data flow
```
RepoExplorer (client)
  → useRepoSearch()
      debounces `query` (400ms), combines with `language`
      → TanStack Query useQuery({ queryKey: ["repos","search",query,language], queryFn })
          → services/github.searchRepositories()
              → lib/api-client.get()
                  → fetch (GitHub REST API — unauthenticated, public)
```
`placeholderData: keepPreviousData` keeps the last successful grid on
screen (dimmed via `isRefetching`, not replaced by a skeleton) while a
new filter combination loads — only the very first request shows the
full skeleton grid.

### Four states, one component
`RepoExplorer` is the single place that switches on state: **loading**
(skeleton grid, first request only) → **error** (friendly message
mapped from `ApiError.kind`, retry button) → **empty** (zero results is
explicitly not an error) → **success** (grid). The page is never blank.

### State management (updated)
TanStack Query is now installed and owns all server state for this
feature — the "Not installed" line from §4 is resolved. Zustand remains
unused; filter state still lives in one hook/component tree, so there's
still no cross-tree state to justify it yet.

### Decision log
- **TanStack Query over hand-rolled fetching:** request de-duping,
  caching (`staleTime: 60s`), and `keepPreviousData` come for free and
  are exactly what a filterable search UI needs. Trade-off: one more
  dependency, justified because this is the first of several server-state
  features on the roadmap (bookmarks, analytics, AI summaries all need
  the same pattern).
- **Language as a `language:` query qualifier, not a client-side
  filter:** filtering server-side means result counts and pagination
  stay accurate; filtering the already-fetched page client-side would
  silently shrink result sets in confusing ways.
- **lucide-react's `ChevronDown`/`SearchX`/`AlertTriangle` used directly**
  (unlike the brand icons) since those weren't affected by the v1
  brand-icon removal — confirmed by import, not assumed.

### Future extension points
- Bookmarking: an action slot on `RepoCard` writes to a future Zustand
  store; the query layer doesn't change.
- Pagination/infinite scroll: `useInfiniteQuery` replaces `useQuery` in
  `use-repo-search.ts` only — `RepoExplorer`'s render logic is unaffected.
- AI summaries: a new `services/ai.ts` behind the same
  `apiClient.get`/`post` seam, provider-agnostic per the project's core rules.

