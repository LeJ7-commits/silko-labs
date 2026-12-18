import { PILOT_MAILTO } from '../lib/contact.ts'
import { ScriptSearch } from './ScriptSearch.tsx'

export function Hero() {
  return (
    <div className="on-dark bg-field text-paper">
      <section className="wrap pt-8 pb-10 md:pt-10 lg:pb-14">
          <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-12">
            <h1 className="text-display lg:col-span-8">AI that reads your Uzbek documents</h1>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="max-w-[36ch] text-lg leading-snug font-medium text-field-text">
                For banks in Uzbekistan. Reads Latin, Cyrillic and Russian in one search.
              </p>
              <a className="btn mt-5" href={PILOT_MAILTO}>Discuss a pilot</a>
            </div>
          </div>
          <ScriptSearch />
        </section>
    </div>
  )
}
