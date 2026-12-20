# DESIGN.md — Visual and motion system

## Concept
"A desk of objects." Each project is a physical object on a desk; the site reacts to cursor and scroll.
Confident, calm, editorial. One strong idea per screen. Motion guides attention and never blocks content.

## Principles
1. Content first: text is always readable before motion finishes.
2. One signature moment per page.
3. Consistency: same easing, durations and spacing everywhere (tokens).
4. Original identity: inspired by the reference's interaction quality, not its look.

## Color tokens (starting point, agent may tune but must keep contrast >= 4.5:1 for text)
| Token | Light | Dark |
|---|---|---|
| `--bg` | #F6F4EF | #0E0E10 |
| `--surface` | #FFFFFF | #17171A |
| `--text` | #121214 | #F2F1EE |
| `--text-muted` | #5E5E66 | #A3A3AD |
| `--border` | #E3E0D8 | #2A2A30 |
| `--accent` | #3E5BFF | #7C8CFF |
Use only tokens in components. Theme switch crossfades over 250 ms.

## Typography
- Display / headings (`--font-display`): **Space Grotesk** (weights 500, 700), fallback `system-ui, -apple-system, sans-serif`.
- Body / UI (`--font-body`): **Inter** (weights 400, 500, 600), fallback `system-ui, -apple-system, sans-serif`.
- Mono (`--font-mono`, labels, tags): **JetBrains Mono** (weights 400, 500), fallback `ui-monospace, monospace`.
- Fluid scale with `clamp()`: hero 56–140px, h1 40–88px, h2 28–48px, body 16–18px, label 12–13px.
- Self-hosted via `@fontsource` with `font-display: swap`; max 3 font families.

## Layout
- 12-column grid, max width 1440px, generous side padding (`clamp(16px, 4vw, 64px)`).
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Radii: 8, 16, 24, full. Soft shadows only; no heavy glows.

## Motion tokens
| Token | Value |
|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` (GSAP: `power3.out`) |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` (GSAP: `power3.inOut`) |
| `--dur-fast` | 0.2s |
| `--dur-base` | 0.5s |
| `--dur-slow` | 0.9s |
| Page transition | exit 0.5s + enter 0.6s |
| Stagger | 0.06–0.1s |

Rules: animate `transform`/`opacity` only; text reveals by line/word; hover feedback under 200 ms;
no looping animation that cannot be paused; reduced motion = fades only.

## Hero ("desk of objects")
- 5–7 cutout objects tied to my work/identity (laptop, code editor window, MERN logos, chai cup, notebook, headphones). 
  Original assets only (my own renders/illustrations/photos); placeholders until I supply them.
- Depth layers: each object has `depth` (0.2–1.0) controlling parallax strength.
- Cursor tilt/parallax via `gsap.quickTo`; on touch, slow auto-float.
- Central: name, one-line positioning, status chip "Open to full-stack roles".
- One R3F object (laptop or cube of tech icons) as the focal point.

## Components to design
- Nav (logo/name, Work, About, Contact, theme toggle, palette button); hide on scroll down, show on scroll up.
- Project row (number, title, tags, year) with cursor-following preview.
- Project card (home "Selected work").
- Case-study blocks (stat row, flow cards, decision cards, gallery with lightbox).
- Skills cluster (grouped: Languages, Frontend, Backend, Tools).
- Timeline (2021 diploma → 2022–23 Gowox training → 2024 B.Tech → 2026 Matrytech intern).
- Contact form (clear labels, inline validation, success state).
- Command palette (modal, list, keyboard hints).
- Custom cursor (hidden on touch; larger on interactive elements; never hides the system cursor for keyboard users).

## Responsive
Breakpoints: 640 / 768 / 1024 / 1280 / 1536. Laptop (1280–1440) is the primary design target.
Mobile: no custom cursor, no hover preview, simplified hero, 44px minimum touch targets.

## Accessibility
Visible focus ring (2px accent + offset), skip link, landmarks, `alt` on all images,
`aria-live` for form status and palette results, full keyboard operation, reduced motion path.
