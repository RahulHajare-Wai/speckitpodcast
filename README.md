# Modern Podcast — Static Site

A sleek, accessible, and fast static website for a modern podcast.

## Features
- Landing page with featured episode and latest episodes
- Episodes listing and per-episode detail pages
- About and FAQ pages
- Mocked data: `public/data/episodes.json` (no external feeds)
- Accessible, responsive, and performance-minded design

## Quick Start (Local)

```bash
# Option A: serve from project root (Python 3)
python3 -m http.server 8000 --directory public

# Option B: cd into public and serve
cd public
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser.

## Deploy
- Any static host works: GitHub Pages, Netlify, Vercel.
- Ensure the host uses `public/` as the web root.

## Structure
```
public/
  index.html
  episodes.html
  episode.html
  about.html
  faq.html
  data/episodes.json
  styles/styles.css
  scripts/main.js
  assets/logo.svg
  assets/cover-20.svg
  robots.txt
  sitemap.xml
```

## Notes
- Audio URLs are mocked (null). Pages handle missing audio gracefully.
- Update Open Graph images and metadata as branding evolves.
