import { useEffect, useRef, useState } from 'react'
import Flipbook from '../components/Flipbook'
import { CopyEmail } from '../components/Chrome'
import { Stamp } from '../components/Extras'
import { ChapterPage, StorySection, Thumb, ZoomProvider } from '../components/Chapters'
import { go, hrefFor, type Page } from '../lib/route'
import { chapters, experienceIntro, experienceStories, leadershipRoles, leadershipIntro, beforeIntro, beforeRoles, earlyHackathons, endNote, type LeadRole, focusIndex, hackathonIntro, hackathonStories, profile, sectionBlocks, sections, reading, notes, type Entry } from '../data/content'
import { usePageMotion } from '../lib/motion'

/* Home is short: intro with photo · Semiconductor Systems highlights · AI Hardware & HPC highlights · blocks · contact.
   Each highlight and block opens its own detailed page (see lib/route.ts). */

/** Her photo, plain and unframed, like a professional headshot. */
function Portrait() {
  return (
    <figure className="mx-auto w-full max-w-[17rem] sm:max-w-[20rem] lg:max-w-none">
      <img src={profile.photo} alt="Srivalli Akella on the Purdue campus" width={880} height={1100}
        className="portrait aspect-[4/5] w-full rounded-[10px] object-cover" style={{ objectPosition: 'center 30%' }} />
    </figure>
  )
}

function Hero() {
  return (
    <section id="home" className="gutter mx-auto max-w-[1400px] pb-6 pt-28 md:pt-32" aria-label="Introduction">
      <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <div className="panel p-6 sm:p-9 md:p-12" data-reveal="lines">
          <h1 className="display text-[clamp(3.2rem,11vw,7.5rem)] leading-[0.92] tracking-[-0.03em]">
            <span className="line block overflow-hidden"><span className="block">Srivalli</span></span>
            <span className="line block overflow-hidden"><span className="block text-[var(--accent)]">Akella</span></span>
          </h1>
          <p className="mt-6 text-lg font-semibold sm:text-xl">Computer Engineering · Purdue University</p>
          <p className="display mt-6 text-[clamp(1.3rem,2.3vw,1.85rem)] leading-[1.25]">{profile.headline}</p>
          <p className="mt-5 max-w-measure text-lg text-muted">{profile.intro}</p>
          <p className="mt-7 flex flex-wrap gap-3">
            {profile.resume && <a href={profile.resume} target="_blank" rel="noopener" className="hero-btn is-solid inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold no-underline">Résumé (PDF) <span aria-hidden="true">↗</span></a>}
            <a href={hrefFor('contact')} onClick={(e) => go(e, 'contact')} className="hero-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold no-underline">Get in touch <span aria-hidden="true">→</span></a>
          </p>
        </div>
        <Portrait />
      </div>
      <FocusIndex />
      <SectionBlocks />
      <Reading />
    </section>
  )
}

/** The two main focuses, each with direct links to its stories. */
function FocusIndex() {
  return (
    <nav aria-label="What I work on" className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-2">
      {chapters.map((c) => (
        <div key={c.id} className="panel flex min-w-0 flex-col p-7 sm:p-9">
          <h2 className="display text-[clamp(2rem,3.6vw,3rem)] leading-[1]">
            <a href={hrefFor(c.id)} onClick={(e) => go(e, c.id)} className="focus-title no-underline">{c.title}</a>
          </h2>
          <p className="mt-3 text-lg text-[var(--accent)]">{c.line}</p>
          <ul className="mt-6 grid border-b border-line">
            {focusIndex[c.id].map((x) => (
              <li key={x.id} className="border-t border-line">
                <a href={hrefFor(x.id)} onClick={(e) => go(e, x.id)} className="index-link group grid grid-cols-[1.1rem_minmax(0,1fr)_1.5rem] items-start gap-3 py-4 no-underline">
                  <span aria-hidden="true" className="mt-[0.6em] h-2 w-2 rotate-45 bg-[var(--accent)]" />
                  <span className="min-w-0">
                    <span className="meta block text-muted">{x.kicker}</span>
                    <span className="mt-1 block font-semibold leading-snug text-ink">{x.title}</span>
                  </span>
                  <span aria-hidden="true" className="mt-4 text-[var(--accent)] transition-transform group-hover:translate-x-1">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}

/** Blocks that open the rest of the page. Experience is highlighted. */
function Block({ b }: { b: (typeof sectionBlocks)[number] }) {
  const list = (
    <ul className="mt-3 grid gap-1.5 text-[0.98rem] leading-snug">
      {b.items.map((t) => (
        <li key={t} className="grid grid-cols-[0.9rem_1fr] gap-2">
          <span aria-hidden="true" className="block-dot mt-[0.5em] h-1.5 w-1.5 rotate-45" />
          <span className="opacity-90">{t}</span>
        </li>
      ))}
      {b.link && (
        <li className="grid grid-cols-[0.9rem_1fr] gap-2">
          <span aria-hidden="true" className="block-dot mt-[0.5em] h-1.5 w-1.5 rotate-45" />
          <a href={hrefFor(b.link.id)} onClick={(e) => go(e, b.link!.id)} className="inner-link relative z-10 justify-self-start font-bold">{b.link.label} →</a>
        </li>
      )}
    </ul>
  )
  if (b.early) return (
    <div className="block-link is-early group relative flex flex-col justify-between rounded-[6px] p-6">
      <span>
        <a href={hrefFor(b.id)} onClick={(e) => go(e, b.id)} className="stretched display block text-[1.55rem] leading-tight no-underline">{b.title}</a>
        {list}
      </span>
      <span aria-hidden="true" className="mt-5 self-end text-xl transition-transform group-hover:translate-x-1">→</span>
    </div>
  )
  return (
    <a href={hrefFor(b.id)} onClick={(e) => go(e, b.id)}
      className={`block-link group flex flex-col justify-between rounded-[6px] p-6 no-underline ${b.highlight ? 'is-highlight' : 'panel'}`}>
      <span>
        <span className="display block text-[1.55rem] leading-tight">{b.title}</span>
        {list}
      </span>
      <span aria-hidden="true" className="mt-5 self-end text-xl transition-transform group-hover:translate-x-1">→</span>
    </a>
  )
}

type Pick = { name: string; title: string; by: string; href: string; why: string }
const safeUrl = (u: unknown) => (typeof u === 'string' && u.startsWith('https://') ? u : '')

/** Today's picks: Claude refreshes them every morning in the page's shared data; the built-in picks show until then. */
function useTodaysPicks() {
  const [live, setLive] = useState<{ updated: string; picks: Pick[] } | null>(null)
  useEffect(() => {
    let off = false
    ;(async () => {
      try {
        const claude = (window as unknown as { claude?: { use: (n: string) => Promise<any> } }).claude
        const db = claude ? await claude.use('db') : null
        if (!db || off) return
        const snap = await db.doc('picks/today').get()
        if (!snap.exists || off) return
        const d = snap.data() as { updated?: unknown; picks?: unknown }
        const picks = Array.isArray(d.picks) ? (d.picks as Record<string, unknown>[]).map((p) => ({
          name: String(p.name ?? ''), title: String(p.title ?? ''), by: String(p.by ?? ''), href: safeUrl(p.href), why: String(p.why ?? ''),
        })).filter((p) => p.title && p.href) : []
        if (picks.length) setLive({ updated: String(d.updated ?? ''), picks })
      } catch { /* keep the built-in picks */ }
    })()
    return () => { off = true }
  }, [])
  return live
}

function fmtDate(iso: string) {
  const d = new Date(iso + 'T12:00:00')
  return isNaN(d.getTime()) ? '' : d.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })
}

/** The reading room: two newsletters she subscribes to, with one highlighted article from each. */
function Reading() {
  const live = useTodaysPicks()
  return (
    <section aria-labelledby="reading-h" className="reading-room mt-10 rounded-[10px] p-7 sm:p-10 md:mt-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(240,176,74,.35)] pb-6">
        <div>
          <p className="meta text-[#f0b04a]">The reading room</p>
          <h2 id="reading-h" className="display mt-2 text-[clamp(2rem,4vw,3.2rem)] leading-[1]">What I’m reading today</h2>
        </div>
        <p className="meta text-right opacity-80">
          {live?.updated ? <>Updated {fmtDate(live.updated)}</> : <>Editor’s picks</>}<br />Refreshed every morning
        </p>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {reading.map((r) => {
          const p = live?.picks.find((x) => x.name === r.name) ?? { name: r.name, ...r.pick }
          return (
            <article key={r.name} className="reading-card flex min-w-0 flex-col rounded-[8px] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a className="display text-[1.6rem] text-ink no-underline hover:text-[var(--accent)]" href={r.home} target="_blank" rel="noopener">{r.name}</a>
                <span className="sub-pill meta rounded-full px-3 py-1">Subscriber</span>
              </div>
              <p className="mt-1 text-[0.98rem] text-muted">{r.what}</p>
              <p className="meta mt-6 text-[var(--accent)]">Today’s pick</p>
              <a href={p.href} target="_blank" rel="noopener" className="pick-title display mt-2 text-[clamp(1.35rem,2.2vw,1.8rem)] leading-[1.2] text-ink no-underline">{p.title} <span aria-hidden="true">↗</span></a>
              {p.by && <p className="meta mt-2 text-muted">{p.by}</p>}
              <p className="mt-4 flex-1">{p.why}</p>
              <a className="tlink mt-5 self-start font-semibold" href={r.home} target="_blank" rel="noopener">More from {r.name} ↗</a>
            </article>
          )
        })}
      </div>
    </section>
  )
}

/** Notes she has shared, each with a page-by-page preview. */
function NotesShelf() {
  return (
    <section id="notes" aria-labelledby="notes-h" className="gutter mx-auto max-w-[1400px] pt-12 md:pt-16">
      <div className="reading-room rounded-[10px] p-7 sm:p-10">
        <p className="meta text-[#f0b04a]">Notes I’ve shared</p>
        <h2 id="notes-h" className="display mt-2 text-[clamp(2rem,4vw,3.2rem)] leading-[1]">Flip through my notes</h2>
        <div className="mt-8 grid gap-8 xl:grid-cols-2">
          {notes.map((n) => (
            <article key={n.id} id={n.id} className="reading-card min-w-0 rounded-[8px] p-6 sm:p-7">
              <h3 className="display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight text-ink">{n.title}</h3>
              <p className="meta mt-1 text-[var(--accent)]">{n.sub}</p>
              <p className="mt-3 text-ink">{n.text}</p>
              <div className="mt-5">
                {n.count > 0
                  ? <Flipbook base={n.base} count={n.count} title={n.title} pdf={n.pdf || undefined} />
                  : <p className="pending">Page preview coming soon.</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectionBlocks() {
  const main = sectionBlocks.filter((b) => !b.early)
  const early = sectionBlocks.filter((b) => b.early)
  return (
    <>
      <nav aria-label="More about me" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {main.map((b) => <Block key={b.id} b={b} />)}
      </nav>
      <nav aria-label="Before Purdue" className="mt-4 grid gap-4">
        {early.map((b) => <Block key={b.id} b={b} />)}
      </nav>
    </>
  )
}

/** A section of numbered entries on one panel. Alternates sides so the print shows through. */
function EntrySection({ id, side }: { id: keyof typeof sections; side: 'left' | 'right' }) {
  const s = sections[id]
  return (
    <section id={id} className="gutter mx-auto max-w-[1400px] py-10 md:py-16" aria-labelledby={`${id}-h`}>
      <div className={`panel p-7 sm:p-9 md:p-12 lg:w-[72%] ${side === 'right' ? 'lg:ml-auto' : ''}`}>
        <h2 id={`${id}-h`} className="display text-[clamp(2.2rem,5vw,4rem)] leading-[1]">{s.title}</h2>
        <ol className="mt-8">
          {s.entries.map((e: Entry, i) => (
            <li key={e.title} className="grid gap-4 border-t border-line py-6 sm:grid-cols-[3.5rem_1fr]">
              <Stamp n={i + 1} />
              <div className="min-w-0">
                <h3 className="display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight">{e.title}</h3>
                {e.sub && <p className="mt-1 font-semibold">{e.sub}</p>}
                {e.items && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {e.items.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-sm font-semibold">{t}</li>)}
                  </ul>
                )}
                {e.detail && <p className={`mt-3 max-w-measure ${e.pending ? 'pending' : 'text-muted'}`}>{e.detail}</p>}
                {e.links && <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">{e.links.map((l) => <a key={l.href} className="tlink font-semibold" href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>)}</p>}
                {e.media && <div className="mt-4 max-w-[16rem]"><Thumb m={e.media} fit="contain" /></div>}
                {e.video && <video className="mt-5 w-full rounded border border-line bg-black" controls preload="none" playsInline poster={e.video.poster} aria-label={e.video.label}><source src={e.video.src} type="video/mp4" /></video>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** A résumé-style list (Rithvik-style): monogram, number · dates · place, role, organization, a few lines. */
function RoleList({ id, title, line, intro, roles, top }: { id: string; title: string; line?: string; intro: React.ReactNode; roles: LeadRole[]; top?: React.ReactNode }) {
  return (
    <section id={id} className="gutter mx-auto max-w-[1400px] py-12 md:py-20" aria-labelledby={`${id}-h`}>
      <div className="panel p-7 sm:p-10 md:p-14 lg:w-[86%]">
        {top}
        <h2 id={`${id}-h`} className="display text-[clamp(2.3rem,5.5vw,4.4rem)] leading-[0.95] tracking-[-0.02em]">{title}</h2>
        {line && <p className="display mt-3 text-[clamp(1.2rem,2.2vw,1.6rem)] text-[var(--accent)]">{line}</p>}
        <div className="mt-5 max-w-measure text-lg">{intro}</div>
        <ol className="mt-10">
          {roles.map((r, i) => (
            <li key={r.org + r.role} className="grid gap-4 border-t border-line py-8 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6">
              <span className="mono-badge" aria-hidden="true">{r.mono}</span>
              <div className="min-w-0">
                <p className="meta text-muted"><span className="text-[var(--accent)]">{String(i + 1).padStart(2, '0')}</span> · {r.when}{r.where ? ` · ${r.where}` : ''}</p>
                <h3 className="display mt-2 text-[clamp(1.45rem,2.6vw,2rem)] leading-tight">{r.role}</h3>
                <p className="mt-1 text-lg font-semibold">{r.org}</p>
                <ul className="mt-4 grid max-w-measure gap-2.5">
                  {r.points.map((p) => (
                    <li key={p} className="grid grid-cols-[1.1rem_1fr] gap-2">
                      <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 rotate-45 bg-[var(--accent)]" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                {r.quote && <p className="display mt-4 text-xl text-[var(--accent)]">“{r.quote}”</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const Icon = {
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z" />,
  github: <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />,
  mail: <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.4V17h16V7.4z" />,
  doc: <path d="M6 2h8l6 6v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm7 1.5V9h5.5zM8 13h8v1.6H8zm0 3.5h8v1.6H8z" />,
  folder: <path d="M3 5h6l2 2h10a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />,
}

function ContactCard({ icon, label, value, href, note, children }: { icon: keyof typeof Icon; label: string; value: string; href?: string; note?: string; children?: React.ReactNode }) {
  const inner = (
    <>
      <span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">{Icon[icon]}</svg></span>
      <span className="min-w-0 flex-1">
        <span className="meta block opacity-70">{label}</span>
        <span className="mt-0.5 block break-words font-semibold">{value}</span>
        {note && <span className="mt-0.5 block text-sm opacity-75">{note}</span>}
      </span>
      {href && <span aria-hidden="true" className="text-xl transition-transform group-hover:translate-x-1">↗</span>}
    </>
  )
  return href
    ? <a href={href} target="_blank" rel="noopener" className="contact-card group flex items-center gap-4 rounded-[8px] p-5 no-underline">{inner}</a>
    : <div className="contact-card flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[8px] p-5">{inner}<span className="basis-full pl-[3.75rem] sm:basis-auto sm:pl-0">{children}</span></div>
}

function Contact() {
  return (
    <section id="contact" className="gutter mx-auto max-w-[1400px] py-10 md:py-16" aria-labelledby="contact-h">
      <div className="contact-panel rounded-[10px] p-7 sm:p-10 md:p-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
          <div>
            <p className="meta text-[#f0b04a]">Contact me</p>
            <h2 id="contact-h" className="display mt-3 text-[clamp(2.4rem,5.5vw,4.4rem)] leading-[0.98]">Let’s build something fast together.</h2>
            <p className="mt-6 max-w-measure text-lg opacity-90">I’m looking for internships, research and collaborations in semiconductors, AI hardware and high-performance computing. If you’re working on GPUs, accelerators or chips, or just want to geek out over CUDA kernels, I’d love to hear from you.</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-[rgba(240,176,74,.5)] px-4 py-1.5 text-sm">
              <span className="h-2 w-2 rounded-full bg-[#7bd389]" aria-hidden="true" /> Open to internships and research roles
            </p>
          </div>
          <div className="grid content-start gap-3">
            <ContactCard icon="mail" label="Email" value={profile.email}><CopyEmail /></ContactCard>
            <ContactCard icon="linkedin" label="LinkedIn" value="srivalli-akella-8b8b60214" href={profile.linkedin} />
            <ContactCard icon="github" label="GitHub" value="srivalli1112" href={profile.github} />
            {profile.resume && <ContactCard icon="doc" label="Résumé" value="Download my résumé (PDF)" note="One page, updated Nov 2026" href={profile.resume} />}
            <ContactCard icon="folder" label="Certificates" value="Certificates and photos" note="Google Drive" href={profile.records} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const ref = useRef<HTMLDivElement>(null)
  usePageMotion(ref)
  return (
    <div ref={ref}>
      <Hero />
      <Contact />
    </div>
  )
}

const order: Exclude<Page, 'home'>[] = ['semiconductors', 'ai-hpc', 'experience', 'hackathons', 'leadership', 'honors', 'projects', 'learning', 'before']
const titles: Record<Exclude<Page, 'home'>, string> = {
  semiconductors: 'Semiconductor Systems', 'ai-hpc': 'AI Hardware & HPC', experience: 'Experience', hackathons: 'Hackathons',
  leadership: 'Leadership', honors: 'Honors & more', projects: 'Projects', learning: 'Courses & learning', before: 'Connecting the dots', 'early-hackathons': 'High-school hackathons',
}

/** The last word: a quote from her “Beauty with brain” moodboard. */
function EndNote() {
  return (
    <section aria-label="End note" className="gutter mx-auto max-w-[1400px] pb-14">
      <figure className="end-note mx-auto max-w-[58rem] rounded-[10px] p-8 text-center sm:p-12 md:p-16">
        <p className="meta text-[#f0b04a]">An end note</p>
        <blockquote className="display mt-6 text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.2]">“{endNote.quote}”</blockquote>
        <figcaption className="meta mt-5 opacity-80">{endNote.by}</figcaption>
        <p className="mx-auto mt-8 max-w-measure text-lg opacity-90">{endNote.line}</p>
      </figure>
    </section>
  )
}

function BackLink() {
  return (
    <a href="#/" onClick={(e) => go(e, 'home')} className="back-link inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold no-underline">
      <span aria-hidden="true">←</span> Back to home
    </a>
  )
}

/** One detailed section on its own page, with a way back and on to the next one. */
export function SectionPage({ page }: { page: Exclude<Page, 'home'> }) {
  const i = order.indexOf(page)
  const next = order[(i + 1) % order.length]
  let body
  if (page === 'semiconductors' || page === 'ai-hpc') body = <ChapterPage id={page} />
  else if (page === 'experience') body = <StorySection id="experience" title="Experience" compact intro={experienceIntro} stories={experienceStories} />
  else if (page === 'hackathons') body = <StorySection id="hackathons" title="Hackathons" compact intro={hackathonIntro} stories={hackathonStories}
    extra={<p className="mt-5 flex flex-wrap gap-x-6 gap-y-2"><a className="tlink font-semibold" href={hrefFor('early-hackathons')} onClick={(e) => go(e, 'early-hackathons')}>My high-school hackathons →</a></p>} />
  else if (page === 'leadership') body = <RoleList id="leadership" title="Leadership" roles={leadershipRoles}
    intro={<figure><blockquote className="display text-[clamp(1.3rem,2.4vw,1.8rem)] leading-snug text-[var(--accent)]">“{leadershipIntro.quote}”</blockquote><figcaption className="meta mt-2 text-muted">{leadershipIntro.by}</figcaption></figure>} />
  else if (page === 'before') body = <RoleList id="before" title="Connecting the dots" line="High school in Hyderabad · 2021 – 2024" roles={beforeRoles}
    intro={<><p>{beforeIntro}</p><p className="mt-5"><a href={hrefFor('early-hackathons')} onClick={(e) => go(e, 'early-hackathons')} className="hs-link inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold no-underline">See my high-school hackathons <span aria-hidden="true">→</span></a></p></>} />
  else if (page === 'early-hackathons') body = <StorySection id="early-hackathons" title="High-school hackathons" line="Hyderabad · 2021 – 2022" intro="Newest first. The smart garment from these became my UK Registered Design." stories={earlyHackathons}
    top={<a href={hrefFor('before')} onClick={(e) => go(e, 'before')} className="tlink meta mb-6 inline-block">← Connecting the dots</a>}
    extra={<p className="mt-5"><a className="tlink font-semibold" href={profile.records} target="_blank" rel="noopener">Certificates and photos on Google Drive ↗</a></p>} />
  else if (page === 'learning') body = <><NotesShelf /><EntrySection id="learning" side="left" /></>
  else body = <EntrySection id={page} side="left" />
  return (
    <ZoomProvider>
      <div className="gutter mx-auto max-w-[1400px] pt-24 md:pt-28"><BackLink /></div>
      <div className="-mt-6 md:-mt-10">{body}</div>
      {i === order.length - 1 && <EndNote />}
      <nav aria-label="Keep reading" className="gutter mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 pb-6">
        <BackLink />
        {page === 'early-hackathons'
          ? <a href={hrefFor('before')} onClick={(e) => go(e, 'before')} className="back-link inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold no-underline">Back to Connecting the dots <span aria-hidden="true">→</span></a>
          : i < order.length - 1
          ? <a href={hrefFor(next)} onClick={(e) => go(e, next)} className="back-link inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold no-underline">Next: {titles[next]} <span aria-hidden="true">→</span></a>
          : <a href={hrefFor('contact')} onClick={(e) => go(e, 'contact')} className="back-link inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold no-underline">Get in touch <span aria-hidden="true">→</span></a>}
      </nav>
    </ZoomProvider>
  )
}
