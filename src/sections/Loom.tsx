import type { CSSProperties } from 'react'
import { Hem, Title } from '../Moving.tsx'
import { Silk } from '../Silk.tsx'

// Each thread carries one raw value in and one clean value out. `turn` sets when
// its words travel: threads that cross have different turns, so words never meet.
const THREADS = [
  { raw: 'Тўлов', clean: 'to‘lov', lane: 0, turn: 0.1 },
  { raw: 'l5 кун', clean: '15 kun', lane: 2, turn: 0.02 },
  { raw: 'ШАРТНОМА', clean: 'shartnoma', lane: 4, turn: 0 },
  { raw: 'to`lov', clean: 'to‘lov', lane: 1, turn: 0.27 },
  { raw: 'Shartnоma', clean: 'shartnoma', lane: 5, turn: 0.05 },
  { raw: '15 KUN', clean: '15 kun', lane: 3, turn: 0.29 },
]
const COLORS = ['var(--color-saffron)', 'var(--color-hit)', 'var(--color-madder-light)']

type Size = { w: number; h: number; tall: number; font: number; loom: number; words: number }
const WIDE: Size = { w: 1280, h: 480, tall: 50, font: 28, loom: 132, words: 2 }
const SMALL: Size = { w: 390, h: 420, tall: 34, font: 16, loom: 58, words: 1 }

function Threads({ w, h, tall, font, loom, words, className }: Size & { className: string }) {
  const mid = w / 2
  const row = (i: number) => (h / 6) * (i + 0.5)
  const edge = font * 5
  return (
    <div className={`relative ${className}`} data-live aria-hidden="true">
      <svg viewBox={`0 0 ${w} ${h}`} className="loom">
        {THREADS.map(({ raw, clean, lane, turn }, i) => {
          const from = row(i)
          const to = row(lane)
          const into = `M${-edge} ${from}C${mid * 0.3} ${from} ${mid * 0.45} ${to} ${mid} ${to}`
          const out = `M${mid} ${to}H${w + edge}`
          const pill = clean.length * font * 0.5 + tall
          return (
            <g key={raw} style={{ '--c': COLORS[Math.floor(lane / 2)] } as CSSProperties}>
              <path className="strand" d={into} />
              <path className="strand is-clean" d={out} />
              {Array.from({ length: words }, (_, n) => (
                <g key={n} style={{ '--at': (turn * 2 + n) / words } as CSSProperties}>
                  <g className="word-raw" style={{ offsetPath: `path("${into}")` }}>
                    <text textAnchor="middle" y={font * 0.33} fontSize={font} transform={`rotate(${[-7, 5, -4, 8, -6, 4][i]})`}>{raw}</text>
                  </g>
                  <g className="word-clean" style={{ offsetPath: `path("${out}")` }}>
                    <rect x={-pill / 2} y={-tall / 2} width={pill} height={tall} rx={tall / 2} />
                    <text textAnchor="middle" y={font * 0.33} fontSize={font}>{clean}</text>
                  </g>
                </g>
              ))}
            </g>
          )
        })}
      </svg>
      <div className="spool" style={{ width: `${(loom / w) * 100}%` }}>
        <Silk cover className="absolute inset-0 size-full" />
      </div>
    </div>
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
