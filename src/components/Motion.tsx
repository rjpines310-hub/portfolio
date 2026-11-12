import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, AnimatePresence, animate, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import Plexus from './Plexus'
import { projects } from '../data/projects'

const ease = [0.22, 1, 0.36, 1] as const

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  return <motion.div style={{ scaleX }} className="fixed top-0 inset-x-0 h-1 origin-left z-50 bg-gradient-to-r from-primary via-accent to-orange-400"/>
}

// Fades in while sliding and zooming from `scale` up to full size
export function Reveal({ children, delay = 0, x = 0, y = 40, scale = 0.85, className }: { children: ReactNode, delay?: number, x?: number, y?: number, scale?: number, className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, x, y, scale }} whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </motion.div>
  )
}

// Heading that zooms down from oversized and blurred into place
export function ZoomTitle({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <motion.h2 className={className} initial={{ opacity: 0, scale: 1.8, filter: 'blur(12px)' }} whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, ease }}>
      {children}
    </motion.h2>
  )
}

// Scroll-linked zoom: grows to full size as it reaches the middle of the screen, shrinks again as it leaves
export function ZoomSection({ children, className, min = 0.82 }: { children: ReactNode, className?: string, min?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [min, 1, 1, min]), { stiffness: 140, damping: 24 })
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3])
  return <motion.div ref={ref} style={{ scale, opacity }} className={className}>{children}</motion.div>
}

// Parallax: moves a child at a different speed than the page while its section scrolls past
export function Parallax({ children, speed = 0.3, className }: { children: ReactNode, speed?: number, className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [speed * 200, speed * -200])
  return <motion.div ref={ref} style={{ y }} className={className}>{children}</motion.div>
}

// Image inside a frame that zooms out from close-up as it scrolls into view, and zooms in on hover
export function ZoomImage({ src, alt, className, imgClassName }: { src: string, alt: string, className?: string, imgClassName?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.5, 1])
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ''}`}>
      <motion.img src={src} alt={alt} style={{ scale }} whileHover={{ scale: 1.08 }} transition={{ duration: 0.5 }} className={imgClassName}/>
    </div>
  )
}

export function CountUp({ to, delay = 0 }: { to: number, delay?: number }) {
  const n = useMotionValue(0)
  const text = useTransform(n, v => Math.round(v).toString())
  useEffect(() => { const c = animate(n, to, { duration: 1.6, delay, ease: 'easeOut' }); return () => c.stop() }, [n, to, delay])
  return <motion.span>{text}</motion.span>
}

function GlassPanel({ className, delay, title, children }: { className: string, delay: number, title: string, children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, type: 'spring', stiffness: 180, damping: 14 }}
      whileHover={{ scale: 1.08 }} className={`absolute z-30 ${className}`}>
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
        className="px-4 py-2.5 rounded-2xl bg-bg/70 backdrop-blur-md border border-accent/20 shadow-[0_0_35px_rgba(120,235,215,0.15)]">
        <p className="text-[10px] uppercase tracking-[0.18em] text-accent/80 mb-1.5">{title}</p>
        {children}
      </motion.div>
    </motion.div>
  )
}

// Toast that cycles through finished projects, like a live deploy feed
function ShippedToast() {
  const done = projects.filter(p => p.status === 'Completed')
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = window.setInterval(() => setI(n => (n + 1) % done.length), 2600)
    return () => window.clearInterval(t)
  }, [done.length])
  return (
    <GlassPanel delay={1.6} title="Project delivered" className="right-0 bottom-2">
      <div className="w-48 h-5 overflow-hidden flex items-center gap-2">
        <CheckCircle2 size={14} className="text-accent shrink-0"/>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p key={done[i].id} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.4, ease }}
            className="text-xs font-semibold truncate">{done[i].title}</motion.p>
        </AnimatePresence>
      </div>
    </GlassPanel>
  )
}

const shipped = projects.filter(p => p.status === 'Completed').length
const networkLabels = ['React', 'TypeScript', 'Node.js', 'MySQL', 'Cybersecurity', 'React Native', 'PostgreSQL']

// Hero visual: cut-out portrait wrapped in a glowing neural-network plexus
export function HeroPhotos() {
  const ref = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 15 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 15 })
  // the portrait leans slightly further than the network, for depth
  const px = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 16 })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const mainY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const zoom = useTransform(scrollYProgress, [0, 1], [1, 0.7])
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0])

  const move = (e: React.MouseEvent) => {
    const b = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - b.left) / b.width - 0.5)
    my.set((e.clientY - b.top) / b.height - 0.5)
  }

  return (
    <motion.div ref={ref} onMouseMove={move} onMouseLeave={() => { mx.set(0); my.set(0) }}
      style={{ rotateX: rx, rotateY: ry, scale: zoom, opacity: fade, transformPerspective: 1000 }} className="relative h-[460px] sm:h-[540px]">
      {/* glowing core behind the network */}
      <motion.div animate={{ scale: [1, 1.12, 1], opacity: [0.8, 1, 0.8] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[85%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(94,234,212,0.18),rgba(34,211,238,0.07)_40%,transparent_70%)] blur-2xl"/>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.3 }} className="absolute -inset-10 [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_78%)]">
        <Plexus imgRef={imgRef} src="/me/toga-cut.png" labels={networkLabels}/>
      </motion.div>

      <motion.div style={{ y: mainY, x: px }} className="absolute inset-x-0 bottom-0 h-[400px] sm:h-[510px] flex justify-center z-10 pointer-events-none">
        <motion.div initial={{ opacity: 0, y: 120, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1.2, delay: 0.35, ease }}
          className="relative h-full w-fit [mask-image:linear-gradient(to_bottom,black_78%,transparent)]">
          <img ref={imgRef} src="/me/toga-cut.png" alt="RJ Pines in graduation toga"
            className="h-full w-auto max-w-none [filter:saturate(0.85)_contrast(0.92)_brightness(0.85)]"/>
          {/* subtle palette tint */}
          <div className="absolute inset-0 [mask-image:url(/me/toga-cut.png)] [mask-size:100%_100%]">
            <div className="absolute inset-0 mix-blend-color bg-primary opacity-[0.06]"/>
          </div>
        </motion.div>
      </motion.div>

      <GlassPanel delay={1.3} title="Track record" className="right-0 top-[38%]">
        <div className="flex gap-4">
          <div><p className="text-xl font-bold text-accent leading-none"><CountUp to={projects.length} delay={1.4}/>+</p><p className="text-[10px] text-muted mt-1">Projects</p></div>
          <div><p className="text-xl font-bold text-orange-600 dark:text-orange-300 leading-none"><CountUp to={shipped} delay={1.5}/></p><p className="text-[10px] text-muted mt-1">Delivered</p></div>
        </div>
      </GlassPanel>
      <ShippedToast/>

    </motion.div>
  )
}

// Cycles through words, each one zooming and sliding in like a slot machine
export function RotatingWord({ words, interval = 2200, className }: { words: string[], interval?: number, className?: string }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = window.setInterval(() => setI(n => (n + 1) % words.length), interval)
    return () => window.clearInterval(t)
  }, [words.length, interval])
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom whitespace-nowrap pr-[0.1em]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={words[i]} initial={{ y: '105%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-105%', opacity: 0 }} transition={{ duration: 0.7, ease }} className={`inline-block leading-[1.15] ${className ?? ''}`}>
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

// Button that leans toward the cursor, with a light sweep across it
export function MagneticButton({ href, children, className }: { href: string, children: ReactNode, className?: string }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 12 }), sy = useSpring(y, { stiffness: 200, damping: 12 })
  const move = (e: React.MouseEvent) => {
    const b = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - b.left - b.width / 2) * 0.35)
    y.set((e.clientY - b.top - b.height / 2) * 0.35)
  }
  return (
    <motion.a href={href} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }} style={{ x: sx, y: sy }} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
      className={`relative overflow-hidden ${className ?? ''}`}>
      <motion.span aria-hidden animate={{ x: ['-120%', '220%'] }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
        className="absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"/>
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </motion.a>
  )
}

// Card that tilts toward the cursor, with a glare and a border glow that follow it
export function TiltCard({ children, className }: { children: ReactNode, className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useSpring(0, { stiffness: 200, damping: 18 }), ry = useSpring(0, { stiffness: 200, damping: 18 })
  const move = (e: React.MouseEvent) => {
    const el = ref.current!
    const b = el.getBoundingClientRect()
    const px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height
    rx.set((0.5 - py) * 12); ry.set((px - 0.5) * 12)
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
  }
  return (
    <motion.div ref={ref} onMouseMove={move} onMouseLeave={() => { rx.set(0); ry.set(0) }} style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }}
      className={`group/tilt relative ${className ?? ''}`}>
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-300 bg-[radial-gradient(350px_circle_at_var(--mx)_var(--my),rgba(165,230,193,0.12),transparent_45%)]"/>
      <div aria-hidden style={borderOnly} className="pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-300 bg-[radial-gradient(220px_circle_at_var(--mx)_var(--my),rgba(165,230,193,0.9),transparent_60%)]"/>
    </motion.div>
  )
}
// shows only the element's padding ring, turning a background into a border
const borderOnly = {
  maskImage: 'linear-gradient(#000 0 0), linear-gradient(#000 0 0)',
  maskClip: 'content-box, border-box',
  maskComposite: 'exclude',
  WebkitMaskComposite: 'xor',
} as React.CSSProperties

// Heading whose words slide up one by one from behind a mask
export function WordsTitle({ text, className }: { text: string, className?: string }) {
  return (
    <motion.h2 className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} transition={{ staggerChildren: 0.08 }}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-1 mr-[0.25em]">
          <motion.span className="inline-block" variants={{ hidden: { y: '110%', rotate: 6 }, show: { y: '0%', rotate: 0, transition: { duration: 0.7, ease } } }}>{w}</motion.span>
        </span>
      ))}
    </motion.h2>
  )
}

// Wrapper that wipes its content open left-to-right like a curtain
export function Wipe({ children, className, delay = 0 }: { children: ReactNode, className?: string, delay?: number }) {
  return (
    <motion.div className={className} initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </motion.div>
  )
}

// Vertical timeline whose line draws itself as you scroll, with a glowing dot riding the tip
export function ScrollTimeline({ children, className }: { children: ReactNode, className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const top = useTransform(p, [0, 1], ['0%', '100%'])
  return (
    <div ref={ref} className={`relative pl-8 ${className ?? ''}`}>
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-white/10"/>
      <motion.div style={{ scaleY: p }} className="absolute left-0 top-0 bottom-0 w-0.5 origin-top bg-gradient-to-b from-accent to-primary"/>
      <motion.span style={{ top }} className="absolute -left-[5px] -mt-1.5 w-3 h-3 rounded-full bg-accent shadow-[0_0_14px_4px_rgba(165,230,193,0.6)]"/>
      {children}
    </div>
  )
}

// Soft glowing ring that trails the cursor and swells over anything clickable (mouse devices only)
export function CursorGlow() {
  const [enabled] = useState(() => window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 300, damping: 28 }), sy = useSpring(y, { stiffness: 300, damping: 28 })
  const [active, setActive] = useState(false)
  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY)
      setActive(!!(e.target as HTMLElement).closest?.('a, button, input, textarea'))
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [enabled, x, y])
  if (!enabled) return null
  return (
    <>
      <motion.div aria-hidden style={{ x: sx, y: sy }} animate={{ scale: active ? 1.8 : 1, opacity: active ? 0.9 : 0.5 }}
        className="pointer-events-none fixed left-0 top-0 z-[60] -ml-5 -mt-5 w-10 h-10 rounded-full border border-accent/70 bg-accent/5"/>
      <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[60] -ml-1 -mt-1 w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(165,230,193,0.7)]"/>
    </>
  )
}
