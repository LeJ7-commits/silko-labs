import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { exactCount, search } from '../lib/uzbek.ts'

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

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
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
  const [threads, setThreads] = useState<string[]>([])
  const [held, setHeld] = useState(-1)
  const stage = useRef<HTMLDivElement>(null)
  const grab = useRef({ x: 0, y: 0 })

  const found = PAPERS.reduce((sum, paper) => sum + search(paper.text, query).length, 0)
  const exact = PAPERS.reduce((sum, paper) => sum + exactCount(paper.text, query), 0)

  // Tie a thread from each found word to the next one.
  const tie = useCallback(() => {
    const box = stage.current?.getBoundingClientRect()
    if (!box) return
    const knots = [...stage.current!.querySelectorAll('mark')].map((mark) => mark.getBoundingClientRect())
    setThreads(
      knots.slice(1).map((to, i) => {
        const from = knots[i]
        const beside = to.left > from.right
        const [x1, y1] = beside ? [from.left + from.width / 2, from.top] : [from.left, from.top + from.height / 2]
        const [x2, y2] = beside ? [to.left + to.width / 2, to.top] : [to.left, to.top + to.height / 2]
        const sag = beside ? Math.min(90, (x2 - x1) / 4) : 30
        const [a, b] = beside ? [`${x1 - box.left + sag} ${Math.min(y1, y2) - box.top - 190}`, `${x2 - box.left - sag} ${Math.min(y1, y2) - box.top - 190}`] : [`${x1 - box.left - sag} ${y1 - box.top}`, `${x2 - box.left - sag} ${y2 - box.top}`]
        return `M${x1 - box.left} ${y1 - box.top}C${a} ${b} ${x2 - box.left} ${y2 - box.top}`
      }),
    )
  }, [])

  useBrowserLayoutEffect(tie, [tie, query, moved])
  useEffect(() => {
    const observer = new ResizeObserver(tie)
    observer.observe(stage.current!)
    document.fonts.ready.then(tie)
    return () => observer.disconnect()
  }, [tie])

  const shift = (i: number, dx: number, dy: number) => {
    const limit = (n: number, max: number) => Math.max(-max, Math.min(max, n))
    setMoved((all) => all.map((at, n) => (n === i ? { x: limit(at.x + dx, 320), y: limit(at.y + dy, 130) } : at)))
  }
  const onDown = (i: number) => (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return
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
    <section id="search" className="overflow-clip bg-saffron">
      <div className="wrap py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h2 className="text-display max-w-[10ch]">Find one word in two scripts</h2>
          <div className="flex flex-wrap gap-3" role="group" aria-label="Select a word">
            {WORDS.map(({ word, meaning }) => (
              <button key={word} type="button" aria-pressed={query === word} onClick={() => setQuery(word)} className="chip">
                <span className="font-doc text-2xl">{word}</span> <span>{meaning}</span>
              </button>
            ))}
            <label className="chip chip-input">
              <span className="sr-only">Type a different word</span>
              <input name="query" type="search" autoComplete="off" spellCheck={false} maxLength={24} placeholder="Type a word…" value={WORDS.some((w) => w.word === query) ? '' : query} onChange={(event) => setQuery(event.target.value)} />
            </label>
          </div>
        </div>

        <div ref={stage} className="relative mt-12 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-14">
          {PAPERS.map((paper, i) => (
            <div key={paper.name} className={i === 1 ? 'md:mt-20' : i === 2 ? 'md:-mt-4' : ''} style={{ translate: `${moved[i].x}px ${moved[i].y}px`, zIndex: held === i ? 3 : 1 }}>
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
          ))}
          <svg key={query} className="threads" aria-hidden="true">
            {threads.map((d, i) => (
              <path key={i} d={d} pathLength={1} style={{ animationDelay: `${i * 140}ms` }} />
            ))}
          </svg>
        </div>

        <div className="mt-14 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 md:mt-24">
          <p role="status" className="text-title font-bold">
            {!query.trim() ? 'Type a word.' : found ? `We find ${found}. A standard search finds ${exact}.` : 'These samples do not have that word.'}
          </p>
          <p className="hidden md:block">Move the papers. They are samples.</p>
          <p className="md:hidden">These papers are samples.</p>
        </div>
      </div>
    </section>
  )
}
