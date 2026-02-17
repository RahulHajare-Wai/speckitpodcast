# Modern Podcast — Next.js Static Site

A modern, sleek podcast website built with Next.js 14+ and TypeScript, configured for static export. No server backend, no database—all episodes are embedded as mocked data.

## Features

✨ **Static-First**: Generates pure HTML/CSS/JS—deploys anywhere  
🎨 **Sleek Design**: Dark theme with purple/cyan gradient, fully responsive  
📱 **Mobile-Optimized**: Mobile-first responsive design (320px–1920px)  
♿ **Accessible**: WCAG 2.1 AA semantic HTML, keyboard navigation, alt text  
⚡ **Fast**: Pre-rendered pages, optimized assets, Lighthouse targets ≥ 90  
🎙️ **20 Episodes**: Mocked episode data, TypeScript-typed  
🔍 **SEO-Ready**: Per-page metadata, Open Graph, robots.txt, sitemap.xml

## Quick Start

### Prerequisites

- **Node.js** 18+ (check with `node --version`)
- **npm** (bundled with Node.js)

### Installation & Development

```bash
npm install                # Install dependencies
npm run dev               # Start dev server on localhost:3000
```

### Build & Static Export

```bash
npm run build             # Build → ./out/ (27 pages pre-rendered)
cd out && npx http-server # Test locally
```

## Pages

- `/` — Home (featured + latest 6 episodes)
- `/episodes` — All 20 episodes
- `/episodes/[id]` — Individual episode details (20 pre-rendered)
- `/about` — Mission & contact
- `/faq` — Expandable Q&A

## Key Files

- `app/data/episodes.ts` — 20 mocked episodes (TypeScript)
- `app/components/` — Header, Footer, EpisodeCard
- `app/globals.css` — Dark theme, mobile-first responsive
- `next.config.ts` — Static export config
- `public/robots.txt`, `sitemap.xml` — SEO files

## Accessibility

✓ Semantic HTML | ✓ WCAG AA contrast | ✓ Keyboard nav | ✓ Skip link | ✓ Alt text

## Deployment

**Vercel**: `git push` → auto-builds  
**Netlify**: `npm run build` → deploy `./out/`  
**GitHub Pages**: `npm run build` → push `./out/`  
**Any host**: Upload `./out/` folder

## Constitution Requirements

See `../.specify/memory/constitution.md`:
- Static-only (no server code)
- WCAG 2.1 AA accessible
- Lighthouse ≥ 90 performance
- Mobile-first responsive

---

**Ready?** `npm run dev` to start, `npm run build` to export!
