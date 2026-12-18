import { Fragment, type CSSProperties } from 'react'
import { FOUNDERS, LANGUAGES, pilotMail } from '../lib/contact.ts'
import { Hem, Title } from '../Moving.tsx'
import { Mark } from '../Mark.tsx'
import { Silk } from '../Silk.tsx'

export function Close() {
  return (
    <footer id="contact" className="close scene-section on-dark bg-ink text-paper">
      <Hem color="ink" />
      <div className="wrap grid items-center gap-x-14 gap-y-14 py-16 md:py-28 lg:grid-cols-2">
        <div>
          <Title className="text-poster max-w-[7ch]" text="Send us one problem" />
          <p className="mt-10 text-xl font-semibold">Write in your language.</p>
          <ul className="languages mt-3 max-w-[34rem] text-title font-bold">
            {LANGUAGES.map(([code, name], i) => (
              <Fragment key={code}><li lang={code} style={{ '--i': i } as CSSProperties}>{name}</li>{' '}</Fragment>
            ))}
          </ul>
          <a className="btn mt-8" href={pilotMail()}>Email us</a>
        </div>
        <div className="mark-join relative mx-auto aspect-square w-full max-w-xl">
          <Silk cover className="absolute inset-[1%] size-[98%]" />
          <Mark className="absolute inset-0 size-full overflow-visible" />
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 pb-8 text-field-text md:pr-24">
        {FOUNDERS.map((founder) => (
          <a key={founder.email} className="link inline-block py-1" href={`mailto:${founder.email}`}>{founder.email}</a>
        ))}
      </div>
    </footer>
  )
}
