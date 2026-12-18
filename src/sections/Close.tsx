import { FOUNDERS, PILOT_MAILTO } from '../lib/contact.ts'
import { Mark } from '../Mark.tsx'
import { Silk } from '../Silk.tsx'

export function Close() {
  return (
    <footer id="contact" className="close on-dark overflow-clip bg-ink text-paper">
      <div className="wrap grid items-center gap-x-14 gap-y-14 py-16 md:py-28 lg:grid-cols-2">
        <div>
          <h2 className="text-poster max-w-[7ch]">Send us one problem</h2>
          <p className="mt-10 text-xl font-semibold">Write in Uzbek, Russian or English.</p>
          <a className="btn mt-8" href={PILOT_MAILTO}>Email us</a>
        </div>
        <div className="mark-join relative mx-auto aspect-square w-full max-w-xl">
          <Silk cover className="absolute inset-[1%] size-[98%]" />
          <Mark className="absolute inset-0 size-full overflow-visible" />
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 pb-8 text-field-text">
        {FOUNDERS.map((founder) => (
          <a key={founder.email} className="link inline-block py-1" href={`mailto:${founder.email}`}>{founder.email}</a>
        ))}
      </div>
    </footer>
  )
}
