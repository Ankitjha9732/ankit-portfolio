# UI Component Sources (React Bits + 21st.dev)

Budget: max 8 third-party components across React Bits and 21st.dev.
Current count: **1 / 8** used.

---

## Log

| Component | Library | Author | URL | Used In | Extra Dependencies | Changes / Notes |
|---|---|---|---|---|---|---|
| `SpotlightCard` (`SpotlightCard-JS-TW`) | React Bits | React Bits | https://reactbits.dev/r/SpotlightCard-JS-TW.json | `SkillsCluster.jsx`, `ProjectCard.jsx` | None | Restyled to use `--surface`, `--border`, `--accent-rgb` tokens, `useTheme()`, and disabled on touch / `prefers-reduced-motion`. |

## Rejected

- **`BlurText-JS-TW` (React Bits)**: Rejected because it pulls in `motion` (`motion/react`, ~35 kB+ gzipped) while GSAP is already loaded across the site for text and scroll reveals.
