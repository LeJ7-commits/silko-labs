import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useShow } from '../lib/motion.ts'
import { Hem, Title } from '../Moving.tsx'

// 40 cases in mixed order. A higher number is more urgent.
const CASES = Array.from({ length: 40 }, (_, i) => (i * 17 + 5) % 40)
const URGENT = 5

function Checker() {
  return (
    <svg viewBox="0 0 300 220" className="pilot-art checker">
      <rect x="60" y="8" width="180" height="204" rx="4" fill="var(--color-sheet)" />
      {[40, 70, 100, 130].map((y, i) => (
        <g key={y} style={{ '--i': i } as CSSProperties}>
          <rect x="112" y={y - 5} width={[100, 76, 92, 60][i]} height="9" fill="var(--color-rule)" />
          <path className="tick" d={`M80 ${y}l7 7 13-15`} pathLength={1} />
        </g>
      ))}
      <g className="missing">
        <rect x="78" y="156" width="144" height="38" rx="3" fill="none" stroke="var(--color-madder)" strokeWidth="3" strokeDasharray="8 6" />
        <text x="150" y="181" textAnchor="middle" fill="var(--color-madder)" fontSize="17" fontWeight="700">No signature</text>
      </g>
    </svg>
  )
}

function Triage() {
  return (
    <svg viewBox="0 0 300 220" className="pilot-art triage">
      {CASES.map((rank, i) => {
        const place = (n: number) => ({ x: 24 + (n % 8) * 36, y: 24 + Math.floor(n / 8) * 42 })
        const from = place(i)
        const to = place(39 - rank)
        const style = { '--x0': `${from.x}px`, '--y0': `${from.y}px`, '--x1': `${to.x}px`, '--y1': `${to.y}px`, '--i': i } as CSSProperties
        return <circle key={i} r={rank >= 40 - URGENT ? 16 : 12} style={style} fill={rank >= 40 - URGENT ? 'var(--color-saffron)' : 'var(--color-field-text)'} opacity={rank >= 40 - URGENT ? 1 : 0.35} />
      })}
    </svg>
  )
}

function Tracker() {
  const rows = [22, 66, 110, 154, 198]
  return (
    <svg viewBox="0 0 300 220" className="pilot-art tracker">
      {rows.map((y, i) => (
        <g key={y} className={i % 2 ? '' : 'is-changed'} style={{ '--i': i } as CSSProperties}>
          <path d={`M78 110C150 110 130 ${y} 206 ${y}`} pathLength={1} />
          <rect x="206" y={y - 16} width="76" height="32" rx="3" />
        </g>
      ))}
      <circle cx="46" cy="110" r="34" fill="var(--color-ink)" />
      <text x="46" y="116" textAnchor="middle" fill="var(--color-paper)" fontSize="17" fontWeight="700">Rule</text>
    </svg>
  )
}

const PILOTS: { name: string; text: ReactNode; art: ReactNode; tone: string }[] = [
  { name: 'Document check', text: 'It finds data that is missing or incorrect.', art: <Checker />, tone: 'on-dark bg-field text-paper' },
  {
    name: 'Fraud cases',
    text: (
      <>
        It puts urgent cases first. Fraud cost people in Uzbekistan{' '}
        <a className="link" href="https://www.uzdaily.uz/en/fraud-losses-in-uzbekistan-reach-2783bn-soums-in-2026/">278 billion soums</a> from January to September 2026.
      </>
    ),
    art: <Triage />,
    tone: 'on-dark bg-ink text-paper',
  },
  { name: 'New rules', text: 'It shows which documents a new rule changes.', art: <Tracker />, tone: 'bg-saffron text-ink' },
]

export function Pilots() {
  const [open, setOpen] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const { stop } = useShow(ref, 2000, () => setOpen((n) => (n + 1) % PILOTS.length))
  const choose = (i: number) => {
    stop()
    setOpen(i)
  }
  return (
    <section id="pilots" className="scene-section bg-paper-2">
      <Hem color="paper-2" />
      <div className="wrap py-16 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <Title className="text-display max-w-[9ch]" text="Select your first pilot" />
          <p className="max-w-[28ch] text-lg">We are a new company. You can be our first partner.</p>
        </div>
        <div ref={ref} data-enter className="panels mt-12" data-open={open}>
          {PILOTS.map((pilot, i) => (
            <article key={pilot.name} className={`panel ${pilot.tone} ${open === i ? 'is-open' : ''}`} onPointerEnter={(event) => event.pointerType === 'mouse' && choose(i)}>
              <div className="panel-art" aria-hidden="true">{pilot.art}</div>
              <h3>
                <button type="button" aria-expanded={open === i} onClick={() => choose(i)} className="text-section text-left">{pilot.name}</button>
              </h3>
              <div className="panel-text">{pilot.text}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
