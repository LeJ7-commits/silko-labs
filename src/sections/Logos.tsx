import type { CSSProperties } from 'react'
import { LOGOS } from '../lib/contact.ts'
import { Hem } from '../Moving.tsx'

/** Companies the founders have worked at, as tags on a thread. The heading says so: they are not clients. */
export function Logos() {
  const base = import.meta.env.BASE_URL
  return (
    <section className="scene-section bg-paper pt-12 pb-20 md:pt-16 md:pb-32" aria-labelledby="logos-title">
      <Hem color="paper" />
      <h2 id="logos-title" className="wrap text-section">Our founders have worked at</h2>
      <ul data-enter className="tags">
        {LOGOS.map((logo, i) => (
          <li key={logo.name} style={{ '--i': i } as CSSProperties}>
            <div className="tag">
              <img src={`${base}logos/${logo.file}`} alt={logo.name} width={logo.width} height={logo.height} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
