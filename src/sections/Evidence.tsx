// UzLiB "All" column, read from LEADERBOARD.md on 18 Dec 2026.
const SCORES = [
  { name: 'Gemini 4 Carbon', note: 'best closed model', score: 85.2, tuned: false },
  { name: 'NeuronAI 4B', note: 'small open model, tuned for Uzbek', score: 66.2, tuned: true },
  { name: 'Human quiz voters', note: 'average', score: 58.9, tuned: false },
  { name: 'Qwen3.5 397B', note: 'large open model, not tuned', score: 41.1, tuned: false },
]

export function Evidence() {
  return (
    <section className="wrap grid gap-x-12 gap-y-10 py-20 md:py-32 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="text-section">Tuning beat a model 100 times larger</h2>
        <p className="mt-6 max-w-[46ch] text-ink-2">
          On a public test of Uzbek usage, a small tuned model outscored a giant open one. Closed models still lead, but a small open model can run on your own servers.
        </p>
        <p className="mt-4 max-w-[46ch] text-ink-2">None of these models is ours. Tuning small open ones is how we work.</p>
      </div>
      <table className="w-full border-collapse self-end text-left lg:col-span-7">
        <caption className="caption-bottom pt-5 text-left text-sm text-muted">
          Percent correct on{' '}
          <a className="link" href="https://github.com/tahrirchi/uzlib/blob/main/LEADERBOARD.md">UzLiB, the Uzbek language test</a>, read on 18 December 2026.
        </caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Model</th>
            <th scope="col">Percent correct</th>
          </tr>
        </thead>
        <tbody>
          {SCORES.map((row) => (
            <tr key={row.name} className="border-t border-rule">
              <th scope="row" className="w-1/2 py-5 pr-4 align-middle font-normal sm:w-2/5">
                <span className="block leading-tight font-bold">{row.name}</span>
                <span className="text-sm text-muted">{row.note}</span>
              </th>
              <td className="py-5">
                <div className="flex items-center gap-4">
                  <div className="h-9 flex-1">
                    <div
                      className={`h-full ${row.tuned ? 'bg-teal' : 'bg-rule'}`}
                      style={{ width: `${row.score}%` }}
                    />
                  </div>
                  <span className={`w-12 text-right text-xl font-bold tabular-nums ${row.tuned ? 'text-teal' : ''}`}>
                    {Math.round(row.score)}
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
