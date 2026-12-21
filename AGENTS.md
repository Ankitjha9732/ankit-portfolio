# AGENTS.md — Project rules for the coding agent
(Also save a copy as `CLAUDE.md` if you use Claude Code.)

## Project
Personal portfolio of Ankit Jha. Repo: `Ankitjha9732/ankit-portfolio`. Deployed on Vercel
(every push to `main` auto-deploys; branches get preview URLs). Active branch: `redesign-v2`.

## Stack
React 19 · Vite · Tailwind CSS · GSAP + @gsap/react · Lenis · Three.js · @react-three/fiber · @react-three/drei ·
react-router-dom · EmailJS · react-icons. Language: JavaScript (JSX).

## Commands
- `npm install`
- `npm run dev` → http://localhost:5173
- `npm run lint`
- `npm run build && npm run preview`

## Security (Phase 0 — do first)
- `.env` is currently committed to the repo. Remove it from tracking: `git rm --cached .env`,
  confirm `.env` is in `.gitignore`, keep `.env.example` with placeholder values only.
- Tell me which keys were in it so I can rotate them (EmailJS etc.). Never print real key values in logs or chat.
- Delete junk files from the repo root: `dev-err.txt`, `dev-log.txt`, `preview-log.txt`, `preview-log2.txt`, `file.jpe`.
  Add `*.log` and `*-log*.txt` to `.gitignore`.
- Fix README typo "(One, Three.js)" → "(R3F, Three.js)".
- Never commit secrets. Read config only from `import.meta.env.VITE_*`.

## Code conventions
- Function components + hooks only. One component per file, PascalCase filenames; hooks start with `use`.
- Styling: Tailwind utilities for layout/spacing; design tokens as CSS variables in `src/styles/tokens.css`.
  No hard-coded hex colors in components, use tokens.
- Animations: GSAP inside `useGSAP` with a scope ref; always clean up. Never animate layout-thrashing
  properties; prefer `transform` and `opacity`.
- Respect `prefers-reduced-motion`: provide a reduced path for every animation (fade only or none).
- WebGL / 3D: max two WebGL contexts on the whole site — `DotGrid` + one R3F hero object, both lazy-loaded with `React.lazy` + `Suspense` and with fallbacks (static CSS dot pattern / static `.webp` fallback on mobile, reduced motion, or no WebGL). Pause off-screen, dispose geometries/materials on unmount, cap DPR (`dpr={[1, 1.5]}`).
- Data lives in `src/data/*.js`; components never hard-code project content.
- Images: `.webp`, explicit width/height, lazy-loaded below the fold, meaningful `alt`.
- Accessibility: semantic HTML, visible focus ring, labels on all inputs, ARIA only where needed.
- No `console.log` in committed code. No unused dependencies.

## Git rules
- Branch: `redesign-v2`. Never push to or merge into `main` without my approval.
- Conventional commits: `feat:`, `fix:`, `chore:`, `refactor:`, `style:`, `docs:`.
- One logical change per commit.

## Do / Don't
- DO ask before adding dependencies or changing the plan.
- DO keep content honest: only facts in `CONTENT.md`.
- DON'T copy layout, text or assets from quentinbrivet.fr or any other site.
- DON'T add features not in `PLAN.md`.
- DON'T leave `TODO` silently: list every TODO in the end-of-phase summary.
