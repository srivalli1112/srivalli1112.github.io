import { useEffect, useState } from 'react'
import { chapters, earlyHackathons, experienceStories, hackathonStories, notes } from '../data/content'

/* Tiny hash router. The home page is short (intro, highlights, blocks, contact);
   every detailed section is its own page:  #/semiconductors  or  #/semiconductors/intel-asu  */

export const pages = ['semiconductors', 'ai-hpc', 'experience', 'hackathons', 'leadership', 'honors', 'projects', 'learning', 'before', 'early-hackathons'] as const
export type Page = 'home' | (typeof pages)[number]
export type Route = { page: Page; anchor?: string }

// which page each story lives on
const storyPage: Record<string, Page> = {}
chapters.forEach((c) => c.stories.forEach((s) => { storyPage[s.id] = c.id }))
experienceStories.forEach((s) => { storyPage[s.id] = 'experience' })
hackathonStories.forEach((s) => { storyPage[s.id] = 'hackathons' })
earlyHackathons.forEach((s) => { storyPage[s.id] = 'early-hackathons' })
notes.forEach((n) => { storyPage[n.id] = 'learning' })

const isPage = (x: string): x is Page => x === 'home' || (pages as readonly string[]).includes(x)

/** Where an id lives: a page, a story on a page, or a spot on the home page (e.g. "contact"). */
export function resolve(id: string): Route {
  if (!id || id === 'home') return { page: 'home' }
  if (isPage(id)) return { page: id }
  if (storyPage[id]) return { page: storyPage[id], anchor: id }
  return { page: 'home', anchor: id }
}

export function hrefFor(id: string) {
  const r = resolve(id)
  if (r.page === 'home') return r.anchor ? `#/home/${r.anchor}` : '#/'
  return r.anchor ? `#/${r.page}/${r.anchor}` : `#/${r.page}`
}

export function parse(hash: string): Route {
  const h = hash.replace(/^#/, '')
  if (!h || h === '/') return { page: 'home' }
  if (h.startsWith('/')) {
    const [p, a] = h.slice(1).split('/')
    return isPage(p) ? { page: p, anchor: a || undefined } : { page: 'home' }
  }
  return resolve(h) // old-style links like #intel-asu or #contact
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function scrollToAnchor(anchor?: string, smooth = false) {
  if (!anchor) { window.scrollTo({ top: 0, behavior: 'instant' }); return }
  const el = document.getElementById(anchor)
  if (el) el.scrollIntoView({ behavior: smooth && !reduced() ? 'smooth' : 'instant', block: 'start' })
}

/** Click handler for any in-site link: same page → smooth scroll; other page → navigate. */
export function go(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return // let "open in new tab" work
  e.preventDefault()
  const target = resolve(id)
  const now = parse(window.location.hash)
  const href = hrefFor(id)
  if (target.page === now.page) {
    history.replaceState(null, '', href)
    scrollToAnchor(target.anchor, true)
    return
  }
  window.location.hash = href.slice(1)
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))
  useEffect(() => {
    const on = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  // after a page renders, land on the anchor (or the top)
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => scrollToAnchor(route.anchor)))
    // images above the anchor can still be loading and push it down: settle it a couple of times
    const timers = route.anchor ? [300, 800, 1600].map((t) => setTimeout(() => {
      const el = document.getElementById(route.anchor!)
      if (el && Math.abs(el.getBoundingClientRect().top - 84) > 40) scrollToAnchor(route.anchor)
    }, t)) : []
    let moved = false
    const stop = () => { moved = true; timers.forEach(clearTimeout) }
    window.addEventListener('wheel', stop, { once: true, passive: true })
    window.addEventListener('touchstart', stop, { once: true, passive: true })
    return () => { cancelAnimationFrame(id); if (!moved) timers.forEach(clearTimeout); window.removeEventListener('wheel', stop); window.removeEventListener('touchstart', stop) }
  }, [route.page, route.anchor])
  return route
}
