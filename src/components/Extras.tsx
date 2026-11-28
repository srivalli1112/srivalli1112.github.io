import { useEffect, useRef, useState } from 'react'
import { questions, stats } from '../data/content'

/** A number set like a printer's stamp mark. */
export function Stamp({ n }: { n: number | string }) {
  return <span className="stamp" aria-hidden="true">{typeof n === 'number' ? String(n).padStart(2, '0') : n}</span>
}

/** Four verified headline numbers. */
export function Stats() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Highlights">
      {stats.map((s) => (
        <li key={s.label} className="panel p-6 md:p-8">
          <p className="display text-[clamp(2rem,3.4vw,2.8rem)] leading-none text-[var(--accent)]">{s.value}</p>
          <p className="mt-3 text-[0.98rem] text-muted">{s.label}</p>
        </li>
      ))}
    </ul>
  )
}

/** Flip cards shaped like printed tiles. */
export function AskMe() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {questions.map((q, i) => {
        const flipped = open === i
        return (
          <li key={q.q} className="flip" data-flipped={flipped}>
            <button type="button" className="flip-inner" aria-pressed={flipped} onClick={() => setOpen(flipped ? null : i)}>
              <span className="flip-face flip-front">
                <span className="display text-[1.7rem] leading-tight">{q.q}</span>
                <span className="meta mt-auto text-[#f6ecdf]/80">Tap to flip</span>
              </span>
              <span className="flip-face flip-back">
                <span className={q.pending ? 'pending' : ''}>{q.a}</span>
                <span className="meta mt-auto text-muted">Tap to flip back</span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

/* ───────── Studio: a block-print stamp pad ───────── */

type Motif = 'buti' | 'rosette' | 'leaf' | 'lotus'
const INKS = [
  { name: 'Madder red', c: '#a8172e' },
  { name: 'Indigo', c: '#1d2f6b' },
  { name: 'Marigold', c: '#d98a12' },
  { name: 'Leaf green', c: '#2f6b3b' },
]

function drawMotif(ctx: CanvasRenderingContext2D, m: Motif, x: number, y: number, s: number, ink: string) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s / 40, s / 40)
  ctx.fillStyle = ink
  ctx.strokeStyle = ink
  ctx.lineWidth = 1.6
  ctx.lineCap = 'round'
  // slight print irregularity
  ctx.globalAlpha = 0.82 + Math.random() * 0.14
  ctx.rotate((Math.random() - 0.5) * 0.06)
  if (m === 'buti') {
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(0, -2); ctx.stroke()
    ctx.beginPath(); ctx.ellipse(-5, 6, 5, 2.6, -0.6, 0, Math.PI * 2); ctx.fill()
    ctx.beginPath(); ctx.ellipse(5, 4, 5, 2.6, 0.6, 0, Math.PI * 2); ctx.fill()
    for (let a = 0; a < 5; a++) { ctx.save(); ctx.translate(0, -7); ctx.rotate((a * Math.PI * 2) / 5); ctx.beginPath(); ctx.ellipse(0, -4, 2.4, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore() }
  } else if (m === 'rosette') {
    for (let a = 0; a < 8; a++) { ctx.save(); ctx.rotate((a * Math.PI) / 4); ctx.beginPath(); ctx.ellipse(0, -9, 3, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore() }
    ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill()
    ctx.globalCompositeOperation = 'source-over'; ctx.beginPath(); ctx.arc(0, 0, 2, 0, Math.PI * 2); ctx.fill()
  } else if (m === 'leaf') {
    ctx.beginPath(); ctx.moveTo(0, 16); ctx.bezierCurveTo(-14, 4, -10, -12, 4, -16); ctx.bezierCurveTo(-2, -8, 2, 4, 0, 16); ctx.fill()
    ctx.beginPath(); ctx.arc(-2, -2, 3, 0, Math.PI * 2); ctx.globalCompositeOperation = 'destination-out'; ctx.fill(); ctx.globalCompositeOperation = 'source-over'
  } else {
    for (const [r, h] of [[0, 14], [-0.6, 11], [0.6, 11], [-1.1, 8], [1.1, 8]] as const) { ctx.save(); ctx.rotate(r); ctx.beginPath(); ctx.ellipse(0, -h / 2 - 2, 3.4, h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore() }
    ctx.fillRect(-10, 6, 20, 2)
  }
  ctx.restore()
}

export function StampPad() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [motif, setMotif] = useState<Motif>('buti')
  const [ink, setInk] = useState(INKS[0].c)
  const [repeat, setRepeat] = useState(true)
  const W = 960, H = 540, CELL = 60

  const clear = () => {
    const ctx = canvas.current?.getContext('2d'); if (!ctx) return
    ctx.fillStyle = '#f3e9d8'; ctx.fillRect(0, 0, W, H)
    ctx.fillStyle = 'rgba(120,90,60,0.05)'
    for (let i = 0; i < 1400; i++) ctx.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5) // cloth grain
  }
  useEffect(clear, [])

  const stampAt = (cx: number, cy: number) => {
    const ctx = canvas.current?.getContext('2d'); if (!ctx) return
    if (!repeat) { drawMotif(ctx, motif, cx, cy, 44, ink); return }
    // block printing: snap to the grid and repeat across it as a half-drop
    const col = Math.floor(cx / CELL), row = Math.floor(cy / CELL)
    const parity = (row + col) % 2
    for (let r = 0; r < Math.ceil(H / CELL); r++) for (let c = 0; c < Math.ceil(W / CELL); c++) {
      if ((r + c) % 2 !== parity) continue
      drawMotif(ctx, motif, c * CELL + CELL / 2, r * CELL + CELL / 2, 40, ink)
    }
  }
  const onClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const b = e.currentTarget.getBoundingClientRect()
    stampAt(((e.clientX - b.left) / b.width) * W, ((e.clientY - b.top) / b.height) * H)
  }

  const chip = 'rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors'
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div role="group" aria-label="Choose a block" className="flex flex-wrap gap-2">
          {(['buti', 'rosette', 'leaf', 'lotus'] as Motif[]).map((m) => (
            <button key={m} type="button" aria-pressed={motif === m} onClick={() => setMotif(m)}
              className={`${chip} capitalize ${motif === m ? 'border-ink bg-ink text-paper' : 'border-line hover:border-ink'}`}>{m}</button>
          ))}
        </div>
        <div role="group" aria-label="Choose an ink" className="flex gap-2">
          {INKS.map((k) => (
            <button key={k.c} type="button" aria-pressed={ink === k.c} aria-label={k.name} title={k.name} onClick={() => setInk(k.c)}
              className="h-8 w-8 rounded-full border-2" style={{ background: k.c, borderColor: ink === k.c ? 'var(--ink)' : 'transparent', outline: ink === k.c ? '2px solid var(--paper)' : 'none', outlineOffset: -4 }} />
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input id="stamp-repeat" type="checkbox" checked={repeat} onChange={(e) => setRepeat(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
          Repeat like a block print
        </label>
        <span className="ml-auto flex gap-4">
          <button type="button" className="tlink text-sm font-semibold" onClick={() => stampAt(W / 2, H / 2)}>Stamp the centre</button>
          <button type="button" className="tlink text-sm font-semibold" onClick={clear}>Clear cloth</button>
        </span>
      </div>
      <canvas ref={canvas} width={W} height={H} onClick={onClick} className="mt-5 block w-full cursor-crosshair border border-line"
        style={{ aspectRatio: `${W} / ${H}`, maxWidth: '100%' }} role="img" aria-label="Block-print stamp pad. Click the cloth to stamp the selected block." />
    </div>
  )
}
