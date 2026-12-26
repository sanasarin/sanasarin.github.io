import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/profile'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden px-5 py-28 sm:px-8 sm:py-40" aria-labelledby="contact-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[520px] -translate-y-1/2 bg-[radial-gradient(45%_55%_at_35%_50%,#2ee6c526,transparent),radial-gradient(45%_55%_at_65%_50%,#7c5cff38,transparent)]"
      />
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <div className="mx-auto h-24 w-24 overflow-hidden rounded-full bg-gradient-to-br from-mint to-violet p-[2px]">
            <div className="h-full w-full overflow-hidden rounded-full">
              <img
                src="/images/sanah-portrait.jpg"
                alt=""
                width={1200}
                height={1800}
                loading="lazy"
                className="h-full w-full object-cover"
                style={{ objectPosition: '50% 47%', transform: 'scale(2.4)', transformOrigin: '50% 47%' }}
              />
            </div>
          </div>
          <p className="mt-8 font-mono text-sm text-mint">
            <span aria-hidden="true">› </span>send_message(to="sanah")
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="contact-title" className="heading mt-6 font-serif text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">
            Let’s build something <em>intelligent.</em>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ink/70">
            I'm open to AI engineering roles and collaborations. Email is the fastest way to reach me.
          </p>
        </Reveal>
        <Reveal delay={220}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-gradient-to-r from-mint to-lilac px-7 py-3.5 font-semibold text-night shadow-[0_12px_40px_-10px_#2ee6c5] transition-shadow hover:shadow-[0_16px_50px_-8px_#2ee6c5]"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="rounded-full border border-ink/15 px-6 py-3.5 text-sm text-ink/80 transition-colors hover:border-mint hover:text-ink"
            >
              <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy email'}</span>
            </button>
          </div>
          <ul className="mt-8 flex justify-center gap-8 font-mono text-sm">
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="text-ink/60 transition-colors hover:text-mint">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-ink/60 transition-colors hover:text-mint">
                GitHub ↗
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
