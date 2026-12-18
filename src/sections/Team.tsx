import { useRef, useState } from 'react'
import { FOUNDERS } from '../lib/contact.ts'
import { useShow } from '../lib/motion.ts'
import { Hem, Title } from '../Moving.tsx'

export function Team() {
  const [who, setWho] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const { stop } = useShow(ref, 2000, () => setWho((n) => (n + 1) % FOUNDERS.length))
  const choose = (i: number) => {
    stop()
    setWho(i)
  }
  const base = import.meta.env.BASE_URL
  return (
    <section id="team" className="scene-section on-dark bg-madder text-paper">
      <Hem color="madder" />
      <div className="wrap pt-16 md:pt-28">
        <Title className="text-display max-w-[15ch]" text="We know finance, data and Uzbek" />
      </div>
      <div className="wrap grid items-center gap-x-14 gap-y-8 pt-12 pb-24 md:pb-36 lg:grid-cols-12">
        <div ref={ref} data-enter className="portrait relative self-start lg:col-span-7">
          <img
            src={`${base}founders.webp`}
            srcSet={`${base}founders-800.webp 800w, ${base}founders.webp 1400w`}
            sizes="(min-width: 64rem) 46rem, 100vw"
            width={1400}
            height={1062}
            loading="lazy"
            alt="The three founders at their Lund University graduation"
            className="h-auto w-full rounded-[28px]"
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
        <ul className="people lg:col-span-5">
          {FOUNDERS.map((founder, i) => (
            <li key={founder.name} className={who === i ? 'is-now' : ''} onPointerEnter={(event) => event.pointerType === 'mouse' && choose(i)}>
              <h3 className="text-title">{founder.name}</h3>
              <p className="text-lg font-bold">{founder.role}</p>
              <p className="mt-1 max-w-[44ch]">{founder.bio}</p>
              <ul className="badges" aria-label={`${founder.name} has worked at`}>
                {founder.logos.map((logo) => (
                  <li key={logo.name}>
                    <img src={`${base}logos/${logo.file}`} alt={logo.name} width={logo.width} height={logo.height} loading="lazy" />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
