import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile } from '../data/profile'

export function About() {
  const { about } = profile
  const research = profile.research[0]
  return (
    <Section id="about" index="01" label="About" title={<>I build the layer between AI and <em>the real world.</em></>}>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <Reveal>
          <figure className="relative mx-auto max-w-[17rem] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-[3rem] bg-[radial-gradient(60%_50%_at_30%_20%,#2ee6c540,transparent),radial-gradient(60%_60%_at_80%_80%,#7c5cff55,transparent)] blur-2xl"
            />
            <div className="relative rounded-[2rem] bg-gradient-to-br from-mint/50 via-violet/40 to-lilac/50 p-[1.5px]">
              <img
                src="/images/sanah-confident.jpg"
                alt="Sanah Sarin, smiling with arms crossed, wearing a black blazer"
                width={1800}
                height={1200}
                loading="lazy"
                className="block aspect-[4/5] w-full rounded-[calc(2rem-1.5px)] object-cover"
                style={{ objectPosition: '50% 30%' }}
              />
            </div>
            <figcaption className="mt-4 flex items-center gap-2 font-mono text-xs text-ink/50">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" aria-hidden="true" />
              {profile.location}
            </figcaption>
          </figure>
        </Reveal>

        <div>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 100}>
              <p className="mb-5 text-lg leading-relaxed text-ink/75 sm:text-xl">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={220}>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
              {about.facts.map((f) => (
                <div key={f.k} className="bg-night/90 p-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-mint">{f.k}</dt>
                  <dd className="mt-1.5 text-[15px] text-ink/90">{f.v}</dd>
                </div>
              ))}
            </dl>
            <a
              href={research.href}
              target="_blank"
              rel="noreferrer"
              className="group mt-5 inline-flex items-center gap-2 font-mono text-xs text-ink/60 transition-colors hover:text-mint"
            >
              <span className="text-mint">Published research:</span> {research.venue}
              <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
              <span className="sr-only">: {research.title} (opens in a new tab)</span>
            </a>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
