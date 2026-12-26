import { MetricValue } from '../components/Metric'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile, type Project } from '../data/profile'

function ProjectCard({ p, featured }: { p: Project; featured: boolean }) {
  return (
    <article className={`card spot group flex h-full flex-col p-6 sm:p-8 ${featured ? 'lg:p-10' : ''}`}>
      <div className="flex items-center justify-between gap-4 font-mono text-xs">
        <span className="uppercase tracking-[0.16em] text-mint">{p.kicker}</span>
        <span className="text-ink/40">{p.period}</span>
      </div>

      <div className={featured ? 'mt-6 grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end' : 'mt-6'}>
        <div>
          <h3 className={`font-semibold tracking-tight ${featured ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>{p.title}</h3>
          <p className="mt-4 leading-relaxed text-ink/70">{p.blurb}</p>
        </div>
        <dl className={`flex flex-wrap gap-x-10 gap-y-4 ${featured ? 'lg:justify-end' : 'mt-6'}`}>
          {p.metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs text-ink/55">{m.label}</dt>
              <dd className="text-gradient font-serif text-4xl leading-none sm:text-5xl">
                <MetricValue metric={m} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
        <ul className="flex flex-wrap gap-2" aria-label="Tools">
          {p.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
        {p.href && (
          <a
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-ink/80 transition-colors hover:text-mint"
          >
            View code
            <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              ↗
            </span>
            <span className="sr-only">for {p.title} (opens GitHub)</span>
          </a>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <Section id="projects" index="03" label="Projects" title={<>Models you can <em>actually trust.</em></>}>
      <div className="grid gap-6 lg:grid-cols-2">
        {profile.projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 80} className={i === 0 ? 'lg:col-span-2' : ''}>
            <ProjectCard p={p} featured={i === 0} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">More builds</h3>
        <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
          {profile.moreProjects.map((m) => (
            <li key={m.title}>
              <a
                href={m.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-6 py-5 transition-colors hover:text-mint"
              >
                <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                  <span className="text-lg font-medium">{m.title}</span>
                  <span className="text-sm text-ink/55">{m.note}</span>
                </span>
                <span aria-hidden="true" className="text-ink/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
