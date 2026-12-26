import { CountUp } from '../components/Metric'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile } from '../data/profile'

export function Beyond() {
  const { teaching, research, leadership } = profile
  return (
    <Section id="beyond" index="05" label="Beyond the code" title={<>Teaching, research <em>and community.</em></>}>
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5 lg:row-span-2">
          <figure className="card relative h-full min-h-[360px] overflow-hidden">
            <img
              src="/images/sanah-smile.jpg"
              alt="Sanah Sarin smiling, hands clasped, in a modern office"
              width={1800}
              height={1140}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: '48% 25%' }}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 font-serif text-2xl leading-snug sm:text-3xl">
              Teaching taught me to make hard ideas <em className="text-gradient">simple.</em>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={80} className="lg:col-span-7">
          <article className="card spot h-full p-6 sm:p-8">
            <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
              <span className="text-gradient font-serif text-6xl leading-none sm:text-7xl">
                <CountUp to={teaching.courses.length} />
              </span>
              <h3 className="pb-1 text-xl font-semibold sm:text-2xl">courses as a Teaching Assistant</h3>
            </div>
            <p className="mt-4 text-ink/70">{teaching.summary}</p>
            <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {teaching.courses.map((c) => (
                <li key={c.code} className="rounded-xl border border-ink/10 bg-ink/[0.03] px-3 py-2.5">
                  <span className="block font-mono text-xs text-mint">{c.code}</span>
                  <span className="block text-[13px] text-ink/70">{c.name}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <Reveal delay={140} className="lg:col-span-7">
          <article className="card spot h-full p-6 sm:p-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-mint">Research</h3>
            <ul className="mt-5 space-y-5">
              {research.map((r) => (
                <li key={r.title}>
                  {'href' in r && r.href ? (
                    <a href={r.href} target="_blank" rel="noreferrer" className="group text-lg font-medium leading-snug transition-colors hover:text-mint">
                      {r.title}{' '}
                      <span aria-hidden="true" className="inline-block text-ink/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint">
                        ↗
                      </span>
                    </a>
                  ) : (
                    <p className="text-lg font-medium leading-snug">{r.title}</p>
                  )}
                  <p className="mt-1 text-sm text-ink/55">{r.venue}</p>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <Reveal delay={200} className="lg:col-span-12">
          <article className="card spot p-6 sm:p-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-mint">Leadership</h3>
            <ul className="mt-6 grid gap-8 md:grid-cols-3">
              {leadership.map((l) => (
                <li key={l.org}>
                  <p className="text-lg font-semibold">{l.org}</p>
                  <p className="text-sm text-lilac">{l.role}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{l.text}</p>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </Section>
  )
}
