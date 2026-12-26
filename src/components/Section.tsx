import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  id: string
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
}

export function Section({ id, index, label, title, intro, children }: Props) {
  return (
    <section id={id} className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24" aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-mint">
            <span>{index}</span>
            <span className="h-px w-8 bg-mint/50" aria-hidden="true" />
            <span>{label}</span>
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id={`${id}-title`} className="heading mt-5 max-w-3xl font-serif text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-6xl">
            {title}
          </h2>
        </Reveal>
        {intro && (
          <Reveal delay={140}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">{intro}</p>
          </Reveal>
        )}
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  )
}
