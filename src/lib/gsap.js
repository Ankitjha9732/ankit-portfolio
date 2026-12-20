import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const MOTION_EASE = {
  out: 'power3.out',
  inOut: 'power3.inOut',
}

export const MOTION_DUR = {
  fast: 0.2,
  base: 0.5,
  slow: 0.9,
  exit: 0.5,
  enter: 0.6,
  reducedFade: 0.15,
}

export { gsap, ScrollTrigger }
