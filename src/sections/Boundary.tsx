const STAGES = [
  { name: 'Your documents', text: 'Contracts, letters, scans and records stay in your systems.' },
  { name: 'Clean and redact', text: 'Both alphabets become one. Names and phone numbers are masked.' },
  { name: 'Tuned open model', text: 'A small model handles routine work, a larger one the hard cases.' },
  { name: 'Answer with source', text: 'Every answer links to the passage behind it.' },
]

export function Boundary() {
  return (
    <section className="on-dark bg-field-deep text-paper">
      <div className="wrap py-20 md:py-32">
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
          <h2 className="text-section lg:col-span-7">It runs on your servers, or in Uzbekistan</h2>
          <p className="max-w-[46ch] self-end text-field-text lg:col-span-5">
            Biometric data has to stay in the country. We design for that from the start, and test each release on Uzbek questions and your own examples before it goes live.
          </p>
        </div>

        <figure className="mt-14 rounded-md border border-field-text/50 px-5 pt-8 pb-7 md:px-9 md:pt-10" aria-label="How a document becomes an answer, inside your systems">
          <ol className="grid lg:grid-cols-4">
            {STAGES.map((stage) => (
              <li key={stage.name} className="stage">
                <h3 className="text-title">{stage.name}</h3>
                <p className="mt-2 max-w-[32ch] text-field-text">{stage.text}</p>
              </li>
            ))}
          </ol>
          <div className="return mt-4 lg:mt-2">
            <p>Your staff’s corrections train the next version</p>
          </div>
          <figcaption className="mt-7 text-sm text-field-text">The outline is your network, or a data centre in Uzbekistan. Your documents stay inside it.</figcaption>
        </figure>
      </div>
    </section>
  )
}
