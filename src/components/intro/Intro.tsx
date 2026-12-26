import { useEffect, useRef } from 'react'
import { profile } from '../../data/profile'
import { PowerOnIntro, TIMELINE } from './engine'
import './intro.css'

const SEEN_KEY = 'intro-seen'

function readSeen() {
  try {
    return localStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, '1')
  } catch {
    /* storage unavailable (private mode): replay next time */
  }
}

export function Intro() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    let intro: PowerOnIntro | undefined
    let cancelled = false
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // The name is drawn from the font's pixels, so wait for the font first.
    document.fonts
      .load('700 100px "Space Grotesk"')
      .catch(() => undefined)
      .then(() => {
        if (cancelled) return
        intro = new PowerOnIntro(root, {
          name: profile.name,
          prompt: profile.intro.prompt,
          // Returning visitors go straight to the name reveal.
          startAt: readSeen() ? TIMELINE.reveal : 0,
          reducedMotion,
          onFinished: markSeen,
        })
      })

    return () => {
      cancelled = true
      intro?.destroy()
    }
  }, [])

  const words = profile.intro.tagline.split(' ')

  return (
    <section ref={ref} id="top" className="intro" aria-label="Introduction">
      <h1 className="sr-only">
        {profile.name}, {profile.role}
      </h1>

      <div className="intro-aur" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <canvas aria-hidden="true" />

      <div className="intro-scene" aria-hidden="true">
        <div className="laptop">
          <div className="laptop-lid">
            <div className="laptop-screen">
              <div className="laptop-glow" />
              <div className="laptop-boot">
                <div>NEURAL CORE</div>
                <div className="bar">
                  <i />
                </div>
              </div>
            </div>
            <div className="laptop-cover">
              <span>S</span>
            </div>
          </div>
          <div className="laptop-base">
            <div className="keys" />
            <div className="pad" />
          </div>
        </div>
      </div>

      <div className="intro-prompt" aria-hidden="true">
        <span className="caret">›</span>
        <span className="typed" />
        <span className="cursor" />
        <span className="enter-key">↵</span>
      </div>

      <div className="intro-hud">
        <p className="tagline">
          {words.map((w, i) => (
            <span key={i}>{w} </span>
          ))}
        </p>
        <ul className="highlights">
          {profile.intro.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <a className="enter" href="#about">
          Enter ↓
        </a>
      </div>

      <button type="button" className="intro-skip">
        Skip intro →
      </button>
    </section>
  )
}
