import { Hem } from '../Moving.tsx'

const ROWS = [
  ['to‘lov', 'тўлов', 'оплата', 'shartnoma', 'шартнома', 'договор'],
  ['qarz', 'қарз', 'долг', 'hisob', 'ҳисоб', 'счёт', 'foiz', 'фоиз', 'процент'],
]

/** Finance words in two scripts and two languages, always on the move. */
export function WordBand() {
  return (
    <div aria-hidden="true" className="band relative bg-ink py-6 font-doc text-[clamp(2.5rem,6vw,5.5rem)] leading-tight whitespace-nowrap">
      <Hem color="ink" />
      {ROWS.map((words, row) => (
        <div key={row} className="overflow-x-clip">
          <div className={`band-track flex w-max ${row ? 'is-back' : ''}`}>
            {[...words, ...words, ...words, ...words].map((word, i) => (
              <span key={i} className={`pr-[0.6em] ${['text-paper', 'text-saffron', 'text-hit'][(i + row) % 3]}`}>{word}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
