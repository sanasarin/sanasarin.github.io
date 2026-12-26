import { MetricValue } from '../components/Metric'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/profile'

export function Recommendation() {
  const r = profile.recommendation
  const request = `mailto:${profile.email}?subject=${encodeURIComponent('Recommendation letter request')}`

  return (
    <section id="praise" className="scroll-mt-24 px-5 py-10 sm:px-8 sm:py-14" aria-label="Recommendation">
      <Reveal className="mx-auto max-w-6xl">
        <figure className="card relative p-7 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,#7c5cff40,transparent_65%)]"
          />
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-mint">
            <span>Recommendation</span>
            <span className="h-px w-8 bg-mint/50" aria-hidden="true" />
          </p>

          <blockquote className="mt-6">
            <p className="heading max-w-4xl font-serif text-[2rem] leading-[1.1] sm:text-5xl">
              <span aria-hidden="true" className="text-gradient">“</span>
              {r.quote.lead} <em>{r.quote.emphasis}</em>
              <span aria-hidden="true" className="text-gradient">”</span>
            </p>
            <p className="mt-4 max-w-2xl text-lg text-ink/70">“{r.support}”</p>
          </blockquote>

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {r.stats.map((m) => (
              <div key={m.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-ink/55">{m.label}</dt>
                <dd className="text-gradient font-serif text-4xl leading-none">
                  <MetricValue metric={m} />
                </dd>
              </div>
            ))}
          </dl>

          <figcaption className="mt-8 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-semibold">{r.author}</p>
              <p className="text-sm text-ink/60">{r.title}</p>
              <p className="mt-1 text-xs text-ink/45">{r.context}</p>
            </div>
            <a
              href={request}
              className="group inline-flex items-center gap-2 self-start rounded-full border border-ink/15 px-5 py-2.5 text-sm text-ink/80 transition-colors hover:border-mint hover:text-ink sm:self-auto"
            >
              Full letter on request
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  )
}
