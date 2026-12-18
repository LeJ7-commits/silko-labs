import { FOUNDERS } from '../lib/contact.ts'

export function Team() {
  const base = import.meta.env.BASE_URL
  return (
    <section id="team" className="bg-paper-2">
      <div className="wrap grid items-center gap-x-12 gap-y-10 py-20 md:py-28 lg:grid-cols-12">
        <figure className="lg:col-span-7">
        <img
          src={`${base}founders.webp`}
          srcSet={`${base}founders-800.webp 800w, ${base}founders.webp 1400w`}
          sizes="(min-width: 64rem) 48rem, 100vw"
          width={1400}
          height={1062}
          loading="lazy"
          alt="The three founders at a graduation ceremony, one holding a diploma and one a bouquet"
          className="h-auto w-full rounded-md"
        />
        <figcaption className="mt-3 text-sm text-muted">From left: Azis, Jay and Kamila.</figcaption>
        </figure>
        <div className="lg:col-span-5">
          <h2 className="text-section">Three Lund graduates from payments, fraud and data</h2>
          <dl className="mt-8">
            {FOUNDERS.map((founder) => (
              <div key={founder.email} className="border-t border-rule py-4">
                <dt className="font-bold">{founder.name}</dt>
                <dd className="mt-1 text-ink-2">{founder.bio}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
