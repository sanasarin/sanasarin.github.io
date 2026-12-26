import { MetricValue } from '../components/Metric'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile, type Role } from '../data/profile'

function RoleRow({ r }: { r: Role }) {
  return (
    <article className="grid gap-x-8 gap-y-3 py-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
      <div>
        <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold tracking-tight sm:text-xl">
          {r.role}
          {r.current && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/40 bg-mint/10 px-2 py-0.5 font-mono text-xs font-normal text-mint">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" aria-hidden="true" />
              Now
            </span>
          )}
        </h3>
        <p className="mt-0.5 text-ink/60">
          {r.org} <span className="px-1.5 text-ink/30" aria-hidden="true">·</span>
          <span className="font-mono text-xs text-ink/45">{r.period}</span>
        </p>
      </div>
      <dl className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
        {r.metrics.map((m) => (
          <div key={m.label} className="flex items-baseline gap-2">
            <dd className="text-gradient font-serif text-2xl leading-none">
              <MetricValue metric={m} />
            </dd>
            <dt className="text-xs text-ink/55">{m.label}</dt>
          </div>
        ))}
      </dl>
    </article>
  )
}

export function Experience() {
  return (
    <Section id="work" index="02" label="Experience" title={<>From production apps to <em>autonomous agents.</em></>}>
      <Reveal>
        <ol className="divide-y divide-ink/10 border-y border-ink/10">
          {profile.experience.map((r) => (
            <li key={r.org + r.role}>
              <RoleRow r={r} />
            </li>
          ))}
        </ol>
      </Reveal>
      <Reveal className="mt-6">
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 font-mono text-sm text-ink/60 transition-colors hover:text-mint"
        >
          Full history on LinkedIn
          <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
            ↗
          </span>
        </a>
      </Reveal>
    </Section>
  )
}
