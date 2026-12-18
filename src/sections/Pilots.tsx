import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { pilotMail } from '../lib/contact.ts'
import { useShow } from '../lib/motion.ts'
import { Hem, Title } from '../Moving.tsx'

// Six cases in the order they arrived. A higher number is more urgent.
const CASES = [34, 88, 21, 62, 97, 48]
const URGENT = 80

function Checker() {
  return (
    <svg viewBox="0 0 300 220" className="pilot-art checker" aria-hidden="true">
      <rect x="60" y="8" width="180" height="204" rx="26" fill="var(--color-sheet)" />
      {[40, 70, 100, 130].map((y, i) => (
        <g key={y} style={{ '--i': i } as CSSProperties}>
          <rect x="112" y={y - 5} width={[100, 76, 92, 60][i]} height="9" rx="4.5" fill="var(--color-rule)" />
          <path className="tick" d={`M80 ${y}l7 7 13-15`} pathLength={1} />
        </g>
      ))}
      <g className="missing">
        <rect x="78" y="156" width="144" height="38" rx="19" fill="none" stroke="var(--color-madder)" strokeWidth="3" strokeDasharray="8 6" />
        <text x="150" y="181" textAnchor="middle" fill="var(--color-madder)" fontSize="17" fontWeight="700">No signature</text>
      </g>
    </svg>
  )
}

function Triage() {
  const order = [...CASES].sort((a, b) => b - a)
  return (
    <svg viewBox="0 0 300 220" className="pilot-art triage" aria-hidden="true">
      {CASES.map((risk, i) => {
        const urgent = risk > URGENT
        return (
          <g key={risk} style={{ '--y0': `${i * 37}px`, '--y1': `${order.indexOf(risk) * 37}px`, '--i': i } as CSSProperties}>
            <rect width="300" height="31" rx="15.5" fill="var(--color-ink-2)" />
            <rect width={risk * 3} height="31" rx="15.5" fill={urgent ? 'var(--color-saffron)' : 'var(--color-muted)'} />
            <text x="16" y="21" fontSize="15" fontWeight="700" fill={urgent ? 'var(--color-ink)' : 'var(--color-paper)'}>{urgent ? 'Urgent' : 'Can wait'}</text>
          </g>
        )
      })}
    </svg>
  )
}

function Tracker() {
  const rows = [22, 66, 110, 154, 198]
  return (
    <svg viewBox="0 0 300 220" className="pilot-art tracker" aria-hidden="true">
      {rows.map((y, i) => (
        <g key={y} className={i % 2 ? '' : 'is-changed'} style={{ '--i': i } as CSSProperties}>
          <path d={`M78 110C150 110 130 ${y} 206 ${y}`} pathLength={1} />
          <rect x="206" y={y - 16} width="76" height="32" rx="16" />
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
        <a className="link whitespace-nowrap" href="https://www.uzdaily.uz/en/fraud-losses-in-uzbekistan-reach-2783bn-soums-in-2026/">278 billion soums</a> from January to September 2026.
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
  const { stop } = useShow(ref, 4200, () => setOpen((n) => (n + 1) % PILOTS.length))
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
                <button type="button" aria-expanded={open === i} onClick={() => choose(i)} className="text-left">{pilot.name}</button>
              </h3>
              <div className="panel-text">{pilot.text}</div>
              <a className="btn" href={pilotMail(pilot.name)} aria-label={`Email us about ${pilot.name}`}>Email us</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
