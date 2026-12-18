import { LOGOS } from '../lib/contact.ts'
import { Hem } from '../Moving.tsx'

/** Companies the founders have worked at. The heading says so: they are not clients. */
export function Logos() {
  const base = import.meta.env.BASE_URL
  return (
    <section className="scene-section bg-paper py-12 md:py-16" aria-labelledby="logos-title">
      <Hem color="paper" />
      <h2 id="logos-title" className="wrap text-title font-bold">Our founders have worked at</h2>
      <div className="logo-belt mt-8">
        {[0, 1].map((copy) => (
          <ul key={copy} className="logo-row" aria-hidden={copy === 1 || undefined}>
            {LOGOS.map((logo) => (
              <li key={logo.name}>
                <img src={`${base}logos/${logo.file}`} alt={copy ? '' : logo.name} width={logo.width} height={logo.height} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
