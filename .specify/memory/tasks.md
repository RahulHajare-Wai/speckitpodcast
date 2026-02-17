# Tasks: Next.js Static Migration

**Input**: plan.md (implementation plan), constitution.md (requirements)  
**Prerequisites**: plan.md (required), constitution.md (required)

**Organization**: Tasks grouped by phase to enable independent implementation with checkpoints between phases.

## Format: `[ID] [P?] [Phase] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Phase]**: Which implementation phase this task belongs to
- All paths relative to repository root

---

## Phase 0: Setup & Configuration

**Purpose**: Initialize Next.js project and configure for static export

**⚠️ CRITICAL**: All Phase 0 tasks must complete before Phase 1 can begin

- [x] T001 Initialize Next.js 14+ project with `npx create-next-app@latest` in workspace root
- [x] T002 Configure TypeScript: verify tsconfig.json, enable strict mode
- [x] T003 [P] Create next.config.js with `output: 'export'` and essential optimizations
- [x] T004 [P] Set up project structure: `app/`, `public/`, `app/components/`, `app/data/`
- [x] T005 [P] Configure package.json scripts: `dev`, `build`, `start`, `lint`
- [x] T006 Remove Next.js server-specific features (API routes if created by default)
- [x] T007 Initialize Git integration and verify no conflicts with existing `.git/`

**Checkpoint**: ✓ Next.js project initialized and builds successfully to static output

---

## Phase 1: Content Migration & Data Setup

**Purpose**: Migrate episodes data and establish typed data layer

- [x] T008 [P] Create `app/data/episodes.ts` with TypeScript Episode interface (id, number, title, date, duration, description, imageUrl, audioUrl, tags)
- [x] T009 [P] Migrate 20 mocked episodes from `public/data/episodes.json` to `app/data/episodes.ts` as typed constants
- [x] T010 [P] Create utility function `getSortedEpisodes()` in `app/data/episodes.ts` (newest first)
- [x] T011 [P] Create utility function `getEpisodeById(id)` for episode detail lookups
- [x] T012 Create root layout component `app/layout.tsx` with:
  - [x] Header with navigation (Episodes, About, FAQ)
  - [x] Footer with copyright
  - [x] Semantic HTML structure
  - [x] Accessibility features (skip link, landmarks)

**Checkpoint**: ✓ Episode data is typed and accessible, root layout established

---

## Phase 2: Page Components & Routing

**Purpose**: Create all 5 main pages with static generation

- [x] T013 [P] Create `app/page.tsx` (home):
  - [x] Hero section with tagline
  - [x] Featured episode section (most recent)
  - [x] Latest episodes grid (6 episodes)
  - [x] Link to browse all episodes
- [x] T014 [P] Create `app/episodes/page.tsx`:
  - [x] "All Episodes" page header
  - [x] Display all 20 episodes in grid
  - [x] Link each to detail page with `?id=` query param or dynamic route
- [x] T015 [P] Create `app/episodes/[id]/page.tsx`:
  - [x] Episode detail view with title, date, duration
  - [x] Cover image display
  - [x] Description text
  - [x] Placeholder for future audio player
  - [x] Back link to episodes list
  - [x] Implement `generateStaticParams()` for all 20 episodes
- [x] T016 [P] Create `app/about/page.tsx`:
  - [x] About section with mission statement
  - [x] Contact information
  - [x] Semantic structure
- [x] T017 [P] Create `app/faq/page.tsx`:
  - [x] FAQ with expandable details elements
  - [x] At least 3 sample questions
  - [x] Semantic HTML (details/summary)

**Checkpoint**: ✓ All 5 pages render without errors, static generation works (27 pages generated)

---

## Phase 3: Component Library & Reusability

**Purpose**: Extract reusable components and establish patterns

- [x] T018 [P] Create `app/components/Header.tsx`:
  - [x] Logo/brand link to home
  - [x] Navigation menu with active state indicators
  - [x] Sticky positioning with backdrop blur
  - [x] Mobile-friendly (responsive nav)
- [x] T019 [P] Create `app/components/Footer.tsx`:
  - [x] Copyright notice
  - [x] Optional social links placeholder
- [x] T020 [P] Create `app/components/EpisodeCard.tsx`:
  - [x] Display episode in card format
  - [x] Show cover, title, date, duration, description
  - [x] Link to detail page
  - [x] Reusable props interface
- [x] T021 [P] Create `app/components/EpisodeDetail.tsx`:
  - [x] Display full episode information
  - [x] Image, metadata, description
  - [x] Optional audio player container
- [x] T022 [P] Create `app/components/Hero.tsx`:
  - [x] Landing page hero section
  - [x] Gradient background
  - [x] Call-to-action button
- [x] T023 Create `app/types/episode.ts` (extract shared types)

**Checkpoint**: ✓ Components are reusable and type-safe

---

## Phase 4: Styling & Mobile Responsiveness

**Purpose**: Implement mobile-first responsive design

- [x] T024 [P] Create `app/globals.css` with:
  - [x] CSS variables for theme (colors, spacing, shadows)
  - [x] Mobile-first base styles
  - [x] Typography system
  - [x] Responsive grid and flexbox utilities
- [x] T025 [P] Implement responsive breakpoints:
  - [x] 320px (mobile portrait)
  - [x] 768px (tablet)
  - [x] 1024px (desktop)
  - [x] 1920px (wide desktop)
- [x] T026 [P] Style core elements:
  - [x] Header with mobile nav collapse
  - [x] Hero section responsive layout
  - [x] Episode grid (1 col mobile → 3 col desktop)
  - [x] Footer responsive spacing
- [x] T027 [P] Implement dark theme colors:
  - [x] Background: navy/dark gray
  - [x] Accent: purple/cyan gradient
  - [x] Text: light gray/white
  - [x] Sufficient contrast (WCAG AA ≥ 4.5:1)
- [x] T028 [P] Add interactive states:
  - [x] Hover effects on links/buttons
  - [x] Focus indicators (keyboard navigation)
  - [x] Active page indicators
  - [x] Smooth transitions
- [x] T029 Test responsive design across viewport sizes (320px, 768px, 1920px)
- [x] T030 Verify touch targets ≥ 44px on mobile

**Checkpoint**: ✓ Site is mobile-first responsive and meets design requirements

---

## Phase 5: Accessibility & Semantic HTML

**Purpose**: Ensure WCAG 2.1 AA compliance

- [x] T031 [P] Audit HTML semantics:
  - [x] Use `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>` correctly
  - [x] Ensure proper heading hierarchy (h1, h2, etc.)
  - [x] Use semantic elements over divs where possible
- [x] T032 [P] Verify accessibility features:
  - [x] Skip-to-content link on all pages
  - [x] ARIA labels where necessary
  - [x] Proper label/input associations (future forms)
  - [x] `aria-current="page"` on active nav links
- [x] T033 [P] Image accessibility:
  - [x] Add descriptive alt text to all episode covers
  - [x] Set `aria-hidden="true"` on purely decorative images
  - [x] Ensure logo alt text is appropriate
- [ ] T034 [P] Color contrast verification:
  - [ ] Text ≥ 4.5:1 for normal text
  - [ ] ≥ 3:1 for large text (18px+)
  - [ ] Non-text contrast ≥ 3:1 for UI components
- [ ] T035 [P] Keyboard navigation testing:
  - [ ] Tab through all interactive elements
  - [ ] No keyboard traps
  - [ ] Links/buttons fully accessible without mouse
- [ ] T036 Test with accessibility tools (axe, WAVE, or Lighthouse)

**Checkpoint**: Site meets WCAG 2.1 AA accessibility standards

---

## Phase 6: SEO & Metadata

**Purpose**: Implement metadata, Open Graph, and sitemap

- [x] T037 [P] Add generateMetadata for home page (`app/page.tsx`):
  - [x] Unique title and description
  - [x] Open Graph tags (og:title, og:description, og:type, og:url, og:image)
  - [x] Twitter Card tags (optional)
  - [x] Canonical URL
- [x] T038 [P] Add generateMetadata for episodes list (`app/episodes/page.tsx`)
- [x] T039 [P] Add generateMetadata for episode detail (`app/episodes/[id]/page.tsx`):
  - [x] Dynamic title: `#[number] · [title]`
  - [x] Dynamic description from episode data
  - [x] Dynamic og:image (episode cover)
- [x] T040 [P] Add generateMetadata for about and FAQ pages
- [x] T041 Create `public/robots.txt`:
  - [x] Allow: /
  - [x] Point to sitemap.xml
- [x] T042 Create `public/sitemap.xml`:
  - [x] List home page
  - [x] List episodes list page
  - [x] List all 20 episode detail pages dynamically
  - [x] Include lastmod dates
- [x] T043 [P] Add favicon and manifest (optional):
  - [x] Migrate `assets/logo.svg` to `public/favicon.svg`
  - [x] Create `public/manifest.json` for PWA (optional)

**Checkpoint**: ✓ SEO metadata and discovery files in place

---

## Phase 7: Optimization & Performance

**Purpose**: Optimize for Lighthouse and fast loading

- [ ] T044 [P] Optimize images:
  - [ ] Use Next.js `next/image` for episode covers
  - [ ] Verify lazy loading and responsive srcset
  - [ ] Ensure SVG assets are minimal
- [ ] T045 [P] Optimize CSS:
  - [ ] Remove unused styles
  - [ ] Verify critical CSS inlined
  - [ ] Test CSS file size
- [ ] T046 [P] Optimize JavaScript:
  - [ ] Verify no console errors/warnings
  - [ ] Check bundle size (should be minimal for static export)
  - [ ] Lazy load non-critical scripts (if any)
- [ ] T047 Run Lighthouse audits:
  - [ ] Performance ≥ 90
  - [ ] Accessibility ≥ 90
  - [ ] Best Practices ≥ 90
  - [ ] SEO ≥ 90
- [ ] T048 Test on slow network (3G throttle):
  - [ ] Page loads within 3 seconds
  - [ ] Content is readable before all assets load
- [ ] T049 Verify cache headers (for future deployment):
  - [ ] Static files hashed and set to long cache
  - [ ] HTML files set to no-cache or short cache

**Checkpoint**: Site meets performance targets

---

## Phase 8: Build & Static Export

**Purpose**: Verify production build and static generation

- [x] T050 Run `npm run build`:
  - [x] All pages generate without errors
  - [x] Output directory (out/ or .next/out/) contains only static files
  - [x] No server runtime artifacts
- [x] T051 [P] Verify output structure:
  - [x] index.html at root
  - [x] episodes/index.html
  - [x] episodes/[id]/index.html for each episode
  - [x] about/index.html, faq/index.html
  - [x] Static assets in _next/
- [ ] T052 [P] Test static output locally:
  - [ ] Run `npx http-server out/` (or equivalent)
  - [ ] All pages load and function correctly
  - [ ] Links work with relative paths
  - [ ] Episode navigation works
- [ ] T053 [P] Verify no dynamic routes or API calls:
  - [ ] All content is pre-rendered
  - [ ] No server-side code executed at runtime
  - [ ] No environment variables required to run

**Checkpoint**: ✓ Static export structure verified (27 pages pre-rendered)

---

## Phase 9: Documentation & Migration

**Purpose**: Document changes and provide migration guide

- [ ] T054 Update `README.md`:
  - [ ] Installation instructions (npm install, node version)
  - [ ] Development workflow: `npm run dev`
  - [ ] Build & static export: `npm run build`
  - [ ] Project structure overview
  - [ ] Deployment instructions for common hosts (Vercel, Netlify, GitHub Pages)
- [ ] T055 [P] Create migration notes:
  - [ ] Document differences from old static site
  - [ ] Explain TypeScript types and component structure
  - [ ] Note how to add new episodes (update `app/data/episodes.ts`)
  - [ ] Link to constitution.md for requirements
- [ ] T056 [P] Update constitution.md version:
  - [ ] Bump version to 1.1.0
  - [ ] Add note: "Implemented with Next.js 14 static export"
- [ ] T057 [P] Create `.gitignore` entries:
  - [ ] Ignore `node_modules/`, `.next/`, `out/`, `.env`

**Checkpoint**: Documentation is comprehensive and up-to-date

---

## Phase 10: Final Testing & Launch

**Purpose**: Comprehensive testing before launch

- [ ] T058 [P] Cross-browser testing:
  - [ ] Chrome (latest)
  - [ ] Firefox (latest)
  - [ ] Safari (latest)
  - [ ] Mobile browsers (iOS Safari, Chrome)
- [ ] T059 [P] Functional testing:
  - [ ] All links work (internal and external)
  - [ ] All pages load without errors
  - [ ] No console errors or warnings
  - [ ] Episode detail page loads with correct data
  - [ ] Navigation works from all pages
- [ ] T060 [P] Mobile-specific testing:
  - [ ] Responsive layout at 320px, 375px, 768px
  - [ ] Touch interactions work
  - [ ] No horizontal scrolling
  - [ ] Forms/buttons easily tappable
- [ ] T061 [P] Accessibility testing:
  - [ ] Keyboard-only navigation
  - [ ] Screen reader testing (NVDA, JAWS, or VoiceOver)
  - [ ] No focus traps
- [ ] T062 Verify constitutional compliance:
  - [ ] All Core Principles met
  - [ ] All Acceptance Checklist items pass
  - [ ] Static-only output with no server requirements
- [ ] T063 [P] Performance validation (final):
  - [ ] Lighthouse ≥ 90 across all metrics
  - [ ] Load time < 3s on 3G
- [ ] T064 Prepare deployment:
  - [ ] Choose hosting platform (Vercel, Netlify, GitHub Pages)
  - [ ] Configure build settings
  - [ ] Set up domain/DNS (if needed)

**Checkpoint**: Ready for production deployment

---

## Success Criteria

✅ All phases complete and tested  
✅ Static export generates successfully  
✅ Lighthouse scores ≥ 90 (Performance, Accessibility, Best Practices, SEO)  
✅ WCAG 2.1 AA compliance verified  
✅ Mobile responsive (320px–1920px)  
✅ All constitutional requirements met  
✅ Zero runtime errors or console warnings  
✅ Documentation complete  
✅ Ready for deployment to static hosting

---

## Parallel Work Opportunities

The following can be worked on simultaneously after Phase 0 completes:
- **Phase 1**: Data setup (T008-T011) can be parallel with Phase 2 (page routing) start
- **Phase 3-5**: Component styling and accessibility can happen in parallel
- **Phase 6**: SEO metadata can start as soon as pages exist
- **Phase 10**: Testing can begin once Phase 4 styling is complete