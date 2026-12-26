import { useEffect, useState } from 'react'

const LINKS = [
  ['about', 'About'],
  ['work', 'Work'],
  ['projects', 'Projects'],
  ['beyond', 'Beyond'],
  ['contact', 'Contact'],
] as const

/** Floating pill nav that appears once the visitor scrolls past the intro. */
export function Nav() {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    // Sections without a nav link (e.g. education) clear the highlight.
    for (const id of [...LINKS.map(([id]) => id), 'education']) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])

  return (
    <nav
      aria-label="Primary"
      className={`fixed left-1/2 top-[max(1rem,env(safe-area-inset-top))] z-50 -translate-x-1/2 transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
      }`}
    >
      <ul className="flex items-center gap-0.5 rounded-full border border-ink/10 bg-night/70 p-1.5 shadow-[0_12px_40px_-16px_rgba(124,92,255,0.7)] backdrop-blur-xl sm:gap-1">
        <li>
          <a
            href="#top"
            aria-label="Back to top"
            className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-mint to-violet text-sm font-bold text-night"
          >
            S
          </a>
        </li>
        {LINKS.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={`block rounded-full px-2.5 py-1.5 text-xs transition-colors sm:px-3.5 sm:text-[13px] ${
                active === id ? 'bg-ink/10 text-ink' : 'text-ink/60 hover:text-ink'
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
