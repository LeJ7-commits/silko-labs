import { LOWER, UPPER } from './lib/mark-paths.ts'

/** The brand mark. `mono` sets both halves in the current text colour. */
export function Mark({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <svg viewBox="0 0 1000 1000" className={className} aria-hidden="true">
      <path className="upper" d={UPPER} fill={mono ? 'currentColor' : 'var(--color-teal-bright)'} />
      <path className="lower" d={LOWER} fill={mono ? 'currentColor' : 'var(--color-teal)'} />
    </svg>
  )
}
