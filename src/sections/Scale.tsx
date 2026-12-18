import { useRef, useState } from 'react'
import { useShow } from '../lib/motion.ts'
import { Hem, Title } from '../Moving.tsx'

// Parameters in billions. Scores: UzLiB "All" column, LEADERBOARD.md, 18 Dec 2026.
const SMALL = { name: 'NeuronAI', note: 'More Uzbek training', size: 4, score: 66 }
const LARGE = { name: 'Qwen3.5', note: 'Standard training', size: 397, score: 41 }

// Circle area is in proportion to the value in both views.
const scaleFor = { size: (n: number) => Math.sqrt(n / 397), score: (n: number) => 0.92 * Math.sqrt(n / 66) }

export function Scale() {
  const [view, setView] = useState<'size' | 'score'>('score')
  const ref = useRef<HTMLDivElement>(null)
  const { stop } = useShow(ref, 2800, () => setView((now) => (now === 'size' ? 'score' : 'size')))
  const choose = (next: 'size' | 'score') => {
    stop()
    setView(next)
  }

  return (
    <section className="scene-section bg-paper">
      <Hem color="paper" />
      <div className="wrap py-16 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <Title className="text-display max-w-[11ch]" text="The small model wins" />
          <div className="switch" role="group" aria-label="Compare the models by">
            <button type="button" aria-pressed={view === 'size'} onClick={() => choose('size')}>Size</button>
            <button type="button" aria-pressed={view === 'score'} onClick={() => choose('score')}>Uzbek test</button>
          </div>
        </div>

        <div ref={ref} className="mt-10 grid grid-cols-2 gap-x-4 md:gap-x-12">
          {[SMALL, LARGE].map((model) => (
            <div key={model.name} className="text-center">
              <div className="orb-box">
                <div className={`orb ${model === SMALL ? 'orb-ikat' : 'bg-ink'}`} style={{ scale: String(scaleFor[view](model[view])) }} />
              </div>
              <p className={`fact mt-4 ${view === 'size' ? 'is-big' : ''}`}><b>{model.size}</b> billion parameters</p>
              <p className={`fact ${view === 'score' ? 'is-big' : ''}`}><b>{model.score}%</b> correct answers</p>
              <p className="mt-3 text-title font-bold">{model.name}</p>
              <p className="text-ink-2">{model.note}</p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-[60ch] text-center text-ink-2">
          We use this method. These models are not ours. The best closed model has 85% in{' '}
          <a className="link" href="https://github.com/tahrirchi/uzlib/blob/main/LEADERBOARD.md">the same test</a> (18 December 2026).
        </p>
      </div>
    </section>
  )
}
