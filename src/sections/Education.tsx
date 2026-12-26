import { CountUp } from '../components/Metric'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile } from '../data/profile'

export function Education() {
  return (
    <Section id="education" index="04" label="Education" title={<>Rigorous foundations, <em>top marks.</em></>}>
      <div className="grid gap-6 md:grid-cols-2">
        {profile.education.map((e, i) => (
          <Reveal key={e.school} delay={i * 100}>
            <article className="card spot flex h-full flex-col p-6 sm:p-8">
              <p className="font-mono text-xs text-ink/50">{e.period}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{e.school}</h3>
              <p className="mt-1 text-ink/70">{e.degree}</p>
              <div className="mt-8 flex items-end gap-3">
                <span className="text-gradient font-serif text-6xl leading-none sm:text-7xl">
                  <CountUp {...e.gpa} />
                </span>
                <span className="pb-1.5 font-mono text-xs text-ink/55">/ 4.0 CGPA</span>
              </div>
              <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                {e.notes.map((n) => (
                  <li key={n} className="chip">
                    {n}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
