const SERVICES = [
  {
    name: 'Data foundations',
    what: 'We connect your systems, clean the records and bring both alphabets to one spelling.',
    get: 'Pipelines, quality checks and reports your teams can trust',
    when: 'Usually first. 6 to 10 weeks',
  },
  {
    name: 'Uzbek document AI',
    what: 'Staff ask a question and get an answer with a link to the passage it came from.',
    get: 'Search, extraction and assistants in Uzbek and Russian',
    when: 'Once the data is clean',
  },
  {
    name: 'Tools for one job',
    what: 'We build for a single task in one team and install it where that team already works.',
    get: 'Scoring, case triage and approval workflows',
    when: 'As a paid pilot',
  },
]

export function Services() {
  return (
    <section id="services" className="wrap py-20 md:py-32">
      <h2 className="max-w-[18ch] text-section">Clean data first, then the AI on top</h2>
      <div className="mt-12 md:mt-16">
        {SERVICES.map((service) => (
          <article key={service.name} className="grid gap-x-12 gap-y-3 border-t border-rule py-8 md:py-10 lg:grid-cols-12">
            <h3 className="text-title lg:col-span-4">{service.name}</h3>
            <p className="max-w-[46ch] text-lg lg:col-span-5">{service.what}</p>
            <div className="text-ink-2 lg:col-span-3">
              <p>{service.get}</p>
              <p className="mt-2 font-semibold text-teal">{service.when}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
