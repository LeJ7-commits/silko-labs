import { useRef, useState } from 'react'
import { FOUNDERS } from '../lib/contact.ts'
import { useShow } from '../lib/motion.ts'
import { Hem, Title } from '../Moving.tsx'

export function Team() {
  const [who, setWho] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const { playing, stop } = useShow(ref, 2000, () => setWho((n) => (n + 1) % FOUNDERS.length))
  const choose = (i: number) => {
    stop()
    setWho(i)
  }
  const base = import.meta.env.BASE_URL
  const person = FOUNDERS[who]
  return (
    <section id="team" className="scene-section on-dark bg-madder text-paper">
      <Hem color="madder" />
      <div className="wrap grid items-center gap-x-14 gap-y-8 py-16 md:py-28 lg:grid-cols-12">
        <div ref={ref} data-enter className="portrait relative lg:col-span-8">
          <img
            src={`${base}founders.webp`}
            srcSet={`${base}founders-800.webp 800w, ${base}founders.webp 1400w`}
            sizes="(min-width: 64rem) 54rem, 100vw"
            width={1400}
            height={1062}
            loading="lazy"
            alt="The three founders at a graduation ceremony"
            className="h-auto w-full rounded-md"
          />
          {FOUNDERS.map((founder, i) => (
            <button
              key={founder.name}
              type="button"
              aria-pressed={who === i}
              aria-label={founder.name}
              className="face"
              style={{ left: `${founder.face[0]}%`, top: `${founder.face[1]}%` }}
              onClick={() => choose(i)}
              onPointerEnter={(event) => event.pointerType === 'mouse' && choose(i)}
            />
          ))}
        </div>
        <div className="lg:col-span-4">
          <Title className="text-section" text="Three founders from Lund University" />
          <div key={who} aria-live={playing ? 'off' : 'polite'} className="bio mt-8 min-h-44">
            <p className="text-title font-bold">{person.name}</p>
            <p className="mt-2 max-w-[32ch] text-lg">{person.bio}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
