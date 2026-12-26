import { MetricValue } from '../components/Metric'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile, type Project } from '../data/profile'

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card spot group flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 font-mono text-xs">
        <span className="uppercase tracking-[0.16em] text-mint">{p.kicker}</span>
        <span className="text-ink/40">{p.period}</span>
      </div>

      <div className="mt-5">
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{p.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{p.blurb}</p>
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
          {p.metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs text-ink/55">{m.label}</dt>
              <dd className="text-gradient font-serif text-3xl leading-none sm:text-4xl">
                <MetricValue metric={m} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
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
    <Section id="projects" index="04" label="Projects" title={<>Models you can <em>actually trust.</em></>}>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {profile.projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 80} className={i === 2 ? 'md:col-span-2 lg:col-span-1' : ''}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6">
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 font-mono text-sm text-ink/60 transition-colors hover:text-mint"
        >
          More on GitHub
          <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
            ↗
          </span>
        </a>
      </Reveal>
    </Section>
  )
}
