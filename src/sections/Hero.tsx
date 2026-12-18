import { useRef, useState, type CSSProperties } from 'react'
import { pilotMail } from '../lib/contact.ts'
import { useShow } from '../lib/motion.ts'
import { Mark } from '../Mark.tsx'
import { Silk } from '../Silk.tsx'

const LINKS = [
  ['How it works', '#system'],
  ['Pilots', '#pilots'],
  ['Team', '#team'],
]

// The same word: English, Uzbek Latin, Uzbek Cyrillic.
const UZBEK = ['Uzbek', 'O‘zbek', 'Ўзбек']

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [form, setForm] = useState(0)
  useShow(ref, 2400, () => setForm((n) => (n + 1) % UZBEK.length), false)

  return (
    <section ref={ref} className="on-dark relative isolate flex min-h-svh flex-col overflow-clip bg-field text-paper">
      <Silk className="absolute inset-0 -z-10 size-full" />
      <header className="wrap flex min-h-20 items-center gap-x-6">
        <a href="#top" className="mr-auto flex items-center whitespace-nowrap gap-3 py-2 text-xl font-extrabold tracking-tight" translate="no">
          <Mark mono className="size-9" />
          Silko Labs
        </a>
        <nav aria-label="Main" className="flex items-center rounded-full bg-ink px-2 font-semibold">
          {LINKS.map(([name, href]) => (
            <a key={name} className="hidden px-4 py-3 hover:text-saffron md:block" href={href}>{name}</a>
          ))}
          <a className="px-4 py-3 hover:text-saffron" href="#contact">Contact</a>
        </nav>
      </header>
      <div className="wrap flex flex-1 flex-col justify-start pt-10 pb-28 lg:justify-center lg:pt-0">
        <h1 className="hero-title text-poster" aria-label="AI that reads Uzbek">
          <span aria-hidden="true">
            <span className="line">AI that</span>
            <span className="line">reads</span>
            <span className="line flip" key={form}>
              {[...UZBEK[form]].map((letter, i) => (
                <span key={i} style={{ '--i': i } as CSSProperties}>{letter}</span>
              ))}
            </span>
          </span>
        </h1>
        <p className="mt-6 max-w-[24ch] text-xl leading-snug font-semibold md:text-2xl">We make document tools for finance.</p>
        <a className="btn mt-8 self-start" href={pilotMail()}>Email us</a>
      </div>
    </section>
  )
}
