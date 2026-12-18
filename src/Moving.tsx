import type { CSSProperties } from 'react'
import { setMotion, useMotion } from './lib/motion.ts'

/** A heading whose words come up one after the other. */
export function Title({ text, className = '' }: { text: string; className?: string }) {
  return (
    <h2 data-enter className={`title ${className}`}>
      {text.split(' ').map((word, i) => (
        <span key={i}>
          <span className="word"><span style={{ '--i': i } as CSSProperties}>{word}</span></span>{' '}
        </span>
      ))}
    </h2>
  )
}

/** The cloth edge on top of a section. It waves over the section before it. */
export function Hem({ color }: { color: string }) {
  return (
    <svg className="hem" viewBox="0 0 2400 80" preserveAspectRatio="none" aria-hidden="true" style={{ color: `var(--color-${color})` }}>
      <path d="M0 81V40C100 0 200 0 300 40S500 80 600 40S800 0 900 40S1100 80 1200 40S1400 0 1500 40S1700 80 1800 40S2000 0 2100 40S2300 80 2400 40V81Z" fill="currentColor" />
    </svg>
  )
}

export function MotionButton() {
  const moving = useMotion()
  const label = moving ? 'Stop motion' : 'Start motion'
  return (
    <button type="button" className="motion-button" aria-label={label} title={label} onClick={() => setMotion(!moving)}>
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path d={moving ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5l11 7-11 7z'} fill="currentColor" />
      </svg>
    </button>
  )
}
