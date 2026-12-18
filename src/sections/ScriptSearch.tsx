import { useDeferredValue, useState, type ReactNode } from 'react'
import { exactCount, search, type Range } from '../lib/uzbek.ts'

// Written for this page. Not client documents.
const DOCUMENTS = [
  {
    name: 'Contract',
    script: 'Latin',
    lang: 'uz-Latn',
    text: 'To‘lov shartnoma imzolangan kundan boshlab 10 kun ichida amalga oshiriladi. Bank to‘lovni kechiktirsa, mijozga xabar beradi.',
  },
  {
    name: 'Letter',
    script: 'Cyrillic',
    lang: 'uz-Cyrl',
    text: 'Тўлов муддати 15 кунгача узайтирилди. Шартноманинг қолган шартлари ўзгармайди.',
  },
  {
    name: 'Scanned receipt',
    script: 'Uzbek and Russian',
    lang: 'uz',
    // The last letter of "Shartnomа" is Cyrillic, as a scanner often leaves it.
    text: "Оплата: 12 500 000 сум. To'lov qabul qilindi. Shartnom\u0430 №48.",
  },
]

const EXAMPLES = [
  { word: 'to‘lov', meaning: 'payment' },
  { word: 'шартнома', meaning: 'contract' },
  { word: 'kun', meaning: 'day' },
]

function highlight(text: string, hits: Range[], query: string): ReactNode[] {
  const parts: ReactNode[] = []
  let from = 0
  for (const { start, end } of hits) {
    parts.push(
      text.slice(from, start),
      <mark key={`${query}-${start}`} className="hit">{text.slice(start, end)}</mark>,
    )
    from = end
  }
  parts.push(text.slice(from))
  return parts
}

export function ScriptSearch() {
  const [input, setInput] = useState(EXAMPLES[0].word)
  const query = useDeferredValue(input)

  const results = DOCUMENTS.map((doc) => ({ ...doc, hits: search(doc.text, query) }))
  const found = results.reduce((sum, doc) => sum + doc.hits.length, 0)
  const exact = DOCUMENTS.reduce((sum, doc) => sum + exactCount(doc.text, query), 0)

  return (
    <div className="mt-9 rounded-md bg-sheet text-ink lg:mt-12" id="search">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-rule px-5 py-4 md:px-7">
        <label htmlFor="query" className="font-semibold">Search one word</label>
        <input
          id="query"
          name="query"
          type="search"
          autoComplete="off"
          spellCheck={false}
          maxLength={40}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          className="h-12 min-w-0 flex-1 basis-52 rounded-sm border border-muted bg-sheet px-4 font-doc text-xl outline-offset-0 focus-visible:outline-teal"
        />
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          {EXAMPLES.map(({ word, meaning }) => (
            <button
              key={word}
              type="button"
              aria-pressed={input === word}
              onClick={() => setInput(word)}
              className="min-h-11 rounded-sm text-left leading-tight aria-pressed:text-teal focus-visible:outline-teal"
            >
              <span className="link font-doc text-lg">{word}</span>{' '}
              <span className="text-sm text-muted">{meaning}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3">
        {results.map((doc) => (
          <article key={doc.name} className="border-rule px-5 py-5 not-first:border-t md:px-7 md:py-6 md:not-first:border-t-0 md:not-first:border-l">
            <h2 className="text-sm font-bold">
              {doc.name} <span className="font-normal text-muted">{doc.script}</span>
            </h2>
            <p lang={doc.lang} className="sample mt-2 font-doc text-lg leading-relaxed">{highlight(doc.text, doc.hits, query)}</p>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-rule px-5 py-4 md:px-7">
      <p role="status" className="font-semibold">
        {query.trim() === '' ? (
          'Type a word in either alphabet.'
        ) : found === 0 ? (
          'No match in these three sample documents. Try one of the words above.'
        ) : (
          <>
            Found {found} {found === 1 ? 'time' : 'times'} across both alphabets.{' '}
            <span className="font-normal text-muted">An exact text search finds {exact}.</span>
          </>
        )}
      </p>
      <p className="text-sm leading-[1.7rem] text-muted">Sample documents. This demo matches spelling only.</p>
      </div>
    </div>
  )
}
