import { useRef, useState, type KeyboardEvent } from 'react'
import { digits } from '../lib/uzbek.ts'

const SCAN = [...'l25OOOOO']
const RIGHT = [...digits(SCAN.join(''))].map(Number)
const FIRST = RIGHT.map((digit, i) => (i === 3 ? 8 : digit))
const CLOTH = ['var(--color-saffron)', 'var(--color-madder)', 'var(--color-teal-bright)', 'var(--color-ink)']

function celebrate(root: HTMLElement) {
  for (let i = 0; i < 36; i++) {
    const bit = document.createElement('i')
    bit.className = 'bit'
    bit.style.background = CLOTH[i % CLOTH.length]
    root.append(bit)
    const angle = (i / 36) * Math.PI * 2
    const reach = 140 + Math.random() * 260
    bit
      .animate(
        [
          { transform: 'translate(0,0) rotate(0) scale(1)', opacity: 1 },
          { transform: `translate(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach * 0.6}px) rotate(200deg) scale(1)`, opacity: 1, offset: 0.6 },
          { transform: `translate(${Math.cos(angle) * reach * 1.1}px, ${Math.sin(angle) * reach * 0.6 + 190}px) rotate(420deg) scale(0.3)`, opacity: 0 },
        ],
        { duration: 1300 + Math.random() * 500, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      )
      .finished.finally(() => bit.remove())
  }
}

export function Digits() {
  const [line, setLine] = useState(FIRST)
  const stamp = useRef<HTMLDivElement>(null)
  const wrong = line.findIndex((digit, i) => digit !== RIGHT[i])
  const ok = wrong === -1

  const turn = (i: number, by: number) => {
    const next = line.map((digit, n) => (n === i ? (digit + by + 10) % 10 : digit))
    setLine(next)
    const still = document.documentElement.dataset.motion === 'off' || (!document.documentElement.dataset.motion && matchMedia('(prefers-reduced-motion: reduce)').matches)
    if (!still && next.every((digit, n) => digit === RIGHT[n])) celebrate(stamp.current!)
  }
  const onKey = (i: number) => (event: KeyboardEvent) => {
    const by = { ArrowUp: 1, ArrowDown: -1 }[event.key]
    if (!by) return
    event.preventDefault()
    turn(i, by)
  }
  const newError = () => {
    const at = Math.floor(Math.random() * RIGHT.length)
    const by = 1 + Math.floor(Math.random() * 9)
    setLine(RIGHT.map((digit, i) => (i === at ? (digit + by) % 10 : digit)))
  }

  return (
    <section className="overflow-clip bg-paper-2">
      <div className="wrap py-16 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 className="text-display max-w-[10ch]">Correct the wrong digit</h2>
          <p className="max-w-[30ch] text-lg">The scan has letters in place of digits. The software compares each digit.</p>
        </div>

        <div className="reels mt-24 xl:mt-16">
          <p className="sr-only">The scan shows 12 500 000 soums.</p>
          <div className="reel-row scan" aria-hidden="true">
            {SCAN.map((char, i) => <span key={i}>{char}</span>)}
          </div>
          <div className="reel-row">
            {line.map((digit, i) => (
              <div key={i} className={`reel ${digit === RIGHT[i] ? '' : 'is-wrong'}`}>
                <button type="button" tabIndex={-1} aria-label={`Digit ${i + 1} up`} onClick={() => turn(i, 1)}><Arrow up /></button>
                <div role="spinbutton" tabIndex={0} aria-label={`Digit ${i + 1}`} aria-valuenow={digit} aria-valuemin={0} aria-valuemax={9} onKeyDown={onKey(i)} className="reel-window">
                  <div className="reel-strip" style={{ transform: `translateY(${-digit * 10}%)` }} aria-hidden="true">
                    {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
                  </div>
                </div>
                <button type="button" tabIndex={-1} aria-label={`Digit ${i + 1} down`} onClick={() => turn(i, -1)}><Arrow /></button>
              </div>
            ))}
          </div>
          <div ref={stamp} className="stamp-box">
            <div key={String(ok)} className={`stamp ${ok ? 'is-ok' : ''}`} aria-hidden="true">{ok ? 'Correct' : 'Stop'}</div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p role="status" className="text-title font-bold">
            {ok ? 'All digits agree.' : `Digit ${wrong + 1} does not agree.`}
          </p>
          <button type="button" className="chip" onClick={newError}>Make a new error</button>
        </div>
      </div>
    </section>
  )
}

const Arrow = ({ up = false }: { up?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`mx-auto size-6 ${up ? 'rotate-180' : ''}`}>
    <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.5" />
  </svg>
)
