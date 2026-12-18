import type { CSSProperties } from 'react'
import { Hem, Title } from '../Moving.tsx'

// Each thread carries one raw value in and one clean value out.
const THREADS = [
  { raw: 'Тўлов', clean: 'to‘lov', lane: 0 },
  { raw: 'l5 кун', clean: '15 kun', lane: 2 },
  { raw: 'ШАРТНОМА', clean: 'shartnoma', lane: 4 },
  { raw: 'to`lov', clean: 'to‘lov', lane: 1 },
  { raw: 'Shartnоma', clean: 'shartnoma', lane: 5 },
  { raw: '15 KUN', clean: '15 kun', lane: 3 },
]
const COLORS = ['var(--color-saffron)', 'var(--color-hit)', 'var(--color-madder-light)']

type Size = { w: number; h: number; chip: number; tall: number; font: number; loom: number }
const WIDE: Size = { w: 1280, h: 460, chip: 168, tall: 48, font: 27, loom: 120 }
const SMALL: Size = { w: 390, h: 420, chip: 92, tall: 34, font: 15.5, loom: 46 }

function Threads({ w, h, chip, tall, font, loom, className }: Size & { className: string }) {
  const mid = w / 2
  const row = (i: number) => (h / 6) * (i + 0.5)
  // Keeps every word inside the frame.
  const inside = (y: number) => Math.max(tall * 0.7, Math.min(h - tall * 0.7, y))
  const label = (text: string) => (
    <>
      <rect x={-chip / 2} y={-tall / 2} width={chip} height={tall} rx={4} />
      <text textAnchor="middle" y={font * 0.33} fontSize={font}>{text}</text>
    </>
  )
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`loom ${className}`} data-live aria-hidden="true">
      {THREADS.map(({ raw, clean, lane }, i) => {
        const from = row(i)
        const to = row(lane)
        const swing = (i < 3 ? 1 : -1) * h * 0.2
        const into = `M${-chip} ${from}C${mid * 0.25} ${inside(from + swing)} ${mid * 0.45} ${inside(to - swing)} ${mid * 0.66} ${inside(to - swing * 0.4)}S${mid * 0.88} ${to} ${mid} ${to}`
        const out = `M${mid} ${to}H${w + chip}`
        const color = COLORS[Math.floor(lane / 2)]
        return (
          <g key={raw} style={{ '--c': color, '--i': i } as CSSProperties}>
            <path className="strand" d={into} />
            <path className="strand is-clean" d={out} />
            {[0, 1].map((n) => (
              <g key={n} style={{ '--n': n } as CSSProperties}>
                <g className="chip-raw" style={{ offsetPath: `path("${into}")` }}>{label(raw)}</g>
                <g className="chip-clean" style={{ offsetPath: `path("${out}")` }}>{label(clean)}</g>
              </g>
            ))}
          </g>
        )
      })}
      <svg x={mid - loom / 2} y={0} width={loom} height={h} viewBox={`0 0 120 ${(h * 120) / loom}`} preserveAspectRatio="xMidYMin slice">
        <rect width="120" height="2000" fill="var(--color-madder)" />
        <g className="loom-cloth">
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`translate(60 ${i * 120 - 60})`}>
              <path d="M0-58L52 0 0 58-52 0Z" fill="var(--color-saffron)" />
              <path d="M0-40L35 0 0 40-35 0Z" fill="var(--color-ink)" />
              <path d="M0-24L20 0 0 24-20 0Z" fill="var(--color-paper)" />
            </g>
          ))}
        </g>
      </svg>
    </svg>
  )
}

/** Tangled threads of mixed spellings go through the loom and come out straight. */
export function Loom() {
  return (
    <section className="scene-section on-dark bg-ink text-paper">
      <Hem color="ink" />
      <div className="wrap pt-16 md:pt-28">
        <Title className="text-display max-w-[13ch]" text="First we clean your data" />
      </div>
      <div className="mt-10 md:mt-14">
        <Threads {...WIDE} className="hidden md:block" />
        <Threads {...SMALL} className="md:hidden" />
      </div>
      <div className="wrap grid grid-cols-2 gap-6 pt-8 pb-24 md:pb-36">
        <div>
          <h3 className="text-title">Your data</h3>
          <p className="mt-1 text-lg text-field-text">Two scripts, many spellings</p>
        </div>
        <div className="text-right">
          <h3 className="text-title text-saffron">Clean data</h3>
          <p className="mt-1 text-lg text-field-text">One spelling, ready for AI</p>
        </div>
      </div>
    </section>
  )
}
