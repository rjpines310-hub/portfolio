import { useEffect, useRef, useState } from 'react'
import { ArrowDownToLine, Code2, Hand, Orbit, Sparkles, Star } from 'lucide-react'
import { iconMap } from '../data/icons'
import type { SkillGroup } from '../types'
import { useIsDark } from '../theme'

type Body = { x: number, y: number, vx: number, vy: number, w: number, h: number, held: boolean }

const darkPalette = ['#a5e6c1', '#5eead4', '#fdba74', '#7dd3fc', '#d9f99d']
const lightPalette = ['#1f7a4f', '#0f766e', '#c2410c', '#0369a1', '#4d7c0f']
const REPEL = 110
const GRAVITY = 0.45
const MAX_V = 14

// Skills floating in zero gravity (or piled up when gravity is switched on); they can be pushed by the cursor, grabbed and thrown, or shaken
export default function GravitySkills({ groups, note = 'Core skills I use most — tap a category to filter', hint = 'Grab, throw, or poke the skills — or flip gravity on' }: { groups: SkillGroup[], note?: string, hint?: string }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const pillRefs = useRef<(HTMLDivElement | null)[]>([])
  const [focus, setFocus] = useState<number | null>(null)
  const palette = useIsDark() ? darkPalette : lightPalette
  const shake = useRef<() => void>(() => {})
  const [gravity, setGravity] = useState(false)
  const gravityOn = useRef(false)
  const toggleGravity = useRef<(on: boolean) => void>(() => {})
  const items = groups.flatMap((g, gi) => g.items.map(label => ({ label, gi, star: !!g.featured?.includes(label) })))

  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // make the box roomy enough that floating pills cover about 35% of it
    const area = pillRefs.current.reduce((sum, el) => sum + el!.offsetWidth * el!.offsetHeight, 0)
    box.style.height = `${Math.max(box.clientHeight, Math.ceil(area / (box.clientWidth * 0.35)))}px`
    let W = box.clientWidth, H = box.clientHeight, raf = 0, visible = false
    const pointer = { x: -1e4, y: -1e4 }
    const rand = (a: number, b: number) => a + Math.random() * (b - a)

    // scatter the pills without overlaps (best effort)
    const bodies: Body[] = []
    pillRefs.current.forEach(el => {
      const w = el!.offsetWidth, h = el!.offsetHeight
      let x = 0, y = 0
      for (let t = 0; t < 80; t++) {
        x = rand(0, W - w); y = rand(36, H - h)
        if (!bodies.some(b => x < b.x + b.w + 6 && x + w + 6 > b.x && y < b.y + b.h + 6 && y + h + 6 > b.y)) break
      }
      bodies.push({ x, y, vx: still ? 0 : rand(-0.6, 0.6), vy: still ? 0 : rand(-0.6, 0.6), w, h, held: false })
    })

    // refs can already be detached for one frame while the page unmounts
    const draw = () => bodies.forEach((b, i) => { const el = pillRefs.current[i]; if (el) el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)` })

    const tick = () => {
      const g = gravityOn.current
      for (const b of bodies) {
        if (b.held) continue
        // cursor pushes nearby pills away (with gravity, a little upward too)
        const cx = b.x + b.w / 2, cy = b.y + b.h / 2, dx = cx - pointer.x, dy = cy - pointer.y, d = Math.hypot(dx, dy)
        if (d < REPEL && d > 0) { const f = (1 - d / REPEL) * (g ? 1.4 : 0.6); b.vx += (dx / d) * f; b.vy += (dy / d) * f - (g ? f * 0.4 : 0) }
        if (g) {
          b.vy += GRAVITY
          b.vx *= 0.99
        } else {
          b.vx *= 0.985; b.vy *= 0.985
          // keep everything gently drifting
          if (!still && Math.hypot(b.vx, b.vy) < 0.25) { b.vx += rand(-0.06, 0.06); b.vy += rand(-0.06, 0.06) }
        }
        b.vx = Math.max(-MAX_V, Math.min(MAX_V, b.vx)); b.vy = Math.max(-MAX_V * 2, Math.min(MAX_V * 2, b.vy))
        b.x += b.vx; b.y += b.vy
        const wall = g ? 0.5 : 0.9
        if (b.x < 0) { b.x = 0; b.vx = Math.abs(b.vx) * wall } else if (b.x + b.w > W) { b.x = W - b.w; b.vx = -Math.abs(b.vx) * wall }
        if (b.y < 0) { b.y = 0; b.vy = Math.abs(b.vy) * wall }
        if (b.y + b.h > H) {
          b.y = H - b.h
          // with gravity: small bounce, then friction so pills come to rest
          if (g) { b.vy = Math.abs(b.vy) > 1.5 ? -b.vy * 0.3 : 0; b.vx *= 0.85 } else b.vy = -Math.abs(b.vy) * wall
        }
      }
      // pill-to-pill contacts, solved a few times per frame so stacks stay stable
      for (let pass = 0; pass < (g ? 8 : 2); pass++) {
        for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i], b = bodies[j]
          const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)
          const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y)
          if (ox <= 0 || oy <= 0) continue
          const ka = a.held ? 0 : b.held ? 1 : 0.5, kb = 1 - ka
          if (!g) {
            // floating: push apart along the shallower overlap and trade velocities on that axis
            const ax = ox < oy ? 'x' : 'y', vk = ox < oy ? 'vx' : 'vy', o = Math.min(ox, oy)
            const s = a[ax] < b[ax] ? -1 : 1
            a[ax] += s * o * ka; b[ax] -= s * o * kb
            if (pass === 0) {
              if (!a.held && !b.held) [a[vk], b[vk]] = [b[vk], a[vk]]
              else if (a.held) b[vk] = -s * Math.abs(b[vk]) + a[vk]; else a[vk] = s * Math.abs(a[vk]) + b[vk]
            }
          } else if (ox < oy) {
            const s = a.x < b.x ? -1 : 1
            a.x += s * ox * ka; b.x -= s * ox * kb
            const v = (a.vx + b.vx) / 2
            if (!a.held) a.vx = v + s * 0.3
            if (!b.held) b.vx = v - s * 0.3
          } else {
            // the upper pill gets pushed up (stacks rest on what's beneath them), unless it's being held
            const [top, bottom] = a.y < b.y ? [a, b] : [b, a]
            if (top.held) bottom.y += oy; else top.y -= oy
            // inelastic: the pair moves together vertically, with some friction sideways
            const v = a.held ? a.vy : b.held ? b.vy : (a.vy + b.vy) / 2
            a.vy = b.vy = v
            if (!a.held) a.vx *= 0.92
            if (!b.held) b.vx *= 0.92
          }
          for (const c of [a, b]) { c.y = Math.max(0, Math.min(c.y, H - c.h)); c.x = Math.max(0, Math.min(W - c.w, c.x)) }
        }
      }
    }

    const step = () => {
      tick(); draw()
      if (visible) raf = requestAnimationFrame(step)
    }
    draw()
    shake.current = () => bodies.forEach(b => {
      if (b.held) return
      if (gravityOn.current) { b.vy = rand(-16, -9); b.vx = rand(-6, 6) } else { b.vx = rand(-8, 8); b.vy = rand(-8, 8) }
    })
    // switching gravity off gives everything a small push so the pile lifts apart
    toggleGravity.current = (on: boolean) => {
      gravityOn.current = on
      if (!on) bodies.forEach(b => { if (!b.held) { b.vy = rand(-4, -1.5); b.vx = rand(-1.5, 1.5) } })
      // with reduced motion, settle instantly instead of animating
      if (still) { for (let t = 0; t < 600; t++) tick(); draw() }
    }

    // only simulate while the box is on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(step)
    })
    io.observe(box)
    const ro = new ResizeObserver(() => { W = box.clientWidth; H = box.clientHeight })
    ro.observe(box)

    // the box may be scaled by a parent animation; map screen pixels back to the box's own pixels
    const local = (e: PointerEvent) => {
      const r = box.getBoundingClientRect(), k = box.offsetWidth / r.width
      return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k }
    }
    const onMove = (e: PointerEvent) => { const p = local(e); pointer.x = p.x; pointer.y = p.y }
    const onLeave = () => { pointer.x = -1e4; pointer.y = -1e4 }
    box.addEventListener('pointermove', onMove)
    box.addEventListener('pointerleave', onLeave)

    // grab and throw
    const cleanups = pillRefs.current.map((el, i) => {
      const b = bodies[i]
      let off = { x: 0, y: 0 }, last = { x: 0, y: 0, t: 0 }
      const down = (e: PointerEvent) => {
        e.preventDefault()
        el!.setPointerCapture(e.pointerId)
        const p = local(e)
        b.held = true; b.vx = b.vy = 0
        off = { x: p.x - b.x, y: p.y - b.y }; last = { ...p, t: performance.now() }
        el!.dataset.held = 'true'
      }
      const move = (e: PointerEvent) => {
        if (!b.held) return
        const p = local(e), now = performance.now(), dt = Math.max(16, now - last.t)
        b.vx = ((p.x - last.x) / dt) * 16; b.vy = ((p.y - last.y) / dt) * 16
        b.x = Math.max(0, Math.min(W - b.w, p.x - off.x)); b.y = Math.max(0, Math.min(H - b.h, p.y - off.y))
        last = { ...p, t: now }
      }
      const up = () => { b.held = false; delete el!.dataset.held }
      el!.addEventListener('pointerdown', down)
      el!.addEventListener('pointermove', move)
      el!.addEventListener('pointerup', up)
      el!.addEventListener('pointercancel', up)
      return () => {
        el!.removeEventListener('pointerdown', down); el!.removeEventListener('pointermove', move)
        el!.removeEventListener('pointerup', up); el!.removeEventListener('pointercancel', up)
      }
    })

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
      box.removeEventListener('pointermove', onMove); box.removeEventListener('pointerleave', onLeave)
      cleanups.forEach(c => c())
    }
  }, [items.length])

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {groups.map((g, gi) => {
          const Icon = iconMap[g.icon] ?? Code2
          const on = focus === gi
          return (
            <button key={g.title} type="button" onClick={() => setFocus(on ? null : gi)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm border transition ${on ? 'bg-white/5' : 'border-white/10 text-muted hover:text-text'}`}
              style={on ? { borderColor: palette[gi % palette.length], color: palette[gi % palette.length] } : undefined}>
              <Icon size={15} style={{ color: palette[gi % palette.length] }}/>{g.title}
            </button>
          )
        })}
        <div className="ml-auto flex gap-2">
        <button type="button" onClick={() => { toggleGravity.current(!gravity); setGravity(!gravity) }} aria-pressed={gravity}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-medium border border-white/15 bg-white/[0.03] text-text/85 hover:bg-white/[0.07] transition">
          {gravity ? <><Orbit size={15}/> Zero gravity</> : <><ArrowDownToLine size={15}/> Gravity</>}
        </button>
        <button type="button" onClick={() => shake.current()}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-medium bg-accent/10 border border-accent/40 text-accent hover:bg-accent/20 transition">
          <Sparkles size={15}/> Shake
        </button>
        </div>
      </div>
      <p className="mb-4 -mt-1 text-sm text-muted min-h-5">
        {focus !== null ? groups[focus].description : <span className="inline-flex items-center gap-1.5"><Star size={12} className="text-accent" fill="currentColor"/> {note}</span>}
      </p>
      <div ref={boxRef} className="relative h-[560px] sm:h-[480px] rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(47,133,90,0.12),transparent_70%)] overflow-hidden touch-none select-none">
        <div aria-hidden className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(rgba(165,230,193,1)_1px,transparent_1px),linear-gradient(90deg,rgba(165,230,193,1)_1px,transparent_1px)] bg-[size:40px_40px]"/>
        <p className="absolute top-4 inset-x-0 text-center text-xs text-muted/70 inline-flex items-center justify-center gap-1.5 pointer-events-none"><Hand size={13}/> {hint}</p>
        {items.map((it, i) => {
          const color = palette[it.gi % palette.length]
          const dim = focus !== null && focus !== it.gi
          return (
            <div key={`${it.gi}-${it.label}`} ref={el => { pillRefs.current[i] = el }}
              className="absolute left-0 top-0 cursor-grab active:cursor-grabbing data-[held]:z-10 will-change-transform">
              <span className={`flex items-center gap-1.5 whitespace-nowrap px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-xs sm:text-sm border transition-[opacity,box-shadow,scale] duration-300 hover:scale-110 ${it.star ? 'font-semibold bg-bg/90' : 'font-medium bg-bg/90'} ${dim ? 'opacity-20' : 'opacity-100'}`}
                style={{ borderColor: it.star ? color : `${color}55`, color, backgroundImage: it.star ? `linear-gradient(${color}22, ${color}22)` : undefined, boxShadow: focus === it.gi || it.star ? `0 0 18px ${color}33` : undefined }}>
                {it.star && <Star size={11} fill="currentColor"/>}{it.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
