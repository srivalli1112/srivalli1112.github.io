import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { chapters, notes, type Media, type Story } from '../data/content'
import Flipbook from './Flipbook'
import { gsap } from '../lib/motion'
import { go, hrefFor } from '../lib/route'
import { prefersReducedMotion } from '../lib/theme'
import { Stamp } from './Extras'

/* Story sections: a header plus a thread of stories; any image opens full size.
   Used for the two main chapters and for Hackathons. */

const Zoom = createContext<(m: Media) => void>(() => {})

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-4 grid max-w-measure gap-2.5">
      {points.map((p) => (
        <li key={p} className="grid grid-cols-[1.1rem_1fr] gap-2">
          <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 rotate-45 bg-[var(--accent)]" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  )
}

function Lightbox({ media, onClose }: { media: Media | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (media && !d.open) d.showModal()
    if (!media && d.open) d.close()
  }, [media])
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose() }}
      className="lightbox m-auto max-h-[92svh] w-[min(1200px,calc(100vw-32px))] overflow-visible bg-transparent p-0 backdrop:bg-black/80">
      {media && (
        <figure className="panel rounded-lg p-3 sm:p-4">
          <img src={media.src} alt={media.alt} className="mx-auto max-h-[78svh] w-auto rounded" />
          <figcaption className="mt-3 flex items-baseline justify-between gap-4">
            <span className="text-sm text-muted">{media.caption ?? media.alt}</span>
            <button type="button" onClick={onClose} className="meta tlink shrink-0" autoFocus>Close</button>
          </figcaption>
        </figure>
      )}
    </dialog>
  )
}

export function Thumb({ m, className = '', fit = 'cover', box = '' }: { m: Media; className?: string; fit?: 'cover' | 'contain'; box?: string }) {
  const zoom = useContext(Zoom)
  return (
    <figure className={`min-w-0 ${className}`}>
      <button type="button" onClick={() => zoom(m)} aria-label={`Enlarge: ${m.caption ?? m.alt}`}
        className={`thumb group block w-full overflow-hidden rounded border border-line bg-white ${box}`}>
        <img src={m.src} alt={m.alt} loading="lazy" decoding="async"
          className={`w-full transition-transform duration-500 group-hover:scale-[1.03] ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${box ? (fit === 'contain' ? 'h-full p-2' : 'h-full') : ''}`} />
      </button>
      {m.caption && <figcaption className="mt-2 text-sm text-muted">{m.caption}</figcaption>}
    </figure>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Skills and topics">
      {tags.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-sm font-semibold">{t}</li>)}
    </ul>
  )
}

function StoryCard({ s, i }: { s: Story; i: number }) {
  const single = s.media?.length === 1 && !s.media[0].wide
  const text = (
    <div className="min-w-0">
      <p className="meta text-[var(--accent)]">{s.kicker}</p>
      <h3 id={`${s.id}-t`} className="display mt-3 text-[clamp(1.7rem,3.2vw,2.7rem)] leading-[1.08]">{s.title}</h3>
      {s.body.map((p) => <p key={p.slice(0, 24)} className="mt-4 max-w-measure">{p}</p>)}
      {s.points && <div className="mt-1"><Points points={s.points} /></div>}
      {s.flip && (() => {
        const n = notes.find((x) => x.id === s.flip)
        if (!n) return null
        return n.count > 0
          ? <div className="mt-6 max-w-[40rem]"><Flipbook base={n.base} count={n.count} title={n.title} pdf={n.pdf || undefined} /></div>
          : <p className="pending mt-5">Page preview coming soon.</p>
      })()}
    </div>
  )
  return (
    <li className="relative" id={s.id}>
      <span aria-hidden="true" className="node absolute -left-[3.9rem] top-9 hidden md:grid">{i + 1}</span>
      <article className={`panel p-6 sm:p-9 md:p-11 ${!s.media && !s.parts && !s.groups && !s.timeline ? 'lg:max-w-[60rem]' : ''}`} aria-labelledby={`${s.id}-t`}>
        {single ? (
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
            {text}
            <Thumb m={s.media![0]} fit={s.media![0].fit ?? 'contain'} />
          </div>
        ) : text}

        {s.groups && (
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {s.groups.map((g) => (
              <div key={g.name} className="min-w-0 border-t-2 border-[var(--accent)] pt-4">
                <h4 className="display text-[1.35rem] leading-tight">{g.name}</h4>
                <Points points={g.points} />
              </div>
            ))}
          </div>
        )}

        {s.timeline && (
          <ol className="mt-8 grid gap-0">
            {s.timeline.map((t) => (
              <li key={t.when} className="grid gap-3 border-t border-line py-6 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-8">
                <p className="meta pt-1 text-[var(--accent)]">{t.when}</p>
                <div className="min-w-0">
                  <h4 className="display text-[1.4rem] leading-tight">{t.title}</h4>
                  <p className="mt-2 max-w-measure">{t.text}</p>
                  {t.link && <a className="tlink mt-3 inline-block font-semibold" href={hrefFor(t.link.href.slice(1))} onClick={(e) => go(e, t.link!.href.slice(1))}>{t.link.label} {'\u2192'}</a>}
                  {t.media && <div className="mt-5 max-w-[34rem]"><Thumb m={t.media} fit="contain" /></div>}
                </div>
              </li>
            ))}
          </ol>
        )}

        {s.parts && (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {s.parts.map((p) => (
              <div key={p.name} className="flex min-w-0 flex-col border-t-2 border-[var(--accent)] pt-4">
                <Thumb m={p.cert} fit="contain" />
                <h4 className="display mt-4 text-[1.35rem] leading-tight">{p.name}</h4>
                <p className="meta mt-1 text-muted">{p.by} · {p.when}</p>
                <p className="mt-3 text-[1.02rem]">{p.text}</p>
              </div>
            ))}
          </div>
        )}

        {s.media && !single && (
          <div className={`mt-8 grid gap-5 ${s.media.length === 3 ? 'sm:grid-cols-3' : s.media.length > 1 ? 'sm:grid-cols-2' : ''}`}>
            {s.media.map((m) => <Thumb key={m.src} m={m} fit={m.fit ?? 'contain'} box={s.media!.length > 1 ? 'aspect-[4/3]' : ''} />)}
          </div>
        )}

        {s.tags && <Tags tags={s.tags} />}
        {(s.people || s.links || s.pending) && (
          <div className="mt-6 grid gap-2 border-t border-line pt-5">
            {s.people && <p className="text-muted">{s.people}</p>}
            {s.pending && <p className="pending">{s.pending}</p>}
            {s.links && (
              <p className="flex flex-wrap gap-5">
                {s.links.map((l) => l.href.startsWith('#')
                  ? <a key={l.href} className="tlink font-semibold" href={hrefFor(l.href.slice(1))} onClick={(e) => go(e, l.href.slice(1))}>{l.label} →</a>
                  : <a key={l.href} className="tlink font-semibold" href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>)}
              </p>
            )}
          </div>
        )}
      </article>
    </li>
  )
}

type SectionProps = { id: string; n?: number; label?: string; title: string; line?: string; intro: string; extra?: ReactNode; top?: ReactNode; stories: Story[]; compact?: boolean }

export function StorySection({ id, n, label, title, line, intro, extra, top, stories, compact }: SectionProps) {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.rail-fill', { scaleY: 0 }, {
        scaleY: 1, ease: 'none', transformOrigin: 'top',
        scrollTrigger: { trigger: '.thread', start: 'top 70%', end: 'bottom 70%', scrub: 0.5 },
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id={id} className="gutter mx-auto max-w-[1400px] py-12 md:py-20" aria-labelledby={`${id}-h`}>
      <header className={`panel p-7 sm:p-10 md:p-14 ${compact ? 'lg:w-[64%]' : 'lg:w-[78%]'}`}>
        {top}
        {(n || label) && (
          <div className="mb-6 flex items-center gap-4">
            {n && <Stamp n={n} />}
            {label && <span className="meta text-muted">{label}</span>}
          </div>
        )}
        <h2 id={`${id}-h`} className={`display leading-[0.95] tracking-[-0.02em] ${compact ? 'text-[clamp(2.3rem,5.5vw,4.4rem)]' : 'text-[clamp(2.6rem,7vw,5.6rem)]'}`}>{title}</h2>
        {line && <p className="display mt-4 text-[clamp(1.35rem,2.6vw,2rem)] leading-tight text-[var(--accent)]">{line}</p>}
        <p className="mt-6 max-w-measure text-lg">{intro}</p>
        {extra}
      </header>

      <div className="thread relative mt-10 md:ml-16 md:mt-14">
        <span aria-hidden="true" className="rail absolute -left-[2.6rem] top-0 hidden h-full w-[4px] md:block"><span className="rail-fill block h-full w-full" /></span>
        <ol className="grid gap-8 md:gap-12">
          {stories.map((s, i) => <StoryCard key={s.id} s={s} i={i} />)}
        </ol>
      </div>
    </section>
  )
}

/** Wrap the page once so any thumbnail can open the shared lightbox. */
export function ZoomProvider({ children }: { children: ReactNode }) {
  const [media, setMedia] = useState<Media | null>(null)
  return (
    <Zoom.Provider value={setMedia}>
      {children}
      <Lightbox media={media} onClose={() => setMedia(null)} />
    </Zoom.Provider>
  )
}

export function ChapterPage({ id }: { id: 'semiconductors' | 'ai-hpc' }) {
  const c = chapters.find((x) => x.id === id)!
  return <StorySection id={c.id} title={c.title} line={c.line} intro={c.intro} stories={c.stories} />
}
