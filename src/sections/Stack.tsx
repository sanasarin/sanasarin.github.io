import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile } from '../data/profile'

export function Stack() {
  return (
    <Section
      id="stack"
      index="03"
      label="Tech stack"
      title={<>Software engineer by training. <em>AI engineer by choice.</em></>}
      intro="Production experience across the stack: iOS and web apps, backend services, data pipelines and LLM agents."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.stack.map((g, i) => (
          <Reveal key={g.group} delay={i * 50}>
            <article className="card spot h-full p-5 sm:p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-mint">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="chip">
                    {s}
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
