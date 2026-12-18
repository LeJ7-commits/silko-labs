import { useState } from 'react'
import { digits } from '../lib/uzbek.ts'

const SCANNED = 'l2 5OO OOO'
const CORRECT = '12 500 000'
const WRONG = '12 600 000'

function verdict(corrected: string): { ok: boolean; text: string } {
  if (/\p{L}/u.test(corrected)) return { ok: false, text: 'Stopped. The repaired line still has a letter in it.' }
  const before = digits(SCANNED)
  const after = digits(corrected)
  if (before === after) return { ok: true, text: 'Passed. Every digit matches the scan.' }
  if (after.length !== before.length) {
    return { ok: false, text: `Stopped. The scan has ${before.length} digits, this line has ${after.length}.` }
  }
  const i = [...before].findIndex((digit, index) => digit !== after[index])
  return { ok: false, text: `Stopped. Digit ${i + 1} is ${before[i]} in the scan and ${after[i]} here.` }
}

export function NumberCheck() {
  const [corrected, setCorrected] = useState(CORRECT)
  const result = verdict(corrected)
  const isCorrect = corrected === CORRECT

  return (
    <section className="bg-paper-2">
      <div className="wrap py-20 md:py-28">
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
          <h2 className="text-section lg:col-span-7">A cleaned-up scan must keep its numbers</h2>
          <p className="max-w-[46ch] self-end text-ink-2 lg:col-span-5">
            Scanners read zeros as letters. When software repairs the text, a separate check compares every digit before anyone relies on it.
          </p>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-8 border-t-2 border-ink pt-8 lg:grid-cols-2">
          <div>
            <p className="font-semibold">What the scanner read</p>
            <p className="mt-3 font-doc text-[clamp(2rem,1rem+4.4vw,4.25rem)] leading-tight whitespace-nowrap">
              {SCANNED} <span lang="uz-Cyrl">сўм</span>
            </p>
          </div>
          <div>
            <label htmlFor="amount" className="font-semibold">The repaired line. Change a digit.</label>
            <div className="mt-3 flex items-baseline gap-[0.25em] font-doc text-[clamp(2rem,1rem+4.4vw,4.25rem)] leading-tight">
              <input
                id="amount"
                name="amount"
                inputMode="numeric"
                autoComplete="off"
                spellCheck={false}
                maxLength={12}
                value={corrected}
                onChange={(event) => setCorrected(event.target.value)}
                aria-describedby="verdict"
                className="w-[5.6em] min-w-0 border-b-2 border-muted bg-transparent outline-offset-4"
              />
              <span lang="uz-Cyrl">сўм</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex min-h-14 flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p id="verdict" role="status" className={`text-title font-bold ${result.ok ? 'text-teal' : 'text-stop'}`}>
            {result.text}
          </p>
          <button
            type="button"
            className="link min-h-11 font-semibold"
            onClick={() => setCorrected(isCorrect ? WRONG : CORRECT)}
          >
            {isCorrect ? 'Show a wrong repair' : 'Restore the right amount'}
          </button>
        </div>
      </div>
    </section>
  )
}
