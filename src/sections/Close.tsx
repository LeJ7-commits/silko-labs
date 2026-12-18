import { FOUNDERS, PILOT_MAILTO } from '../lib/contact.ts'
import { Mark } from '../Mark.tsx'

export function Close() {
  return (
    <footer id="contact" className="close on-dark overflow-clip bg-ink text-paper">
      <div className="wrap grid items-center gap-x-12 gap-y-14 py-20 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-display">Bring us one stubborn problem</h2>
          <p className="mt-6 max-w-[44ch] text-lg text-field-text">
            Tell us which team, which documents, and what goes wrong today. Write in Uzbek, Russian or English.
          </p>
          <a className="btn mt-8" href={PILOT_MAILTO}>Discuss a pilot</a>
          <ul className="mt-12 max-w-xl">
            {FOUNDERS.map((founder) => (
              <li key={founder.email} className="flex flex-col items-baseline justify-between gap-x-6 border-t sm:flex-row border-field-text/30 py-3">
                <span className="font-bold">{founder.name}</span>
                <a className="link inline-block py-1 text-field-text" href={`mailto:${founder.email}`}>{founder.email}</a>
              </li>
            ))}
          </ul>
        </div>
        <Mark className="mark-join mx-auto w-full max-w-72 overflow-visible lg:col-span-5 lg:max-w-md" />
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 pb-8 text-sm text-field-text">
        <p>Silko Labs. Applied AI for the new Silk Road.</p>
        <p>The documents and amounts shown on this page are samples.</p>
      </div>
    </footer>
  )
}
