import { MetricValue } from '../components/Metric'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile, type Role } from '../data/profile'

function RoleCard({ r }: { r: Role }) {
  return (
    <article className="card spot p-6 sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div>
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{r.role}</h3>
          <p className="mt-1 text-ink/60">{r.org}</p>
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

      <p className="mt-4 text-ink/70">{r.summary}</p>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {r.metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse rounded-2xl border border-ink/10 bg-ink/[0.03] p-4">
            <dt className="mt-1 text-xs leading-snug text-ink/55">{m.label}</dt>
            <dd className="text-gradient font-serif text-3xl leading-none sm:text-4xl">
              <MetricValue metric={m} />
            </dd>
          </div>
        ))}
      </dl>

      <ul className="mt-6 space-y-2.5 text-[15px] leading-relaxed text-ink/75">
        {r.points.map((p) => (
          <li key={p} className="flex gap-3">
            <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-mint" aria-hidden="true" />
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
        {r.stack.map((s) => (
          <li key={s} className="chip">
            {s}
          </li>
        ))}
      </ul>
    </article>
  )
}

export function Experience() {
  return (
    <Section id="work" index="02" label="Experience" title={<>From production apps to <em>autonomous agents.</em></>}>
      <ol className="relative space-y-6 sm:space-y-8">
        <span
          aria-hidden="true"
          className="absolute bottom-6 left-[11px] top-6 w-px bg-gradient-to-b from-mint via-violet to-transparent sm:left-[15px]"
        />
        {profile.experience.map((r, i) => (
          <li key={r.org + r.role} className="relative pl-9 sm:pl-14">
            <span
              aria-hidden="true"
              className="absolute left-0 top-8 grid h-6 w-6 place-items-center rounded-full border border-ink/20 bg-night sm:h-8 sm:w-8"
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
