# PLAN.md — Roadmap and checklist

Mark items `[x]` as they are completed. Stop and report after every phase.

## Phase 0 — Hygiene and safety
- [ ] Create branch `redesign-v2`
- [ ] Untrack `.env`; keep `.env.example`; verify `.gitignore`
- [ ] Remove junk files (`dev-err.txt`, `dev-log.txt`, `preview-log.txt`, `preview-log2.txt`, `file.jpe`)
- [ ] Fix README typo; `npm run lint` and `npm run build` pass on a clean install

## Phase 1 — Foundation
- [ ] Install `react-router-dom`
- [ ] `src/styles/tokens.css` (colors, type scale, spacing, radii, shadows, motion durations/easings) per `DESIGN.md`
- [ ] Fonts loaded (see `DESIGN.md`), with fallbacks and `font-display: swap`
- [ ] Theme provider + toggle (light/dark, persisted, system default)
- [ ] App shell: router, `Layout`, `Nav`, `Footer`, skip link, 404 page
- [ ] Reuse existing: `data/`, `useMagnetic`, `useSmoothScroll`, `CustomCursor`, `Magnetic`, `ErrorBoundary`
- [ ] Empty placeholder pages for Home, Work, CaseStudy, About, Contact

## Phase 2 — Transitions
- [ ] `TransitionManager` with GSAP exit/enter animations
- [ ] Lenis reset and ScrollTrigger refresh on route change
- [ ] Reduced-motion path (simple fade)
- [ ] Loader on first visit only

## Phase 3 — Hero
- [ ] Parallax layered "desk objects" (mouse tilt via `gsap.quickTo`)
- [ ] Single lazy R3F object responding to cursor; static fallback for mobile / reduced motion
- [ ] Intro copy, status line "Open to full-stack roles", CTAs (View work, Download resume, Email)
- [ ] Touch behavior on mobile (gentle auto-float instead of mouse parallax)

## Phase 4 — Work
- [ ] Work list with hover preview that follows the cursor (disabled on touch)
- [ ] Case-study template (see `ARCHITECTURE.md`)
- [ ] Project order: RepoReady → English Sathi → KashiED → Syllabus Tracker → RestroOrder (as "Also built")
- [ ] Next/previous project navigation at the end of each case study

## Phase 5 — About and Contact
- [ ] About: story, skills (grouped), education, journey timeline (merge old sections)
- [ ] Contact: EmailJS form with validation and success/error states, `mailto:` fallback, LinkedIn
- [ ] Resume download button (`public/resume.pdf` already exists; link to it, never overwrite)

## Phase 6 — Command palette
- [ ] `K` / `Ctrl+K` + visible button; search pages, projects, actions
- [ ] Focus trap, arrow-key navigation, `Esc` to close, announced to screen readers

## Phase 7 — Polish
- [ ] Accessibility pass (keyboard, focus order, contrast, reduced motion)
- [ ] Performance pass (bundle analysis, image sizes, lazy loading, Lighthouse mobile 90+)
- [ ] SEO: title/description per route, OG image, favicon, `sitemap`/`robots`
- [ ] Cross-browser check (Chrome, Safari, Firefox) and real phone check
- [ ] Update README (features, stack, structure, screenshots, roadmap)
- [ ] Open PR `redesign-v2` → `main` and review the Vercel preview URL before merging
