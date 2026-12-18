import { PILOT_MAILTO } from '../lib/contact.ts'
import { setMotion, useMotion } from '../lib/motion.ts'
import { Mark } from '../Mark.tsx'
import { Silk } from '../Silk.tsx'

const LINKS = [
  ['Search', '#search'],
  ['Pilots', '#pilots'],
  ['Team', '#team'],
]

export function Hero() {
  const moving = useMotion()
  return (
    <section className="on-dark relative isolate flex min-h-svh flex-col overflow-clip bg-field text-paper">
      <Silk className="absolute inset-0 -z-10 size-full" />
      <header className="wrap flex min-h-20 items-center gap-x-6">
        <a href="#top" className="mr-auto flex items-center gap-3 py-2 text-xl font-extrabold tracking-tight" translate="no">
          <Mark mono className="size-9" />
          Silko Labs
        </a>
        <div className="flex items-center rounded-full bg-ink px-2 font-semibold">
          <nav aria-label="Main" className="hidden md:flex">
            {LINKS.map(([name, href]) => (
              <a key={name} className="px-4 py-3 hover:text-saffron" href={href}>{name}</a>
            ))}
          </nav>
          <button type="button" className="min-h-12 px-4 hover:text-saffron" onClick={() => setMotion(!moving)}>
            {moving ? 'Stop motion' : 'Start motion'}
          </button>
        </div>
      </header>
      <div className="wrap flex flex-1 flex-col justify-start pt-10 pb-16 md:justify-center md:pt-0 md:pb-24">
        <h1 className="max-w-[7ch] text-poster">AI that reads Uzbek</h1>
        <p className="mt-6 max-w-[24ch] text-xl leading-snug font-semibold md:text-2xl">We make document tools for finance.</p>
        <a className="btn mt-8 self-start" href={PILOT_MAILTO}>Email us</a>
      </div>
    </section>
  )
}
