import { useEffect, useRef, type RefObject } from 'react'
import { isDark } from '../theme'

type Node = { x: number, y: number, vx: number, vy: number, r: number, label?: string, primary?: boolean, home?: [number, number], anchor?: [number, number], phase: number }

const LINK = 110
const LINK_MOUSE = 160

// Points along the edge of a cut-out's alpha channel, normalised to 0..1
async function silhouetteEdge(src: string, count: number): Promise<[number, number][]> {
  const img = new Image()
  img.src = src
  await img.decode()
  const h = 140, w = Math.round(h * img.naturalWidth / img.naturalHeight)
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  const g = c.getContext('2d')!
  g.drawImage(img, 0, 0, w, h)
  const a = g.getImageData(0, 0, w, h).data
  const solid = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && a[(y * w + x) * 4 + 3] > 128
  const edge: [number, number][] = []
  // the image border is a crop, not part of the outline
  for (let y = 1; y < h; y++) for (let x = 1; x < w - 1; x++) {
    if (solid(x, y) && (!solid(x - 1, y) || !solid(x + 1, y) || !solid(x, y - 1))) edge.push([x / w, y / h])
  }
  // skip the flat bottom cut, then keep one point per grid cell so they spread evenly along the outline
  const usable = edge.filter(([, v]) => v < 0.9)
  const cell = Math.max(2, Math.round(usable.length / count)) / h
  const seen = new Set<string>()
  return usable.filter(([u, v]) => {
    const k = `${Math.floor(u * w / h / cell)},${Math.floor(v / cell)}`
    return seen.has(k) ? false : (seen.add(k), true)
  })
}

type Props = {
  /** cut-out portrait whose outline the network should trace */
  imgRef?: RefObject<HTMLImageElement | null>
  src?: string
  /** small labelled nodes that drift freely */
  labels?: string[]
  /** large labelled nodes laid out on a loose grid so they stay readable */
  primary?: string[]
  /** canvas area (px²) per unlabelled node; lower is denser */
  density?: number
}

// Glowing plexus network: drifting nodes, optional cluster tracing a cut-out's outline, labelled nodes and cursor links
export default function Plexus({ imgRef, src, labels = [], primary = [], density = 3000 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, raf = 0, alive = true
    let free: Node[] = [], outline: Node[] = []
    const mouse = { x: -1e4, y: -1e4 }

    const rand = (a: number, b: number) => a + Math.random() * (b - a)
    const spawn = (label?: string): Node => ({ x: rand(0, W), y: rand(0, H), vx: rand(-0.25, 0.25), vy: rand(-0.25, 0.25), r: label ? 2.6 : rand(0.8, 2), label, phase: rand(0, 6.28) })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = canvas.clientWidth; H = canvas.clientHeight
      canvas.width = W * dpr; canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round((W * H) / density)
      const cols = Math.max(2, Math.floor(W / 240)), rows = Math.ceil(primary.length / cols)
      const big = primary.map((label, i): Node => {
        const r = Math.floor(i / cols), c = i % cols
        // offset every other row for a less rigid layout; leave room for a heading at the top
        const stagger = cols > 2 ? (r % 2 ? 0.25 : -0.15) : 0
        const ax = (c + 0.5 + stagger) / cols, ay = 0.14 + ((r + 0.5) / rows) * 0.8
        return { ...spawn(label), x: ax * W, y: ay * H, r: 3.4, primary: true, anchor: [ax, ay] }
      })
      free = [...Array.from({ length: n }, () => spawn()), ...labels.map(l => spawn(l)), ...big]
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    if (src) silhouetteEdge(src, W < 400 ? 40 : 75).then(pts => {
      if (alive) outline = pts.map(p => ({ x: 0, y: 0, vx: 0, vy: 0, r: rand(1, 2.2), home: p, phase: rand(0, 6.28) }))
    })

    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect()
      mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top
    }
    const onLeave = () => { mouse.x = -1e4; mouse.y = -1e4 }
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)

    const frame = (t: number) => {
      const time = t / 1000
      ctx.clearRect(0, 0, W, H)
      const dark = isDark()
      // [r,g,b] for lines/halos, node cores, cursor links, big labels, small labels
      const c = dark
        ? { line: '94,234,230', core: '200,245,235', link: '190,255,235', big: 'rgba(235,255,248,0.95)', small: 'rgba(165,230,193,0.6)', k: 1 }
        : { line: '22,120,90', core: '15,90,65', link: '15,90,65', big: 'rgba(15,26,20,0.9)', small: 'rgba(31,122,79,0.75)', k: 1.3 }
      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over'

      // keep the outline nodes pinned to wherever the portrait currently is
      const img = imgRef?.current
      if (img && outline.length) {
        const cb = canvas.getBoundingClientRect(), ib = img.getBoundingClientRect()
        // on-screen rects include ancestor scaling (hero zoom/tilt); convert to canvas pixels
        const sx = W / cb.width, sy = H / cb.height
        for (const n of outline) {
          n.x = (ib.left - cb.left + n.home![0] * ib.width) * sx + Math.sin(time * 1.3 + n.phase) * 3
          n.y = (ib.top - cb.top + n.home![1] * ib.height) * sy + Math.cos(time * 1.1 + n.phase) * 3
        }
      }
      for (const n of free) {
        if (n.anchor) {
          // big nodes bob around their spot instead of wandering off
          n.x = n.anchor[0] * W + Math.sin(time * 0.5 + n.phase) * 14
          n.y = n.anchor[1] * H + Math.cos(time * 0.4 + n.phase) * 10
          continue
        }
        n.x += n.vx; n.y += n.vy
        if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20
        if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20
        // gentle pull toward the cursor
        const dx = mouse.x - n.x, dy = mouse.y - n.y, d2 = dx * dx + dy * dy
        if (d2 < LINK_MOUSE * LINK_MOUSE) { n.x += dx * 0.004; n.y += dy * 0.004 }
      }

      const all = [...outline, ...free]
      ctx.lineWidth = 0.6
      for (let i = 0; i < all.length; i++) {
        const a = all[i]
        for (let j = i + 1; j < all.length; j++) {
          const b = all[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy
          if (d2 > LINK * LINK) continue
          const k = 1 - Math.sqrt(d2) / LINK
          ctx.strokeStyle = `rgba(${c.line},${k * 0.35 * c.k})`
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
        }
        const dx = a.x - mouse.x, dy = a.y - mouse.y, d2 = dx * dx + dy * dy
        if (d2 < LINK_MOUSE * LINK_MOUSE) {
          ctx.strokeStyle = `rgba(${c.link},${(1 - Math.sqrt(d2) / LINK_MOUSE) * 0.45})`
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke()
        }
      }

      for (const n of all) {
        const tw = 0.6 + 0.4 * Math.sin(time * 2 + n.phase)
        ctx.fillStyle = `rgba(${c.line},${(n.primary ? 0.18 : 0.07) * tw})`
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 4, 0, 6.283); ctx.fill()
        ctx.fillStyle = `rgba(${c.core},${(n.primary ? 0.95 : 0.6) * tw})`
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.283); ctx.fill()
      }
      // labels drawn normally (not additively) so they stay crisp over the lines
      ctx.globalCompositeOperation = 'source-over'
      const bigLabels: { x: number, y: number, w: number }[] = []
      ctx.font = '600 15px Inter, system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillStyle = c.big
      for (const n of all) {
        if (!n.primary || !n.label) continue
        const w = ctx.measureText(n.label).width
        // keep the whole label inside the canvas
        const x = Math.min(Math.max(n.x, w / 2 + 10), W - w / 2 - 10)
        ctx.fillText(n.label, x, n.y + 22)
        bigLabels.push({ x, y: n.y + 17, w })
      }
      for (const n of all) {
        if (!n.label || n.primary) continue
        // hide small labels while they drift over a big one
        // keep the top strip clear for a heading
        if (primary.length && n.y < H * 0.12) continue
        if (bigLabels.some(b => Math.abs(n.x + 30 - b.x) < b.w / 2 + 40 && Math.abs(n.y - b.y) < 20)) continue
        {
          ctx.font = '600 11px Inter, system-ui, sans-serif'
          ctx.textAlign = 'left'
          ctx.fillStyle = c.small
          ctx.fillText(n.label, n.x + 7, n.y + 4)
        }
      }
      if (!still && running) raf = requestAnimationFrame(frame)
    }
    // only animate while the canvas is on screen and the tab is visible
    let running = false, onScreen = false
    const sync = () => {
      const next = onScreen && !document.hidden
      if (next === running) return
      running = next
      cancelAnimationFrame(raf)
      if (running) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync() })
    io.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    raf = requestAnimationFrame(frame)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [imgRef, src, labels, primary, density])

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none"/>
}
