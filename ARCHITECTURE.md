# ARCHITECTURE.md

## Folder structure (target)
```text
src/
├── app/
│   ├── App.jsx                 # providers + router
│   ├── routes.jsx              # route table (lazy pages)
│   └── TransitionManager.jsx   # GSAP route transitions
├── pages/
│   ├── Home.jsx
│   ├── Work.jsx
│   ├── CaseStudy.jsx           # reads :slug, renders from data/projects.js
│   ├── About.jsx
│   ├── Contact.jsx
│   └── NotFound.jsx
├── features/
│   ├── hero/                   # HeroLayers.jsx, HeroScene.jsx (R3F, lazy), heroConfig.js
│   ├── work/                   # WorkList.jsx, HoverPreview.jsx, ProjectCard.jsx
│   ├── case-study/             # Overview, Flows, Decisions, Gallery, NextProject
│   ├── about/                  # Story, SkillsCluster, Timeline
│   ├── contact/                # ContactForm.jsx (EmailJS)
│   └── palette/                # CommandPalette.jsx, useCommands.js
├── components/
│   ├── layout/                 # Layout, Nav, Footer, Loader, SkipLink
│   └── shared/                 # CustomCursor, Magnetic, ThemeToggle, ErrorBoundary, TextLink
├── data/
│   ├── profile.js
│   ├── projects.js             # all case-study content
│   ├── skills.js
│   ├── education.js
│   └── journey.js
├── hooks/                      # useMagnetic, useSmoothScroll, useResponsive, useReducedMotion, useTheme
├── lib/                        # scroll helpers, gsap registration, constants
└── styles/                     # tokens.css, globals.css, index.css
public/
├── objects/                    # .webp cutouts for hero
├── projects/<slug>/            # screenshots, recordings (.webp/.mp4)
├── models/                     # .glb (Draco)
├── og.png
└── resume.pdf
```

## Routing
| Path | Page | Notes |
|---|---|---|
| `/` | Home | hero, selected work (4 projects), short about, contact CTA |
| `/work` | Work | full list, hover preview |
| `/work/:slug` | CaseStudy | slugs: `repoready`, `english-sathi`, `kashied`, `syllabus-tracker`, `restroorder` |
| `/about` | About | story, skills, education, journey |
| `/contact` | Contact | form, email, LinkedIn |
| `*` | NotFound | link back home |

All pages are loaded with `React.lazy`. The 3D hero chunk is a separate lazy import.

## Page transition flow
1. User clicks a link → `TransitionManager` intercepts navigation.
2. Play exit timeline (overlay wipe in).
3. `navigate(to)`; new page mounts.
4. Reset Lenis (`lenis.scrollTo(0, { immediate: true })`), `ScrollTrigger.refresh()`.
5. Play enter timeline (overlay wipe out, content reveal).
6. Reduced motion: 150ms opacity fade only. Block double-clicks during a transition.

## Case-study template (data-driven)
Each project object in `data/projects.js`:
```js
{
  slug, title, year, status,          // status: "Live" | "Prototype" | "In progress"
  badge,                              // e.g. "Client prototype · Showcase demo"
  tagline, summary,
  role, stack: [],                    // strings
  object: { image, label },           // the "desk object" for this project
  flows: [{ title, description }],    // optional
  decisions: [{ title, description }],
  challenges: [],                     // optional
  gallery: [{ src, alt, type }],      // type: "image" | "video"
  links: { live, github },            // omit if unknown
  next: "slug"
}
```
Sections rendered in order: Overview → The brief → Flows → Design decisions → Screens → What's next → Next project.
Sections with no data are hidden, never shown empty.

## State
- Theme: context + `localStorage` (`theme`), guarded with try/catch.
- Palette open state: context.
- No global state library.

## Environment variables
```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```
Keep real values only in local `.env` and in Vercel project settings; `.env.example` holds blanks.

## WebGL & 3D hero rules
- Max two WebGL contexts on the whole site: `DotGrid` (Home hero background) + one R3F hero object (`<Canvas>`), both lazy-loaded with `React.lazy` + `Suspense` and with fallbacks.
- `DotGrid`: static CSS `radial-gradient` dot pattern fallback on `<768px` / touch / `prefers-reduced-motion` / no WebGL2; pauses off-screen and on tab hide.
- R3F hero object: `dpr={[1, 1.5]}`; `frameloop="demand"` unless the cursor is active; pauses via `IntersectionObserver` when off-screen.
- R3F fallback renders a static `.webp` of the same object (mobile, no WebGL, reduced motion).
- Model: one Draco-compressed `.glb`, under 1 MB if possible. If no model exists yet, use a placeholder primitive and a TODO.
