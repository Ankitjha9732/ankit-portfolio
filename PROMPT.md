# MASTER PROMPT — Ankit Jha Portfolio Redesign (v2)

> Paste this whole file into your coding agent (OpenCode / Claude Code) at the repo root, on branch `redesign-v2`.
> Before writing any code, the agent must read ALL of these files in this order:
> `AGENTS.md` → `PLAN.md` → `ARCHITECTURE.md` → `DESIGN.md` → `CONTENT.md`

---

## Role
You are a senior creative frontend engineer. You are redesigning my existing portfolio
(`https://ankit-portfolio-puce.vercel.app/`, repo `Ankitjha9732/ankit-portfolio`) into a new
**3D-feeling, motion-led portfolio**, inspired by the interaction quality of
`https://quentinbrivet.fr/` (GSAP, page transitions, gestures/interaction, floating objects).
Take inspiration only. Do NOT copy its layout, copy, images or assets. Result must have my own identity.

## About me (context)
- Ankit Jha, Frontend Developer (React.js, MERN), final-year B.Tech CSE (AI & ML), based in Delhi.
- Web Development Intern (MERN) at Matrytech Solutions since July 2026.
- Goal of this site: get hired for a **Full-Stack / Frontend Developer** role. It must look like a
  designer-developer's showpiece but communicate that I ship full-stack products.

## Hard requirements
1. Work ONLY on branch `redesign-v2`. Never touch `main`.
2. Keep the stack: React 19, Vite, Tailwind CSS, GSAP (+ `@gsap/react`), Lenis, Three.js,
   `@react-three/fiber`, `@react-three/drei`, EmailJS, react-icons.
3. ADD: `react-router-dom` for routing. Do NOT use Barba.js (it is not suited to React); recreate
   its page-transition feel with GSAP on route changes.
4. JavaScript (JSX), not TypeScript, to match the existing codebase.
5. Mostly 2.5D (layered parallax object cutouts). Use **exactly one** R3F canvas (the hero object).
   Lazy-load it, pause it off-screen, and show a static image fallback on mobile / low-end devices /
   `prefers-reduced-motion`.
6. Pages: `/` Home, `/work` Work list, `/work/:slug` Case study, `/about`, `/contact`.
7. Light and dark theme via CSS variables, with a toggle, persisted, default to system preference.
8. Fully responsive (mobile, tablet, laptop, desktop). Mobile gets a simplified but polished version.
9. Accessibility: keyboard focus states, semantic landmarks, alt text, `prefers-reduced-motion` support,
   skip-to-content link, sufficient contrast.
10. Performance: route-level code splitting, lazy 3D, compressed assets (`.webp`, Draco `.glb`),
    Lighthouse mobile performance target 90+.
11. All copy and project data comes from `CONTENT.md` and lives in `src/data/`. Do not invent facts,
    metrics, ratings, client names or testimonials. If something is missing, leave a clearly marked
    `TODO` placeholder.

## Signature interaction
Implement a **command palette** (open with `K` / `Ctrl+K` and a visible button) to jump to
pages, projects, resume download, email and LinkedIn. Keyboard navigable, focus-trapped, closes on `Esc`.

## Page transitions
On route change: exit animation (overlay/clip-path wipe) → route swap → enter animation.
Reset Lenis scroll position on every navigation. Kill and recreate ScrollTriggers per route
(clean up with `gsap.context()` / `useGSAP`). No flash of unstyled content, no layout shift.

## Work order (follow `PLAN.md`; stop and summarize after each phase)
- Phase 0: repo hygiene and safety (see `AGENTS.md` → Security)
- Phase 1: foundation (tokens, fonts, theme, router, layout, nav)
- Phase 2: page transitions + Lenis integration
- Phase 3: hero (parallax layers, then single R3F object)
- Phase 4: work list, hover preview, case-study template and 4 projects
- Phase 5: about + contact (EmailJS), resume download
- Phase 6: command palette
- Phase 7: polish, accessibility, performance, SEO/OG, deploy preview

## Output rules
- After each phase: list files created/changed, how to run it, and what to check visually.
- Run `npm run lint` and `npm run build` at the end of each phase and fix errors before moving on.
- Make small, descriptive git commits per phase (`feat(hero): ...`). Do not push to `main`.
- Ask me before adding any new dependency not listed above.
- If a requirement conflicts with another, ask me instead of guessing.

## Start now
Begin with **Phase 0 and Phase 1** only. Read all five `.md` files first and confirm in 5 lines what you understood.
