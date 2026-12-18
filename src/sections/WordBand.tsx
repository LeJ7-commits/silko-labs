const WORDS = ['to‘lov', 'тўлов', 'оплата', 'shartnoma', 'шартнома', 'договор', 'qarz', 'қарз', 'долг']

/** A strip of finance words in two scripts and two languages. Scroll moves it. */
export function WordBand() {
  return (
    <div aria-hidden="true" className="band overflow-clip bg-ink py-5 font-doc text-[clamp(2.5rem,6vw,5.5rem)] leading-tight whitespace-nowrap text-paper">
      <div className="band-track flex w-max gap-[0.6em]">
        {[...WORDS, ...WORDS].map((word, i) => (
          <span key={i} className={['text-paper', 'text-saffron', 'text-hit'][i % 3]}>{word}</span>
        ))}
      </div>
    </div>
  )
}
