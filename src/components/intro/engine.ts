/*
 * "Power On" intro: a laptop opens, the camera dives into the screen, a neural
 * network fires, a prompt asks who Sanah is, and the network collapses into her
 * name. Every visual is a function of the timeline position t (seconds), so
 * skipping or replaying is just a jump in t.
 */

const COLOR = {
  ink: '#eaf6ff',
  violet: '#7c5cff',
  mint: '#2ee6c5',
  lilac: '#b8a6ff',
}
const PALETTE = [COLOR.violet, COLOR.mint, COLOR.lilac]

/** Timeline in seconds. */
export const TIMELINE = {
  laptopIn: 0.2,
  lidOpen: 1.4,
  screenOn: 2.8,
  bootText: 3.1,
  bootTextOut: 4.3,
  dive: 4.4,
  sceneGone: 5.3,
  network: 4.6,
  promptShow: 7.3,
  promptType: 7.7,
  promptSent: 9.4,
  reveal: 9.9,
  shockwave: 11.35,
  hud: 11.5,
  end: 16,
} as const

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x)
const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3)
const rgba = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`
}
const shuffle = <T,>(a: T[]) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

type Point = { x: number; y: number; c: number }
type NameLayout = { pts: [number, number][]; bottom: number; cy: number }
type Node = { x: number; y: number; z: number }
type Edge = [number, number, number]
type NetParticle = { n: number; jx: number; jy: number; c: number }
type Star = { x: number; y: number; r: number; p: number }
type Particle = {
  x: number; y: number; vx: number; vy: number
  tx: number | null; ty: number | null
  c: number; d: number; al: number
}

const isNarrow = (w: number) => w < 620

/** Rasterises the name off-screen and samples its pixels as particle targets. */
function layoutName(W: number, H: number, name: string): NameLayout {
  const oc = document.createElement('canvas')
  oc.width = Math.ceil(W)
  oc.height = Math.ceil(H)
  const o = oc.getContext('2d', { willReadFrequently: true })!
  const two = isNarrow(W)
  const fs = two ? Math.min(W * 0.25, H * 0.15) : Math.min(W * 0.12, H * 0.21)
  o.fillStyle = '#fff'
  o.textAlign = 'center'
  o.textBaseline = 'middle'
  o.font = `700 ${fs}px "Space Grotesk", sans-serif`
  const upper = name.toUpperCase()
  let bottom: number, cy: number
  if (two) {
    const [first, ...rest] = upper.split(' ')
    const y0 = H * 0.27
    o.fillText(first, W / 2, y0)
    o.fillText(rest.join(' '), W / 2, y0 + fs * 0.92)
    bottom = y0 + fs * 1.42
    cy = y0 + fs * 0.46
  } else {
    const y0 = H * 0.36
    o.fillText(upper, W / 2, y0)
    bottom = y0 + fs * 0.55
    cy = y0
  }
  const data = o.getImageData(0, 0, oc.width, oc.height).data
  const step = two ? 3 : 4
  const pts: [number, number][] = []
  for (let y = 0; y < oc.height; y += step)
    for (let x = 0; x < oc.width; x += step)
      if (data[(y * oc.width + x) * 4 + 3] > 128) pts.push([x + Math.random() - 0.5, y + Math.random() - 0.5])
  return { pts: shuffle(pts).slice(0, 2800), bottom, cy }
}

/** Particles that burst outward, then spring into the name. Fixed 60 Hz steps. */
class Reveal {
  private p: Particle[] = []
  private last: number
  private t0: number
  private host: PowerOnIntro

  constructor(host: PowerOnIntro, src: Point[], targets: [number, number][], t0: number, still: boolean) {
    this.host = host
    this.t0 = t0
    this.last = t0
    const n = Math.max(targets.length, src.length)
    const cx = host.W / 2
    const cy = host.H / 2
    for (let i = 0; i < n; i++) {
      const a = src[i % src.length]
      const tg = targets[i]
      const ang = Math.atan2(a.y - cy, a.x - cx) + (Math.random() - 0.5) * 0.8
      const sp = still ? 0 : 3 + Math.random() * 10
      this.p.push({
        x: still && tg ? tg[0] : a.x,
        y: still && tg ? tg[1] : a.y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp,
        tx: tg ? tg[0] : null,
        ty: tg ? tg[1] : null,
        c: a.c,
        d: still ? 0 : 0.25 + Math.random() * 0.6,
        al: still ? 0 : 1,
      })
    }
  }

  /** Points the particles at a new layout (after a resize). */
  retarget(targets: [number, number][]) {
    for (let i = 0; i < this.p.length; i++) {
      const tg = targets[i]
      this.p[i].tx = tg ? tg[0] : null
      this.p[i].ty = tg ? tg[1] : null
    }
    for (let i = this.p.length; i < targets.length; i++) {
      const [x, y] = targets[i]
      this.p.push({ x, y, vx: 0, vy: 0, tx: x, ty: y, c: (Math.random() * 3) | 0, d: 0, al: 1 })
    }
  }

  private step(u: number) {
    const { mx, my } = this.host
    for (const q of this.p) {
      if (q.tx === null || q.ty === null) {
        q.x += q.vx; q.y += q.vy; q.vx *= 0.985; q.vy *= 0.985; q.al *= 0.972
      } else if (u < q.d) {
        q.x += q.vx; q.y += q.vy; q.vx *= 0.93; q.vy *= 0.93
      } else {
        const k = 0.02 + 0.05 * clamp01((u - q.d) * 1.5)
        q.vx = (q.vx + (q.tx - q.x) * k) * 0.82
        q.vy = (q.vy + (q.ty - q.y) * k) * 0.82
        q.x += q.vx; q.y += q.vy
        if (u > 2.2) {
          const dx = q.x - mx, dy = q.y - my, d = Math.hypot(dx, dy)
          if (d < 75 && d > 0) { q.x += (dx / d) * (75 - d) * 0.22; q.y += (dy / d) * (75 - d) * 0.22 }
        }
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D, t: number) {
    const n = Math.min(6, Math.max(1, Math.round((t - this.last) * 60)))
    for (let i = 0; i < n; i++) this.step(t - this.t0 - (n - 1 - i) / 60)
    this.last = t
    const sz = isNarrow(this.host.W) ? 1.6 : 1.8
    for (let c = 0; c < 3; c++) {
      ctx.fillStyle = rgba(PALETTE[c], 0.95)
      ctx.beginPath()
      for (const q of this.p) if (q.c === c && q.tx !== null) ctx.rect(q.x, q.y, sz, sz)
      ctx.fill()
    }
    for (const q of this.p) {
      if (q.tx !== null || q.al < 0.03) continue
      ctx.fillStyle = rgba(PALETTE[q.c], q.al * 0.7)
      ctx.fillRect(q.x, q.y, sz, sz)
    }
  }
}

export type IntroOptions = {
  name: string
  prompt: string
  startAt: number
  reducedMotion: boolean
  onFinished?: () => void
}

export class PowerOnIntro {
  W = 0
  H = 0
  mx = -999
  my = -999

  private root: HTMLElement
  private cv: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private opts: IntroOptions
  private t0 = 0
  private raf = 0
  private visible = true
  private finished = false
  private aurOpacity = -1
  private lastTyped = ''

  private nodes: Node[] = []
  private edges: Edge[] = []
  private netPts: NetParticle[] = []
  private stars: Star[] = []
  private name!: NameLayout
  private reveal: Reveal | null = null

  private el: {
    aur: HTMLElement; scene: HTMLElement; laptop: HTMLElement; lid: HTMLElement; screen: HTMLElement
    boot: HTMLElement; prompt: HTMLElement; typed: HTMLElement; hud: HTMLElement
    words: HTMLElement[]; highlights: HTMLElement[]; enter: HTMLElement; skip: HTMLElement
  }
  private io: IntersectionObserver
  private ro: ResizeObserver
  private resizeTimer = 0
  private cleanup: (() => void)[] = []

  constructor(root: HTMLElement, opts: IntroOptions) {
    this.root = root
    this.opts = opts
    const q = <T extends HTMLElement>(s: string) => root.querySelector(s) as T
    this.cv = q<HTMLCanvasElement>('canvas')
    this.ctx = this.cv.getContext('2d')!
    this.el = {
      aur: q('.intro-aur'), scene: q('.intro-scene'), laptop: q('.laptop'), lid: q('.laptop-lid'),
      screen: q('.laptop-screen'), boot: q('.laptop-boot'), prompt: q('.intro-prompt'), typed: q('.typed'),
      hud: q('.intro-hud'), words: [...root.querySelectorAll<HTMLElement>('.tagline span')],
      highlights: [...root.querySelectorAll<HTMLElement>('.highlights li')], enter: q('.enter'), skip: q('.intro-skip'),
    }

    const onMove = (e: PointerEvent) => {
      const r = this.cv.getBoundingClientRect()
      this.mx = e.clientX - r.left
      this.my = e.clientY - r.top
    }
    const onLeave = () => { this.mx = this.my = -999 }
    const onSkip = () => this.restart(TIMELINE.reveal)
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    this.el.skip.addEventListener('click', onSkip)
    this.cleanup.push(
      () => root.removeEventListener('pointermove', onMove),
      () => root.removeEventListener('pointerleave', onLeave),
      () => this.el.skip.removeEventListener('click', onSkip),
    )

    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting
      if (this.visible && !this.raf) this.raf = requestAnimationFrame(this.loop)
    })
    this.io.observe(root)

    let lastW = 0, lastH = 0
    this.ro = new ResizeObserver(() => {
      clearTimeout(this.resizeTimer)
      this.resizeTimer = window.setTimeout(() => {
        const r = root.getBoundingClientRect()
        // Mobile browsers resize the viewport height while scrolling (address bar):
        // only re-layout for real size changes.
        const big = Math.abs(r.width - lastW) > 40 || Math.abs(r.height - lastH) > 140
        this.fit()
        if (big) this.relayout()
        lastW = r.width; lastH = r.height
      }, 150)
    })
    this.ro.observe(root)

    this.restart(opts.reducedMotion ? TIMELINE.end : opts.startAt)
  }

  destroy() {
    cancelAnimationFrame(this.raf)
    this.raf = 0
    clearTimeout(this.resizeTimer)
    this.io.disconnect()
    this.ro.disconnect()
    this.cleanup.forEach((f) => f())
  }

  restart(at: number) {
    this.fit()
    this.root.classList.add('noanim')
    this.buildScene()
    this.reveal = null
    this.aurOpacity = -1
    this.ctx.globalCompositeOperation = 'source-over'
    this.ctx.clearRect(0, 0, this.W, this.H)
    this.el.scene.style.transformOrigin = ''
    this.t0 = performance.now() - at * 1000
    this.updateDom(at)
    void this.root.offsetWidth
    requestAnimationFrame(() => requestAnimationFrame(() => this.root.classList.remove('noanim')))
    if (!this.raf) this.raf = requestAnimationFrame(this.loop)
  }

  private fit() {
    const r = this.cv.getBoundingClientRect()
    const d = Math.min(window.devicePixelRatio || 1, 2)
    this.W = r.width
    this.H = r.height
    this.cv.width = Math.round(r.width * d)
    this.cv.height = Math.round(r.height * d)
    this.ctx.setTransform(d, 0, 0, d, 0, 0)
  }

  private buildScene() {
    this.name = layoutName(this.W, this.H, this.opts.name)
    this.el.hud.style.top = `${this.name.bottom + 26}px`
    this.buildNetwork()
    this.netPts = this.name.pts.map((_, i) => ({
      n: i % this.nodes.length,
      jx: (Math.random() - 0.5) * 14,
      jy: (Math.random() - 0.5) * 14,
      c: (Math.random() * 3) | 0,
    }))
    this.stars = Array.from({ length: isNarrow(this.W) ? 90 : 170 }, () => ({
      x: Math.random() * this.W, y: Math.random() * this.H, r: Math.random() * 1.3 + 0.3, p: Math.random() * 9,
    }))
  }

  private relayout() {
    if (this.reveal) {
      this.name = layoutName(this.W, this.H, this.opts.name)
      this.el.hud.style.top = `${this.name.bottom + 26}px`
      this.reveal.retarget(this.name.pts)
      this.stars = Array.from({ length: isNarrow(this.W) ? 90 : 170 }, () => ({
        x: Math.random() * this.W, y: Math.random() * this.H, r: Math.random() * 1.3 + 0.3, p: Math.random() * 9,
      }))
    } else {
      this.buildScene()
    }
  }

  private buildNetwork() {
    const narrow = isNarrow(this.W)
    const layers = narrow ? [4, 6, 8, 9, 8, 6, 4] : [5, 8, 11, 13, 11, 8, 5]
    const spacing = Math.min(this.W, 1000) / (narrow ? 6.2 : 8.5)
    const gap = Math.min(this.H / (narrow ? 17 : 15), 34)
    this.nodes = []
    const ids: number[][] = []
    layers.forEach((count, l) => {
      ids[l] = []
      for (let i = 0; i < count; i++) {
        ids[l].push(this.nodes.length)
        this.nodes.push({ x: (l - (layers.length - 1) / 2) * spacing, y: (i - (count - 1) / 2) * gap, z: (Math.random() - 0.5) * 60 })
      }
    })
    this.edges = []
    for (let l = 0; l < layers.length - 1; l++)
      for (const a of ids[l])
        for (let j = 0; j < 3; j++) this.edges.push([a, ids[l + 1][(Math.random() * ids[l + 1].length) | 0], Math.random()])
  }

  /** Projects the 3D network for local time u (seconds since it appeared). */
  private project(u: number): [number, number, number][] {
    const cx = this.W / 2, cy = this.H / 2, f = 520
    const ang = -1.05 + u * 0.3
    const camZ = 380 - Math.min(u, 4) * 60
    const ca = Math.cos(ang), sa = Math.sin(ang)
    return this.nodes.map((n) => {
      const X = n.x * ca - n.z * sa
      const Z = n.x * sa + n.z * ca + camZ
      const k = f / Math.max(60, f + Z)
      return [cx + X * k, cy + n.y * k, k]
    })
  }

  private drawNetwork(np: [number, number, number][], alpha: number, excite: number, t: number) {
    const { ctx } = this
    ctx.lineWidth = 1
    ctx.strokeStyle = rgba(COLOR.violet, (0.13 + excite * 0.3) * alpha)
    ctx.beginPath()
    for (const [i, j] of this.edges) { ctx.moveTo(np[i][0], np[i][1]); ctx.lineTo(np[j][0], np[j][1]) }
    ctx.stroke()
    ctx.fillStyle = rgba(COLOR.mint, 0.95 * alpha)
    ctx.beginPath()
    for (const [i, j, o] of this.edges) {
      const A = np[i], B = np[j], p = (t * (0.9 + excite * 3) + o) % 1
      const x = A[0] + (B[0] - A[0]) * p, y = A[1] + (B[1] - A[1]) * p
      ctx.moveTo(x + 2 + excite, y)
      ctx.arc(x, y, 1.8 + excite, 0, Math.PI * 2)
    }
    ctx.fill()
    for (let c = 0; c < 3; c++) {
      ctx.fillStyle = rgba(PALETTE[c], 0.8 * alpha)
      ctx.beginPath()
      for (const p of this.netPts) {
        if (p.c !== c) continue
        const n = np[p.n]
        ctx.rect(n[0] + p.jx * n[2], n[1] + p.jy * n[2], 1.7, 1.7)
      }
      ctx.fill()
    }
  }

  private drawShockwave(t: number) {
    const u = t - TIMELINE.shockwave
    if (u < 0 || u > 1.3) return
    const { ctx, W, H } = this, k = 1 - u / 1.3, R = Math.max(W, H), cy = this.name.cy
    ctx.lineWidth = 2.5 * k + 0.5
    ctx.strokeStyle = rgba(COLOR.mint, k * 0.8)
    ctx.beginPath(); ctx.arc(W / 2, cy, u * R * 0.75, 0, Math.PI * 2); ctx.stroke()
    ctx.strokeStyle = rgba(COLOR.lilac, k * 0.5)
    ctx.beginPath(); ctx.arc(W / 2, cy, u * R * 0.45, 0, Math.PI * 2); ctx.stroke()
    if (u < 0.35) { ctx.fillStyle = rgba(COLOR.lilac, (1 - u / 0.35) * 0.16); ctx.fillRect(0, 0, W, H) }
  }

  private loop = (now: number) => {
    if (!this.visible) { this.raf = 0; return }
    const t = (now - this.t0) / 1000
    this.drawFrame(t)
    this.updateDom(t)
    if (!this.finished && t > TIMELINE.end) { this.finished = true; this.opts.onFinished?.() }
    this.raf = requestAnimationFrame(this.loop)
  }

  private drawFrame(t: number) {
    const { ctx, W, H } = this, T = TIMELINE
    // Fade the previous frame instead of clearing it: gives every particle a short trail.
    ctx.globalCompositeOperation = 'destination-out'
    ctx.fillStyle = `rgba(0,0,0,${this.reveal ? 0.45 : 0.35})`
    ctx.fillRect(0, 0, W, H)
    ctx.globalCompositeOperation = 'lighter'

    for (const s of this.stars) {
      ctx.fillStyle = rgba(COLOR.ink, (0.3 + 0.25 * Math.sin(t * 1.3 + s.p)) * 0.6)
      ctx.fillRect(s.x, s.y, s.r, s.r)
    }

    const aur = t < T.reveal ? clamp01((t - 5) / 3) * 0.45 : 0.45 + 0.55 * easeOut((t - T.reveal) / 1.5)
    const rounded = Math.round(aur * 100) / 100
    if (rounded !== this.aurOpacity) { this.aurOpacity = rounded; this.el.aur.style.opacity = String(rounded) }

    if (t >= T.network && t < T.reveal) {
      this.drawNetwork(this.project(t - T.network), easeOut((t - T.network) / 0.9), t > T.promptSent ? 1 : 0, t)
    }
    if (t >= T.reveal) {
      if (!this.reveal) {
        const np = this.project(T.reveal - T.network)
        const src = this.netPts.map((p) => {
          const n = np[p.n]
          return { x: n[0] + p.jx * n[2], y: n[1] + p.jy * n[2], c: p.c }
        })
        this.reveal = new Reveal(this, src, this.name.pts, T.reveal, this.opts.reducedMotion)
      }
      this.reveal.draw(ctx, t)
      if (!this.opts.reducedMotion) this.drawShockwave(t)
    }
  }

  private updateDom(t: number) {
    const T = TIMELINE, el = this.el
    el.laptop.classList.toggle('in', t > T.laptopIn)
    el.laptop.classList.toggle('on', t > T.screenOn)
    el.lid.classList.toggle('open', t > T.lidOpen)
    el.lid.classList.toggle('on', t > T.screenOn)
    el.boot.classList.toggle('in', t > T.bootText && t < T.bootTextOut)

    const dive = t > T.dive
    if (dive && !el.scene.classList.contains('push')) {
      // Zoom towards the centre of the screen, wherever the layout put it.
      const r = el.screen.getBoundingClientRect(), sr = el.scene.getBoundingClientRect()
      el.scene.style.transformOrigin = `${r.left + r.width / 2 - sr.left}px ${r.top + r.height / 2 - sr.top}px`
    }
    el.scene.classList.toggle('push', dive)
    el.scene.classList.toggle('gone', t > T.sceneGone)

    el.prompt.classList.toggle('in', t > T.promptShow && t < T.reveal)
    el.prompt.classList.toggle('sent', t > T.promptSent)
    el.prompt.classList.toggle('done', t >= T.reveal)
    const q = this.opts.prompt
    const typed = q.slice(0, Math.floor(clamp01((t - T.promptType) / (q.length * 0.065)) * q.length))
    if (typed !== this.lastTyped) { this.lastTyped = typed; el.typed.textContent = typed }

    const shown = Math.floor((t - T.hud) / 0.07)
    el.words.forEach((w, i) => w.classList.toggle('in', i < shown))
    const after = T.hud + el.words.length * 0.07
    el.highlights.forEach((h, i) => h.classList.toggle('in', t > after + 0.2 + i * 0.12))
    el.enter.classList.toggle('in', t > after + 0.9)
    const skipGone = t >= T.reveal
    el.skip.classList.toggle('hidden', skipGone)
    el.skip.tabIndex = skipGone ? -1 : 0
  }
}
