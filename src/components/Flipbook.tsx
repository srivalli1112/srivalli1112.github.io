import { useCallback, useEffect, useRef, useState } from 'react'

/** A page-by-page PDF preview: arrow buttons (and ← → keys when focused) flip through page images. */
export default function Flipbook({ base, count, title, pdf }: { base: string; count: number; title: string; pdf?: string }) {
  const [i, setI] = useState(0)
  const [jump, setJump] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const src = (n: number) => `${base}/${String(n + 1).padStart(3, '0')}.webp`
  const go = useCallback((n: number) => setI(Math.max(0, Math.min(count - 1, n))), [count])

  // warm the next and previous pages so flipping feels instant
  useEffect(() => {
    ;[i + 1, i + 2, i - 1].filter((n) => n >= 0 && n < count).forEach((n) => { const im = new Image(); im.src = src(n) })
  }, [i]) // eslint-disable-line react-hooks/exhaustive-deps

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1) }
  }

  // swipe on phones
  const touch = useRef<number | null>(null)

  return (
    <div className="flipbook" ref={box} tabIndex={0} onKeyDown={onKey} aria-roledescription="page viewer" aria-label={`${title}: page ${i + 1} of ${count}. Use the arrow keys to turn pages.`}>
      <div className="relative overflow-hidden rounded-[6px] bg-[#111]"
        onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
        onTouchEnd={(e) => { if (touch.current == null) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); touch.current = null }}>
        <img key={i} src={src(i)} alt={`${title}, page ${i + 1} of ${count}`} className="flip-page mx-auto block max-h-[78svh] w-auto max-w-full" />
        <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous page" className="flip-btn left-2">←</button>
        <button type="button" onClick={() => go(i + 1)} disabled={i === count - 1} aria-label="Next page" className="flip-btn right-2">→</button>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <form className="meta flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); const n = parseInt(jump, 10); if (!isNaN(n)) go(n - 1); setJump('') }}>
          <span>Page</span>
          <input value={jump} onChange={(e) => setJump(e.target.value.replace(/\D/g, ''))} placeholder={String(i + 1)} inputMode="numeric" aria-label="Go to page"
            className="w-12 rounded border border-current bg-transparent px-1.5 py-0.5 text-center" />
          <span>of {count}</span>
        </form>
        <input type="range" min={1} max={count} value={i + 1} onChange={(e) => go(Number(e.target.value) - 1)} aria-label="Scrub through pages" className="flip-range min-w-[8rem] flex-1" />
        {pdf && <a className="tlink meta" href={pdf} target="_blank" rel="noopener">Full PDF ↗</a>}
      </div>
    </div>
  )
}
