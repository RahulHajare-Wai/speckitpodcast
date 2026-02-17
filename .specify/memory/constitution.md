# Podcast Site Constitution

## Core Principles

### I. Static-First
All content is served as static files (HTML, CSS, JS, images, fonts). No server-side rendering or runtime backends. Builds are deterministic; outputs are portable across hosts.

### II. Simplicity
Favor vanilla HTML5/CSS3/JS. Avoid heavy frameworks unless a clear, measurable need exists. Keep dependencies minimal and audited. Embrace YAGNI and small, composable files.

### III. Accessibility Baseline (NON-NEGOTIABLE)
Pages use semantic HTML, proper landmarks, visible focus states, alt text for images, sufficient color contrast, keyboard navigation, and a skip-to-content link. Basic forms are labeled and announce errors.

### IV. Performance Basics
Optimize assets (compressed images, SVG where possible). Defer or async non-critical JS, inline tiny critical CSS. Provide cache headers and hashed filenames for busting. Aim for Lighthouse performance ≥ 90 on a typical broadband device.

### V. Versioning & Assets
Use MAJOR.MINOR.PATCH for content/schema changes. Hash static asset filenames for cache-busting. Breaking URL changes require redirects or canonical updates.

## Additional Constraints

- Technology: HTML5, CSS3, and minimal JS. Optional lightweight static site generator (e.g., Eleventy/Astro) if it simplifies authoring; must produce static files in a `dist/` or `public/` directory.
- Structure: Provide `index.html` as entry point; common assets in `assets/` (images/fonts), site-wide styles in `styles/`, scripts in `scripts/`.
- Metadata: Each page includes `<title>`, meta description, Open Graph, and Twitter Card tags when applicable.
- Robots & Sitemap: Include `robots.txt` and `sitemap.xml` at the site root.
- Responsiveness: Mobile-first CSS; layouts adapt from 320px upwards.
- Internationalization (optional): If multiple languages are needed, use directory-based locales with canonical tags.

## Development Workflow

- Branching: `main` is protected; changes via PR.
- Quality Gates: PR must pass HTML/CSS validation, dead-link checks, accessibility scan (WCAG 2.1 AA essentials), and Lighthouse (performance ≥ 90, accessibility ≥ 90).
- Reviews: At least one reviewer approves before merge.
- Build & Deploy: Single command builds static output; deployment to static hosting (e.g., GitHub Pages/Netlify/Vercel). No secrets required at runtime.

## Acceptance Checklist

This checklist verifies the podcast site meets all constitutional requirements before launch.

### Site Structure & Pages ✓
- [ ] `index.html` landing page with featured episode and latest episodes list
- [ ] `episodes.html` with full episode listing
- [ ] `episode.html` detail view with episode info and (future) audio player
- [ ] `about.html` with show mission and contact info
- [ ] `faq.html` with common questions (expandable details)
- [ ] Navigation header present and consistent across all pages
- [ ] Footer with copyright notice on all pages

### Data & Content ✓
- [ ] `data/episodes.json` contains 20 mocked episodes with id, number, title, date, duration, description, imageUrl, audioUrl, tags
- [ ] Featured episode is the newest (highest id/date)
- [ ] Episode listing displays newest first
- [ ] All episodes render without errors

### Design & UX ✓
- [ ] Dark theme (navy/purple/cyan palette) applied site-wide
- [ ] Featured episode card on landing page is visually prominent
- [ ] Episode cards show cover art, title, date, duration, description
- [ ] Grid layout responsive on mobile (1 col), tablet (2 col), desktop (3+ col)
- [ ] Skip-to-content link present and keyboard-accessible
- [ ] Hover states and focus indicators visible on all interactive elements
- [ ] Links and buttons have sufficient contrast (WCAG AA)

### Accessibility ✓
- [ ] Semantic HTML: `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>` used correctly
- [ ] All images have descriptive alt text or aria-hidden if decorative
- [ ] Form labels associated with inputs (N/A for mocked data, future consideration)
- [ ] Keyboard navigation works without mouse
- [ ] Color not sole means of conveying information
- [ ] Sufficient color contrast: text ≥ 4.5:1, large text ≥ 3:1

### Performance ✓
- [ ] CSS inlined in `styles/styles.css`; single stylesheet loaded
- [ ] JS deferred in `main.js` to prevent blocking renders
- [ ] SVG used for logo and cover placeholders (no unnecessary rasters)
- [ ] No external dependencies or CDNs required
- [ ] Asset file size tracked and optimized

### SEO & Metadata ✓
- [ ] Each page has unique `<title>` tag
- [ ] Each page has meta description (80–160 chars)
- [ ] Open Graph tags present: og:title, og:description, og:type, og:url, og:image
- [ ] Canonical URLs set per page
- [ ] `robots.txt` allows crawling and points to sitemap
- [ ] `sitemap.xml` lists all public pages with lastmod dates

### Technical Quality ✓
- [ ] No console errors or warnings in browser DevTools
- [ ] All internal links work (no 404s)
- [ ] Episodes page links to individual episode pages with `?id=` query params
- [ ] Featured episode links to detail view
- [ ] Navigation links use relative paths for portability
- [ ] JSON data loads without CORS issues (served from same origin)

### Browser & Device Support ✓
- [ ] Works on Chrome, Firefox, Safari (latest 2 versions)
- [ ] Works on iOS Safari and Android Chrome
- [ ] Responsive at 320px (mobile), 768px (tablet), 1920px (desktop)
- [ ] Touch targets ≥ 44px on mobile
- [ ] Text readable without zoom on mobile

### Documentation & Deployment ✓
- [ ] `README.md` explains quick local serve command
- [ ] `README.md` notes mocked audio and deployment options
- [ ] Site structure documented in README
- [ ] Constitution version matches implementation (v1.0.0)

## Governance

This constitution supersedes other practices for the static site. Amendments require documentation, version bump, and an implementation/migration note in the PR. Reviewers verify compliance with Core Principles and Quality Gates via the Acceptance Checklist.

**Version**: 1.0.0 | **Ratified**: 2026-02-17 | **Last Amended**: 2026-02-17

This constitution supersedes other practices for the static site. Amendments require documentation, version bump, and an implementation/migration note in the PR. Reviewers verify compliance with Core Principles and Quality Gates.

**Version**: 1.0.0 | **Ratified**: 2026-02-17 | **Last Amended**: 2026-02-17
