import { MetricValue } from '../components/Metric'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/profile'

export function Recommendation() {
  const r = profile.recommendation
  const request = `mailto:${profile.email}?subject=${encodeURIComponent('Recommendation letters request')}`

  return (
    <section id="praise" className="scroll-mt-24 px-5 py-10 sm:px-8 sm:py-14" aria-label="Recommendations">
      <Reveal className="mx-auto max-w-6xl">
        <div className="card relative p-7 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,#7c5cff40,transparent_65%)]"
          />
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-mint">
            <span>What my team says</span>
            <span className="h-px w-8 bg-mint/50" aria-hidden="true" />
          </p>

          <figure className="mt-6">
            <blockquote className="heading max-w-4xl font-serif text-[2rem] leading-[1.1] sm:text-5xl">
              <span aria-hidden="true" className="text-gradient">“</span>
              {r.featured.quote.lead} <em>{r.featured.quote.emphasis}</em>
              <span aria-hidden="true" className="text-gradient">”</span>
            </blockquote>
            <figcaption className="mt-3 text-sm text-ink/55">{r.featured.by}</figcaption>
          </figure>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {r.quotes.map((q) => (
              <figure key={q.by} className="border-l-2 border-violet/50 pl-5">
                <blockquote className="font-serif text-xl leading-snug text-ink/85 sm:text-2xl">“{q.quote}”</blockquote>
                <figcaption className="mt-2 text-sm text-ink/55">{q.by}</figcaption>
              </figure>
            ))}
          </div>

          <dl className="mt-9 grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:gap-x-10">
            {r.stats.map((m) => (
              <div key={m.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-ink/55">{m.label}</dt>
                <dd className="text-gradient font-serif text-3xl leading-none sm:text-4xl">
                  <MetricValue metric={m} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm text-ink/55">{r.context}</p>
            <a
              href={request}
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-ink/15 px-5 py-2.5 text-sm text-ink/80 transition-colors hover:border-mint hover:text-ink sm:self-auto"
            >
              Full letters on request
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
