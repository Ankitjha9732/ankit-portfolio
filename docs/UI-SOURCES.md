# UI Component Sources (React Bits + 21st.dev)

Budget: max 8 third-party components across React Bits and 21st.dev.
Current count: **2 / 8** used.

---

## Log

| Component | Library | Author | URL | Used In | Extra Dependencies | Changes / Notes |
|---|---|---|---|---|---|---|
| `SpotlightCard` (`SpotlightCard-JS-TW`) | React Bits | React Bits | https://reactbits.dev/r/SpotlightCard-JS-TW.json | `SkillsCluster.jsx`, `ProjectCard.jsx` | None | Restyled to use `--surface`, `--border`, `--accent-rgb` tokens, `useTheme()`, and disabled on touch / `prefers-reduced-motion`. |
| `DotGrid` (`DotGrid-JS-CSS`) | React Bits | React Bits | https://reactbits.dev/r/DotGrid-JS-CSS.json | `Home.jsx` hero only (via `DotGridBackground.jsx`) | None | Removed `'use client'` and moved `settingsRef.current = settings` into a `useEffect` for `react-hooks/refs` ESLint compliance; shader and physics untouched. Wrapped with lazy loading, `aria-hidden`, static CSS `radial-gradient` fallback on `<768px` / touch / `prefers-reduced-motion` / no WebGL2, `getComputedStyle` hex token conversion synced with `data-theme`, and first-visit-per-session `intro`. |

## Rejected

- **`BlurText-JS-TW` (React Bits)**: Rejected because it pulls in `motion` (`motion/react`, ~35 kB+ gzipped) while GSAP is already loaded across the site for text and scroll reveals.
