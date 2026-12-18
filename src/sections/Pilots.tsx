export function Pilots() {
  return (
    <section id="pilots" className="wrap grid gap-x-12 gap-y-12 py-20 md:py-32 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="text-section">We are looking for our first pilot partners</h2>
        <p className="mt-6 max-w-[44ch] text-ink-2">
          Silko Labs is new. We have three problems in mind and will build the product around the one that proves most useful.
        </p>
      </div>
      <div className="lg:col-span-7">
        <article className="border-t-2 border-ink pt-6 pb-12">
          <h3 className="text-section">Document checker</h3>
          <p className="mt-4 max-w-[52ch] text-lg">
            Reads contracts, forms and records in two alphabets and two languages, and points to what is missing or does not match. This is where we would start.
          </p>
        </article>
        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          <article className="border-t border-rule pt-5">
            <h3 className="text-title">Fraud case triage</h3>
            <p className="mt-3 text-ink-2">
              Sorts incoming cases so a small team sees the urgent ones first. Reported fraud cost people in Uzbekistan{' '}
              <a className="link" href="https://www.uzdaily.uz/en/fraud-losses-in-uzbekistan-reach-2783bn-soums-in-2026/">278 billion soums</a> from January to September 2026.
            </p>
          </article>
          <article className="border-t border-rule pt-5">
            <h3 className="text-title">Rule tracker</h3>
            <p className="mt-3 text-ink-2">
              Follows Central Bank rules as they change and lists which of your documents and procedures each change touches.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
