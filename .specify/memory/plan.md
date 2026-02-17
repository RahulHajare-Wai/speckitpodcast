# Implementation Plan: Next.js Migration

**Branch**: `nextjs-static-migration` | **Date**: 2026-02-17 | **Spec**: Constitution-based migration
**Input**: Existing static site in `public/` + Next.js static export requirements

## Summary

Migrate the existing static podcast site to Next.js 14+ with static export configuration, maintaining all functionality while adding TypeScript, improved developer experience, and optimized mobile responsiveness. No databases or server-side features—episodes remain as embedded JSON data.

## Technical Context

**Language/Version**: TypeScript 5.x, Next.js 14+ with App Router  
**Primary Dependencies**: React 18, Next.js (static export), TypeScript  
**Storage**: Embedded JSON data (no external databases or APIs)  
**Testing**: Built-in Next.js dev tools, manual testing across devices  
**Target Platform**: Static hosting (Vercel, Netlify, GitHub Pages)  
**Project Type**: Static web application  
**Performance Goals**: Lighthouse scores ≥ 90, <3s load time on 3G, optimal mobile UX  
**Constraints**: Static export only, no server-side code, maintain current accessibility standards  
**Scale/Scope**: 5 pages, 20 episodes, mobile-first responsive design

## Constitution Check

*GATE: Must pass before implementation. All constitutional requirements maintained.*

✅ **Static-First**: Next.js static export generates only HTML/CSS/JS files  
✅ **Simplicity**: TypeScript + Next.js are established, minimal additional dependencies  
✅ **Accessibility Baseline**: All semantic HTML, WCAG AA standards maintained  
✅ **Performance Basics**: Next.js optimization + manual asset optimization  
✅ **Versioning & Assets**: Next.js handles asset hashing automatically

## Project Structure

### Documentation
```text
.specify/memory/
├── constitution.md      # Existing constitutional requirements
└── plan.md             # This file
```

### Source Code (Next.js structure)
```text
package.json            # Dependencies, scripts
next.config.js          # Static export configuration
tsconfig.json           # TypeScript configuration
app/
├── layout.tsx          # Root layout with navigation
├── page.tsx            # Home page (featured episode)
├── episodes/
│   ├── page.tsx        # Episodes listing
│   └── [id]/
│       └── page.tsx    # Episode detail page
├── about/
│   └── page.tsx        # About page
├── faq/
│   └── page.tsx        # FAQ page
├── globals.css         # Global styles (migrated + responsive)
├── components/
│   ├── Header.tsx      # Navigation component
│   ├── Footer.tsx      # Footer component
│   ├── EpisodeCard.tsx # Episode display component
│   └── ...
└── data/
    └── episodes.ts     # Typed episode data (migrated from JSON)
public/
├── assets/             # Static assets (logo, covers)
├── robots.txt          # SEO files
└── sitemap.xml
out/                    # Generated static files (after build)
```

## Implementation Phases

### Phase 0: Setup & Configuration
**Duration**: ~30 minutes  
**Deliverables**: Next.js project initialized, static export configured

- [ ] Initialize Next.js project with TypeScript
- [ ] Configure `next.config.js` for static export
- [ ] Set up basic project structure
- [ ] Test static build generation

### Phase 1: Content Migration
**Duration**: ~45 minutes  
**Deliverables**: All existing pages recreated, episodes data typed

- [ ] Create TypeScript interfaces for episode data
- [ ] Migrate episodes.json to typed episodes.ts
- [ ] Create page components for all routes
- [ ] Implement basic responsive layout structure

### Phase 2: Styling & Mobile Optimization
**Duration**: ~60 minutes  
**Deliverables**: Mobile-first responsive design, accessibility maintained

- [ ] Migrate and optimize CSS for Next.js
- [ ] Implement mobile-first responsive grid
- [ ] Test across viewport sizes (320px-1920px)
- [ ] Verify accessibility standards

### Phase 3: Components & Functionality
**Duration**: ~45 minutes  
**Deliverables**: Interactive episode browsing, TypeScript safety

- [ ] Build reusable React components
- [ ] Implement episode listing and detail views
- [ ] Add proper TypeScript typing throughout
- [ ] Test all navigation and interactions

### Phase 4: SEO & Optimization
**Duration**: ~30 minutes  
**Deliverables**: Metadata, performance optimization, documentation

- [ ] Add generateMetadata for all pages
- [ ] Verify robots.txt and sitemap generation
- [ ] Run Lighthouse audits and optimize
- [ ] Update documentation for Next.js workflow

## Success Criteria

- [ ] All 5 pages render correctly in static export
- [ ] Episodes data loads and displays properly
- [ ] Mobile responsive design works 320px-1920px
- [ ] Lighthouse scores: Performance ≥ 90, Accessibility ≥ 90
- [ ] No runtime JavaScript errors
- [ ] Static export deployable to any hosting provider
- [ ] Development workflow documented in README
- [ ] Constitutional requirements maintained

## Migration Strategy

1. **Parallel Development**: Keep existing `public/` folder until migration complete
2. **Incremental Testing**: Test each phase independently
3. **Fallback Plan**: Existing static site remains functional if migration issues arise
4. **Asset Reuse**: Reuse existing SVG assets, episode data structure
5. **Deploy Test**: Verify static export works on intended hosting platform

**Risk Mitigation**: Constitutional compliance verified at each phase to ensure no regression in accessibility, performance, or maintainability.