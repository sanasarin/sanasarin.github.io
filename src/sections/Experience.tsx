import { MetricValue } from '../components/Metric'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile, type Role } from '../data/profile'

function RoleCard({ r }: { r: Role }) {
  return (
    <article className="card spot p-5 sm:p-7">
      <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1.5">
        <div>
          <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{r.role}</h3>
          <p className="text-ink/60">{r.org}</p>
        </div>
        <p className="flex items-center gap-2 font-mono text-xs text-ink/50">
          {r.current && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/40 bg-mint/10 px-2 py-0.5 text-mint">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" aria-hidden="true" />
              Now
            </span>
          )}
          {r.period}
        </p>
      </header>

      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
        <p className="max-w-2xl text-[15px] leading-relaxed text-ink/70">{r.summary}</p>
        <dl className="flex flex-wrap gap-x-7 gap-y-3">
          {r.metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs text-ink/55">{m.label}</dt>
              <dd className="text-gradient font-serif text-3xl leading-none">
                <MetricValue metric={m} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}

export function Experience() {
  return (
    <Section id="work" index="02" label="Experience" title={<>From production apps to <em>autonomous agents.</em></>}>
      <ol className="relative space-y-4 sm:space-y-5">
        <span
          aria-hidden="true"
          className="absolute bottom-6 left-[11px] top-6 w-px bg-gradient-to-b from-mint via-violet to-transparent sm:left-[15px]"
        />
        {profile.experience.map((r, i) => (
          <li key={r.org + r.role} className="relative pl-9 sm:pl-14">
            <span
              aria-hidden="true"
              className="absolute left-0 top-6 grid h-6 w-6 place-items-center rounded-full border border-ink/20 bg-night sm:top-7 sm:h-8 sm:w-8"
            >
              <span className={`h-2 w-2 rounded-full ${r.current ? 'animate-pulse bg-mint shadow-[0_0_12px_#2ee6c5]' : 'bg-lilac/70'}`} />
            </span>
            <Reveal delay={i * 60}>
              <RoleCard r={r} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
