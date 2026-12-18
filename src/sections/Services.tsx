import type { ReactNode } from 'react'

type Service = { name: string; when: string; what: string; example: ReactNode; gloss: string }

const SERVICES: Service[] = [
  {
    name: 'Data foundations',
    when: 'Usually first, 6 to 10 weeks',
    what: 'We connect your systems, clean the records and build reports your teams can trust.',
    example: (
      <>
        <s className="block text-muted decoration-1">Тўлов, to`lov, to’lov</s>
        <span className="block">to‘lov</span>
      </>
    ),
    gloss: 'Example: three spellings of “payment” become one',
  },
  {
    name: 'Uzbek document AI',
    when: 'Once the data is clean',
    what: 'Staff ask a question and get an answer with a link to the passage it came from.',
    example: (
      <>
        <span className="block text-muted">To‘lov muddati necha kun?</span>
        <span className="block">15 kun</span>
      </>
    ),
    gloss: 'Example: payment term is 15 days. Source: the sample letter',
  },
  {
    name: 'Tools for one job',
    when: 'As a paid pilot',
    what: 'We build for a single task in one team and install it where that team already works.',
    example: (
      <>
        <span className="block text-muted">Shartnoma №48</span>
        <span className="block">Imzo sanasi yo‘q</span>
      </>
    ),
    gloss: 'Example: the signature date is missing',
  },
]

export function Services() {
  return (
    <section id="services" className="wrap py-20 md:py-32">
      <h2 className="text-section">Clean data first, then the AI on top</h2>
      <div className="mt-12 md:mt-16">
        {SERVICES.map((service) => (
          <article key={service.name} className="grid gap-x-12 gap-y-5 border-t border-rule py-8 md:grid-cols-2 md:py-11 lg:grid-cols-12">
            <div className="md:col-span-2 lg:col-span-3">
              <h3 className="text-title">{service.name}</h3>
              <p className="mt-1 text-muted">{service.when}</p>
            </div>
            <p className="max-w-[44ch] lg:col-span-4">{service.what}</p>
            <figure className="lg:col-span-5">
              <div lang="uz" className="font-doc text-[clamp(1.5rem,1.2rem+1.3vw,2.25rem)] leading-snug">{service.example}</div>
              <figcaption className="mt-2 text-sm text-muted">{service.gloss}</figcaption>
            </figure>
          </article>
        ))}
      </div>
    </section>
  )
}
