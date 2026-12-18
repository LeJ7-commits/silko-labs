import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { useMotion, useShow } from '../lib/motion.ts'
import { exactCount, search } from '../lib/uzbek.ts'
import { Hem, Title } from '../Moving.tsx'

// Written for this page. Not client documents.
const PAPERS = [
  { name: 'Contract', lang: 'uz-Latn', tilt: -4, text: 'To‘lov shartnoma imzolangan kundan boshlab 10 kun ichida amalga oshiriladi.' },
  { name: 'Letter', lang: 'uz-Cyrl', tilt: 3, text: 'Тўлов муддати 15 кунгача узайтирилди. Шартноманинг қолган шартлари ўзгармайди.' },
  // The last letter of "Shartnomа" is Cyrillic, as a scanner often leaves it.
  { name: 'Receipt', lang: 'uz', tilt: -2, text: "Оплата: 12 500 000 сум. To'lov qabul qilindi. Shartnom\u0430 №48. 3 kun." },
]

const WORDS = [
  { word: 'to‘lov', meaning: 'payment' },
  { word: 'шартнома', meaning: 'contract' },
  { word: 'kun', meaning: 'day' },
]

const START = PAPERS.map(() => ({ x: 0, y: 0 }))

function highlight(text: string, query: string): ReactNode[] {
  const parts: ReactNode[] = []
  let from = 0
  for (const { start, end } of search(text, query)) {
    parts.push(text.slice(from, start), <mark key={`${query}-${start}`} className="hit">{text.slice(start, end)}</mark>)
    from = end
  }
  return [...parts, text.slice(from)]
}

export function Papers() {
  const [query, setQuery] = useState(WORDS[0].word)
  const [moved, setMoved] = useState(START)
  const svg = useRef<SVGSVGElement>(null)
  const moving = useMotion()
  const [held, setHeld] = useState(-1)
  const stage = useRef<HTMLDivElement>(null)
  const grab = useRef({ x: 0, y: 0 })

  const found = PAPERS.reduce((sum, paper) => sum + search(paper.text, query).length, 0)
  const exact = PAPERS.reduce((sum, paper) => sum + exactCount(paper.text, query), 0)

  const { playing, stop } = useShow(stage, 3200, () => {
    const now = WORDS.findIndex(({ word }) => word === query)
    setQuery(WORDS[(now + 1) % WORDS.length].word)
  })
  const choose = (word: string) => {
    stop()
    setQuery(word)
  }

  // Tie a thread from each found word to the next one. Writes straight to the
  // SVG, because the papers sway and this runs on every frame.
  const tie = useCallback(() => {
    if (!stage.current || !svg.current) return
    const box = stage.current.getBoundingClientRect()
    const knots = [...stage.current.querySelectorAll('.sheet')].flatMap((sheet) => sheet.querySelector('mark')?.getBoundingClientRect() ?? [])
    const wide = matchMedia('(min-width: 64rem)').matches
    svg.current.querySelectorAll('path').forEach((path, i) => {
      const from = knots[i]
      const to = knots[i + 1]
      if (!from || !to) return path.removeAttribute('d')
      const beside = wide
      const x1 = (beside ? from.left + from.width / 2 : from.left) - box.left
      const y1 = (beside ? from.top : from.top + from.height / 2) - box.top
      const x2 = (beside ? to.left + to.width / 2 : to.left) - box.left
      const y2 = (beside ? to.top : to.top + to.height / 2) - box.top
      const bend = beside ? Math.min(90, (x2 - x1) / 4) : -30
      const high = Math.min(y1, y2) - 190
      path.setAttribute('d', `M${x1} ${y1}C${x1 + bend} ${beside ? high : y1} ${beside ? x2 - bend : x2 + bend} ${beside ? high : y2} ${x2} ${y2}`)
    })
  }, [])

  useEffect(tie, [tie, query, moved])
  useEffect(() => {
    let frame = 0
    let visible = false
    const loop = () => {
      tie()
      frame = visible && moving ? requestAnimationFrame(loop) : 0
    }
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame) loop()
    })
    const resized = new ResizeObserver(tie)
    seen.observe(stage.current!)
    resized.observe(stage.current!)
    document.fonts.ready.then(tie)
    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      resized.disconnect()
    }
  }, [tie, moving])

  const shift = (i: number, dx: number, dy: number) => {
    const limit = (n: number, max: number) => Math.max(-max, Math.min(max, n))
    setMoved((all) => all.map((at, n) => (n === i ? { x: limit(at.x + dx, 320), y: limit(at.y + dy, 130) } : at)))
  }
  const onDown = (i: number) => (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return
    stop()
    event.currentTarget.setPointerCapture(event.pointerId)
    grab.current = { x: event.clientX, y: event.clientY }
    setHeld(i)
  }
  const onMove = (i: number) => (event: PointerEvent) => {
    if (held !== i) return
    shift(i, event.clientX - grab.current.x, event.clientY - grab.current.y)
    grab.current = { x: event.clientX, y: event.clientY }
  }
  const onKey = (i: number) => (event: KeyboardEvent) => {
    const step = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[event.key]
    if (!step) return
    event.preventDefault()
    shift(i, step[0], step[1])
  }

  return (
    <section id="search" className="scene-section bg-saffron">
      <Hem color="saffron" />
      <div className="wrap py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <Title className="text-display max-w-[10ch]" text="Find one word in two scripts" />
          <div className="flex flex-wrap gap-3" role="group" aria-label="Select a word">
            {WORDS.map(({ word, meaning }) => (
              <button key={word} type="button" aria-pressed={query === word} onClick={() => choose(word)} className="chip">
                <span className="font-doc text-2xl">{word}</span> <span>{meaning}</span>
              </button>
            ))}
            <label className="chip chip-input">
              <span className="sr-only">Type a different word</span>
              <input name="query" type="search" autoComplete="off" spellCheck={false} maxLength={24} placeholder="Type a word…" value={WORDS.some((w) => w.word === query) ? '' : query} onChange={(event) => choose(event.target.value)} />
            </label>
          </div>
        </div>

        <div ref={stage} data-enter className="papers relative mt-12 grid gap-10 lg:mt-20 lg:grid-cols-3 lg:gap-14">
          {PAPERS.map((paper, i) => (
            <div key={paper.name} className={i === 1 ? 'lg:mt-20' : i === 2 ? 'lg:-mt-4' : ''} style={{ translate: `${moved[i].x}px ${moved[i].y}px`, zIndex: held === i ? 3 : 1 }}>
              <div className="sheet-sway" style={{ '--i': i } as CSSProperties}>
              <article
                className={`sheet ${held === i ? 'is-held' : ''}`}
                style={{ rotate: `${paper.tilt}deg` }}
                onPointerDown={onDown(i)}
                onPointerMove={onMove(i)}
                onPointerUp={() => setHeld(-1)}
                onPointerCancel={() => setHeld(-1)}
              >
                <button type="button" className="sheet-grip" aria-label={`Move the ${paper.name.toLowerCase()} with the arrow keys`} onKeyDown={onKey(i)}>{paper.name}</button>
                <p lang={paper.lang}>{highlight(paper.text, query)}</p>
              </article>
              </div>
            </div>
          ))}
          <svg key={query} ref={svg} className="threads" aria-hidden="true">
            {Array.from({ length: Math.max(0, found - 1) }, (_, i) => (
              <path key={i} pathLength={1} style={{ animationDelay: `${i * 160}ms` }} />
            ))}
          </svg>
        </div>

        <div className="mt-14 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 lg:mt-24">
          <p role={playing ? undefined : 'status'} className="text-title font-bold">
            {!query.trim() ? 'Type a word.' : found ? `We find ${found}. A standard search finds ${exact}.` : 'These samples do not have that word.'}
          </p>
          <p className="hidden lg:block">Move the papers. They are samples.</p>
          <p className="lg:hidden">These papers are samples.</p>
        </div>
      </div>
    </section>
  )
}
