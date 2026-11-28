import { useEffect, useRef, useState } from 'react'
import { modes, profile, type ModeId } from '../data/content'
import { getMode, modeBg, onModeChange, setMode } from '../lib/mode'
import { go, hrefFor, type Route } from '../lib/route'

/** One long page: each menu item scrolls to its section; the current section lights up. */
export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'semiconductors', label: 'Semiconductors' },
  { id: 'ai-hpc', label: 'AI & HPC' },
  { id: 'experience', label: 'Experience' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'honors', label: 'Honors' },
  { id: 'projects', label: 'Projects' },
  { id: 'learning', label: 'Learning' },
  { id: 'before', label: 'Connecting the dots' },
  { id: 'contact', label: 'Contact' },
] as const

/** Plain view: one click hides every print for a fast, facts-only read. */
function PlainToggle() {
  const [plain, setPlain] = useState(() => document.documentElement.dataset.plain === 'true')
  const toggle = () => {
    const next = !plain
    setPlain(next)
    if (next) document.documentElement.dataset.plain = 'true'
    else delete document.documentElement.dataset.plain
    try { localStorage.setItem('sa-plain', String(next)) } catch { /* storage unavailable */ }
  }
  return (
    <button type="button" onClick={toggle} aria-pressed={plain}
      className="meta whitespace-nowrap rounded-full border px-3 py-1.5 hover:text-[#f0b04a]"
      style={{ color: plain ? '#2e0d16' : '#f6ecdf', background: plain ? '#f0b04a' : 'transparent', borderColor: plain ? '#f0b04a' : 'rgba(246,236,223,.35)' }}>
      Plain view
    </button>
  )
}

/** Art-mode picker: swaps the print behind the whole site and its palette. */
function ModePicker() {
  const [mode, setM] = useState<ModeId>(getMode)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => onModeChange(setM), [])
  useEffect(() => {
    if (!open) return
    const out = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', out); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('keydown', esc) }
  }, [open])
  const current = modes.find((m) => m.id === mode)!
  return (
    <div ref={box} className="relative">
      <button type="button" aria-expanded={open} aria-controls="mode-list" onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold hover:text-[#f0b04a]"
        style={{ color: '#f6ecdf', borderColor: 'rgba(246,236,223,.35)' }}>
        <span className="h-4 w-4 rounded-full bg-cover bg-center" style={{ backgroundImage: `url(${modeBg(mode)})` }} aria-hidden="true" />
        <span><span className="sr-only">Art mode: </span>{current.name}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
      {open && (
        <ul id="mode-list" className="absolute right-0 top-full z-50 mt-2 w-[min(20rem,calc(100vw-32px))] max-h-[min(34rem,calc(100svh-90px))] overflow-y-auto overscroll-contain rounded-lg border border-line bg-paper py-2 text-ink shadow-xl">
          <li className="meta px-4 pb-2 text-muted">Choose an art mode</li>
          {modes.map((m) => (
            <li key={m.id}>
              <button type="button" aria-pressed={mode === m.id} onClick={() => { setMode(m.id); setOpen(false) }}
                className={`flex w-full items-center gap-3 px-4 py-2 text-left hover:bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] ${mode === m.id ? 'text-[var(--accent)]' : ''}`}>
                <span className="h-9 w-9 shrink-0 rounded bg-cover bg-center" style={{ backgroundImage: `url(${modeBg(m.id)})` }} aria-hidden="true" />
                <span className="min-w-0"><span className="block font-semibold leading-tight">{m.name}</span><span className="block text-xs text-muted">{m.note}</span></span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function Nav({ route }: { route: Route }) {
  const [open, setOpen] = useState(false)
  const active = route.page === 'home' ? (route.anchor === 'contact' ? 'contact' : 'home') : route.page === 'early-hackathons' ? 'before' : route.page
  return (
    <header className="site-nav fixed inset-x-0 top-0 z-40" style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
      <div className="gutter mx-auto flex h-[68px] max-w-[1400px] items-center gap-6">
        <a href="#/" onClick={(e) => go(e, 'home')} className="display mr-auto whitespace-nowrap text-[1.1rem] leading-none no-underline sm:text-[1.35rem]" style={{ color: '#f6ecdf' }}>
          Srivalli <span style={{ color: '#f0b04a' }}>Akella</span>
        </a>
        <nav aria-label="Main" className="hidden min-[1380px]:block">
          <ul className="flex gap-3.5 whitespace-nowrap text-[0.88rem]">
            {nav.map((n) => (
              <li key={n.id}><a className="tab" href={hrefFor(n.id)} onClick={(e) => go(e, n.id)} aria-current={active === n.id ? 'page' : undefined}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <span className="hidden sm:inline-flex"><PlainToggle /></span>
        <ModePicker />
        <button type="button" className="meta min-[1380px]:hidden" style={{ color: '#f6ecdf' }} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="gutter border-t pb-8 pt-4 min-[1380px]:hidden" style={{ borderColor: 'rgba(240,176,74,.3)' }}>
          <div className="mb-3 sm:hidden"><PlainToggle /></div>
          <ul className="grid gap-1">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={hrefFor(n.id)} onClick={(e) => { setOpen(false); go(e, n.id) }} aria-current={active === n.id ? 'page' : undefined} className="display block py-2 text-3xl no-underline" style={{ color: active === n.id ? '#f0b04a' : '#f6ecdf' }}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export function CopyEmail({ className = '' }: { className?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'select'>('idle')
  const copy = () => {
    navigator.clipboard?.writeText(profile.email).then(
      () => { setState('copied'); setTimeout(() => setState('idle'), 1600) },
      () => setState('select'),
    ) ?? setState('select')
  }
  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-4 gap-y-2 ${className}`}>
            <button type="button" onClick={copy} className="meta tlink">
        {state === 'copied' ? 'Copied' : state === 'select' ? 'Select the address to copy it' : 'Copy email'}
      </button>
    </span>
  )
}

export function Footer() {
  return (
    <footer className="panel gutter mx-auto mt-24 max-w-[1400px] pb-10 pt-8" style={{ paddingBottom: 'max(40px, env(safe-area-inset-bottom, 0px))' }}>
      <div className="temple mb-8" aria-hidden="true" />
      <div className="flex flex-wrap items-baseline justify-between gap-6 text-sm text-muted">
        <span className="display text-base tracking-[0.18em] text-ink">SRIVALLI AKELLA</span>
        <span className="flex flex-wrap gap-5">
          <a className="tlink" href={`mailto:${profile.email}`}>Email</a>
          <a className="tlink" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a className="tlink" href={profile.github} target="_blank" rel="noopener">GitHub</a>
          <a className="tlink" href={profile.records} target="_blank" rel="noopener">Certificates</a>
        </span>
        <span className="w-full max-w-measure">Background art comes from my Pinterest moodboard and belongs to its original creators. The Bandhani print is my own drawing.</span>
      </div>
    </footer>
  )
}

