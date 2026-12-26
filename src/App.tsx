import { useEffect } from 'react'
import { Intro } from './components/intro/Intro'
import { Nav } from './components/Nav'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Projects } from './sections/Projects'
import { Recommendation } from './sections/Recommendation'
import { Stack } from './sections/Stack'

/** Feeds the pointer position to `.spot` cards for their hover glow. */
function useSpotlight() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.('.spot') as HTMLElement | null
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}

export default function App() {
  useSpotlight()
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-night">
        Skip to content
      </a>
      <Nav />
      <Intro />
      <div className="ambient" aria-hidden="true" />
      <main>
        <About />
        <Experience />
        <Recommendation />
        <Stack />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
