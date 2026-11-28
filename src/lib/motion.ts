import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './theme'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

/**
 * Page motion, authored once per page:
 * - [data-reveal="plate"]  artwork opens with a clip-path wipe as it enters
 * - [data-reveal="lines"]  headline lines rise from a mask
 * Content is fully visible by default; animation only runs when motion is allowed.
 */
export function usePageMotion(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    if (!scope.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal="plate"]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(18% 0% 18% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'expo.out',
            duration: 1.4,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
        const art = el.querySelector('svg')
        if (art) gsap.fromTo(art, { scale: 1.12 }, { scale: 1, ease: 'expo.out', duration: 1.8, scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })
      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        const lines = el.querySelectorAll<HTMLElement>('.line > span')
        gsap.fromTo(lines, { yPercent: 105 }, { yPercent: 0, ease: 'expo.out', duration: 1.2, stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
      })
    }, scope)
    requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
