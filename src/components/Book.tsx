import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import clsx from 'clsx'
import { ChevronLeft, ChevronRight, Code2, Download, GraduationCap, ArrowRight, RotateCcw } from 'lucide-react'
import { projects } from '../data/projects'
import { skillGroups, services } from '../data/skills'
import { iconMap } from '../data/icons'
import { socials } from '../data/socials'
import { experience } from '../data/experience'
import { education } from '../data/education'
import type { Project } from '../types'
import './Book.css'

type PageKind = 'cover' | 'paper' | 'endpaper' | 'back-cover'

interface Page {
  id: string
  kind: PageKind
  chapter?: string
  /** marks the first page of a chapter, listed in the contents */
  opens?: string
  content: ReactNode
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

const chunk = <T,>(arr: T[], n: number) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n))

function Opener({ n, title, lede }: { n: string; title: string; lede?: string }) {
  return (
    <div className="bk-opener">
      <span className="bk-chapter">Chapter {n}</span>
      <h3>{title}</h3>
      {lede && <p className="bk-lede">{lede}</p>}
    </div>
  )
}

function ProjectEntry({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }) {
  return (
    <article className="bk-project">
      <img src={p.image} alt="" loading="lazy" draggable={false} />
      <div className="bk-project-body">
        <div className="bk-meta">
          <span>{p.category}</span>
          <span className={`bk-status is-${p.status.toLowerCase().replace(' ', '-')}`}>{p.status}</span>
        </div>
        <h4>{p.title}</h4>
        <p>{p.description}</p>
        {p.technologies.length > 0 && (
          <div className="bk-chips">{p.technologies.slice(0, 4).map(t => <span key={t}>{t}</span>)}</div>
        )}
        <button type="button" className="bk-link" onClick={() => onOpen(p)}>View details <ArrowRight /></button>
      </div>
    </article>
  )
}

function buildPages(goToPage: (n: number) => void, openProject: (p: Project) => void): Page[] {
  const year = new Date().getFullYear()
  const pairs = chunk(projects, 2)
  let ch = 0
  const chapterNo = () => ROMAN[ch++]

  const pages: Page[] = [
    {
      id: 'cover', kind: 'cover', content: (
        <div className="bk-cover-frame">
          <span className="bk-cover-kicker">The Portfolio of</span>
          <div className="bk-monogram">RJ</div>
          <h3 className="bk-foil bk-cover-title">Renato (RJ)<br />Pines Jr.</h3>
          <div className="bk-rule" />
          <p className="bk-cover-sub">Full-Stack Developer · Software Engineer · Cybersecurity Graduate</p>
          <span className="bk-cover-foot">Vol. I — {year}</span>
        </div>
      ),
    },
    { id: 'contents', kind: 'paper', chapter: 'Contents', content: null },
    {
      id: 'about-1', kind: 'paper', chapter: 'About Me', opens: 'About Me', content: (
        <>
          <Opener n={chapterNo()} title="About Me" />
          <figure className="bk-portrait"><img src="/me/barong.jpg" alt="RJ Pines in barong" draggable={false} /></figure>
          <p className="bk-text bk-dropcap">I am a Full-Stack Developer and Bachelor of Science in Information Technology graduate specializing in Cybersecurity from Universidad de Manila.</p>
          <p className="bk-text">My experience spans software development, database design, system architecture, deployment, and business process automation. I have developed solutions ranging from internship management platforms and facial recognition attendance systems to e-commerce applications and community case monitoring systems.</p>
        </>
      ),
    },
    {
      id: 'about-2', kind: 'paper', chapter: 'About Me', content: (
        <>
          <h5 className="bk-subhead">Before the code</h5>
          <p className="bk-text">Before focusing on software development, I gained professional experience in Workforce Management at Startek Philippines, progressing from Real-Time Analyst to Workforce Management Supervisor. This background strengthened my analytical thinking, problem-solving, communication, and leadership skills.</p>
          <blockquote className="bk-quote">“I believe great software should be functional, secure, intuitive, and designed around the people who use it.”</blockquote>
          <h5 className="bk-subhead">At a glance</h5>
          <dl className="bk-facts">
            <dt>Degree</dt><dd>BS Information Technology — Cybersecurity</dd>
            <dt>School</dt><dd>Universidad de Manila</dd>
            <dt>Previously</dt><dd>WFM Supervisor, Startek Philippines</dd>
            <dt>Builds</dt><dd>Web apps, mobile apps & business systems</dd>
          </dl>
        </>
      ),
    },
    ...chunk(skillGroups, 3).map((groups, i): Page => ({
      id: `skills-${i}`, kind: 'paper', chapter: 'Skills', opens: i === 0 ? 'Skills' : undefined, content: (
        <>
          {i === 0 ? <Opener n={chapterNo()} title="Skills" lede="The tools I reach for, from interface to database." /> : <h5 className="bk-subhead">…and beyond the stack</h5>}
          {groups.map(g => {
            const Icon = iconMap[g.icon] ?? Code2
            return (
              <section key={g.title} className="bk-group">
                <h4><Icon /> {g.title}</h4>
                <div className="bk-chips">{g.items.map(item => <span key={item}>{item}</span>)}</div>
              </section>
            )
          })}
        </>
      ),
    })),
    ...pairs.map((pair, i): Page => ({
      id: `projects-${i}`, kind: 'paper', chapter: 'Projects', opens: i === 0 ? 'Projects' : undefined, content: (
        <>
          {i === 0
            ? <Opener n={chapterNo()} title="Projects" />
            : <h5 className="bk-subhead">Selected work · {i + 1} / {pairs.length}</h5>}
          {pair.map(p => <ProjectEntry key={p.id} p={p} onOpen={openProject} />)}
        </>
      ),
    })),
    {
      id: 'experience', kind: 'paper', chapter: 'Experience', opens: 'Experience', content: (
        <>
          <Opener n={chapterNo()} title="Experience" />
          <div className="bk-job">
            <h4>Freelance & Software Development</h4>
            <p className="bk-role">Full-Stack Developer · Independent Projects & Client Solutions</p>
            <ul className="bk-list">
              {experience[0].highlights!.map(h => <li key={h.projectId}><strong>{h.title}</strong></li>)}
              {experience[0].points.map(p => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </>
      ),
    },
    {
      id: 'experience-2', kind: 'paper', chapter: 'Experience', content: (
        <>
          <div className="bk-job">
            <h4>Startek Philippines Inc.</h4>
            <p className="bk-role">Workforce Management</p>
            <ol className="bk-steps">
              <li>Real-Time Analyst</li>
              <li>Workforce Management Supervisor</li>
            </ol>
            <ul className="bk-list">
              {experience[1].points.map(p => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <p className="bk-text bk-note">Years of watching real operations taught me what business software actually needs to do, and that's what I build now.</p>
        </>
      ),
    },
    {
      id: 'education', kind: 'paper', chapter: 'Education', opens: 'Education', content: (
        <>
          <Opener n={chapterNo()} title="Education" />
          <div className="bk-edu">
            <GraduationCap />
            <div>
              <h4>Universidad de Manila</h4>
              <p>Bachelor of Science in Information Technology</p>
              <p>Specialization in Cybersecurity · 2022 – 2026</p>
            </div>
          </div>
          <h5 className="bk-subhead">Earlier schooling</h5>
          <ul className="bk-list">
            {education.slice(1).map(e => (
              <li key={e.school}><strong>{e.school}</strong> — {e.detail ?? e.program} <span className="bk-years">{e.years}</span></li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: 'services', kind: 'paper', chapter: 'Services', opens: 'Services', content: (
        <>
          <Opener n={chapterNo()} title="Services" />
          <div className="bk-services">
            {services.map(s => {
              const Icon = iconMap[s.icon] ?? Code2
              return (
                <div key={s.title}>
                  <Icon />
                  <strong>{s.title}</strong>
                  <span>{s.description}</span>
                </div>
              )
            })}
          </div>
        </>
      ),
    },
    {
      id: 'contact', kind: 'paper', chapter: 'Contact', opens: 'Contact', content: (
        <>
          <Opener n={chapterNo()} title="Let's Build Something Meaningful" lede="Have a project in mind or looking for a developer to join your team? Let's connect and discuss how I can help." />
          <ul className="bk-contacts">
            {socials.map(({ label, handle, href, icon: Icon }) => (
              <li key={label}><a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer"><Icon /> {handle}</a></li>
            ))}
          </ul>
          <div className="bk-actions">
            <a href="#contact" className="bk-btn">Send a message</a>
            <a href="/resume.pdf" download="RJ-Pines-CV.pdf" className="bk-btn is-ghost"><Download /> Download CV</a>
          </div>
        </>
      ),
    },
    {
      id: 'endpaper', kind: 'endpaper', content: (
        <div className="bk-end">
          <span className="bk-foil bk-fin">Fin.</span>
          <p>Thanks for reading.</p>
          <button type="button" className="bk-btn is-foil" onClick={() => goToPage(0)}><RotateCcw /> Start over</button>
        </div>
      ),
    },
    {
      id: 'back-cover', kind: 'back-cover', content: (
        <div className="bk-cover-frame">
          <div className="bk-monogram is-small">RJ</div>
          <p className="bk-foil bk-back-line">Functional · Secure · Intuitive</p>
          <div className="bk-rule" />
          <span className="bk-cover-foot">© {year} Renato (RJ) Pines Jr.</span>
        </div>
      ),
    },
  ]

  const entries = pages.flatMap((p, i) => (p.opens ? [{ title: p.opens, page: i }] : []))
  pages[1].content = (
    <>
      <h3 className="bk-contents-title">Contents</h3>
      <ol className="bk-toc">
        {entries.map((e, i) => (
          <li key={e.title}>
            <button type="button" onClick={() => goToPage(e.page)}>
              <span className="bk-toc-n">{ROMAN[i]}</span>
              <span className="bk-toc-t">{e.title}</span>
              <span className="bk-toc-dots" />
              <span className="bk-toc-p">{e.page}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="bk-epigraph">“Great software should be functional, secure, intuitive, and designed around the people who use it.”</p>
    </>
  )
  return pages
}

function PageView({ page, number }: { page: Page; number: number }) {
  if (page.kind !== 'paper') return <div className={`bk-page bk-${page.kind}`}>{page.content}</div>
  return (
    <div className="bk-page bk-paper">
      <header className="bk-running"><span>RJ Pines Jr.</span><span>{page.chapter}</span></header>
      <div className="bk-body">{page.content}</div>
      <footer className="bk-folio">{number}</footer>
    </div>
  )
}

export default function Book({ onOpenProject }: { onOpenProject: (p: Project) => void }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [layout, setLayout] = useState({ pw: 420, single: false })
  // current = number of leaves turned; from = where the last turn started (drives the stagger)
  const [nav, setNav] = useState({ current: 0, from: 0 })
  const drag = useRef({ x: 0, y: 0, moved: false })
  const stageRef = useRef<HTMLDivElement>(null)
  const inView = useRef(false)

  const { pw, single } = layout
  const ph = Math.round(pw * 1.38)

  // pages are built once; in-page links reach the latest navigator through this ref
  const goToPageRef = useRef<(n: number) => void>(() => {})
  const pages = useMemo(() => {
    const goToPage = (n: number) => goToPageRef.current(n)
    return buildPages(goToPage, onOpenProject)
  }, [onOpenProject])

  const leaves = useMemo(() => single
    ? pages.map((front, i) => ({ front, back: null as Page | null, frontNo: i, backNo: -1 }))
    : chunk(pages, 2).map(([front, back], i) => ({ front, back: back ?? null, frontNo: i * 2, backNo: i * 2 + 1 })),
  [pages, single])

  const L = leaves.length
  // in single-page mode the last leaf stays on the right so the back cover is visible
  const maxCurrent = single ? L - 1 : L
  const { current, from } = nav

  const go = useCallback((target: number) => {
    setNav(n => {
      const t = Math.max(0, Math.min(single ? L - 1 : L, target))
      return t === n.current ? n : { current: t, from: n.current }
    })
  }, [L, single])

  const goToPage = useCallback((p: number) => go(single ? p : Math.ceil(p / 2)), [go, single])
  useEffect(() => { goToPageRef.current = goToPage }, [goToPage])

  // Size the book to its container; switch to single pages on narrow screens
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    let wasSingle = false
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width
      const nextSingle = w < 760
      const nextPw = nextSingle ? Math.min(400, Math.floor(w - 8)) : Math.min(470, Math.floor((w - 32) / 2))
      if (nextSingle !== wasSingle) {
        wasSingle = nextSingle
        // keep roughly the same page in view when the layout changes
        setNav(n => {
          const c = nextSingle ? Math.min(n.current * 2, pages.length - 1) : Math.ceil(n.current / 2)
          return { current: c, from: c }
        })
      }
      setLayout(prev => (prev.pw === nextPw && prev.single === nextSingle ? prev : { pw: nextPw, single: nextSingle }))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [pages.length])

  // Track whether the book is on screen so the arrow keys only turn pages while it's visible.
  // The cover stays closed until the visitor scrolls over it, clicks it, or presses next.
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => { inView.current = entry.isIntersecting }, { threshold: 0.45 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!inView.current || (e.target as HTMLElement).closest('input, textarea, select')) return
      if (e.key === 'ArrowRight') go(current + 1)
      else if (e.key === 'ArrowLeft') go(current - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, go])

  // Mouse wheel over the book turns pages. At the covers the wheel scrolls the page as usual so nobody gets stuck.
  const wheel = useRef({ acc: 0, lockedUntil: 0 })
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      const dir = delta > 0 ? 1 : -1
      if ((dir > 0 && current >= maxCurrent) || (dir < 0 && current <= 0)) return
      e.preventDefault()
      const w = wheel.current, now = performance.now()
      // one flip per gesture: trackpads send a stream of small deltas plus momentum
      if (now < w.lockedUntil) return
      w.acc += delta
      if (Math.abs(w.acc) < 40) return
      w.acc = 0
      w.lockedUntil = now + 550
      go(current + dir)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [current, maxCurrent, go])

  const onPointerDown = (e: PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, moved: false }
  }
  const onPointerUp = (e: PointerEvent) => {
    const dx = e.clientX - drag.current.x
    const dy = e.clientY - drag.current.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      drag.current.moved = true
      go(current + (dx < 0 ? 1 : -1))
    }
  }
  const onFace = (dir: 1 | -1) => (e: MouseEvent) => {
    if (drag.current.moved) { drag.current.moved = false; return }
    if ((e.target as HTMLElement).closest('a, button')) return
    go(current + dir)
  }

  const span = Math.abs(current - from)
  const step = span > 1 ? Math.min(90, 600 / span) : 0
  const delayFor = (i: number) => {
    if (from < current && i >= from && i < current) return (i - from) * step
    if (from > current && i >= current && i < from) return (from - 1 - i) * step
    return 0
  }

  const shift = single ? 0 : current === 0 ? -pw / 2 : current === L ? pw / 2 : 0
  const isOpen = !single && current > 0 && current < L

  // which page is showing (used for the label and active chapter)
  const visiblePage = single ? current : current < L ? current * 2 : current * 2 - 1
  const chapterStarts = pages.flatMap((p, i) => (p.opens ? [{ title: p.opens, page: i }] : []))
  const activeChapter = [...chapterStarts].reverse().find(c => c.page <= visiblePage)?.title
  const label = current === 0
    ? 'Cover — scroll or press next to open'
    : single
      ? (current === L - 1 ? 'Back cover' : `Page ${current} of ${pages.length - 2}`)
      : current === L ? 'Back cover' : `Pages ${current * 2 - 1}–${current * 2}`

  return (
    <div ref={wrapRef} className="w-full">
      <div
        ref={stageRef}
        className={clsx('bk-stage', single && 'is-single')}
        style={{ width: single ? pw : pw * 2, height: ph, fontSize: pw / 26 }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <div
          className="bk-shadow"
          style={{ left: single ? 0 : isOpen ? 0 : pw / 2, width: isOpen ? pw * 2 : pw }}
        />
        <div className="bk-book" style={{ width: pw, height: ph, left: single ? 0 : pw, transform: `translateX(${shift}px)` }}>
          {leaves.map((leaf, i) => {
            const turned = i < current
            const frontVisible = i === current
            const backVisible = !single && i === current - 1
            return (
              <div
                key={leaf.front.id}
                className={clsx('bk-leaf', turned && 'is-turned', i === current && current < maxCurrent && 'can-next', backVisible && 'can-prev')}
                style={{ zIndex: turned ? i + 1 : L - i, '--d': `${delayFor(i)}ms` } as CSSProperties}
              >
                <div className="bk-face bk-front" inert={!frontVisible} onClick={onFace(1)}>
                  <PageView page={leaf.front} number={leaf.frontNo} />
                </div>
                <div className="bk-face bk-back" inert={!backVisible} onClick={onFace(-1)}>
                  {leaf.back ? <PageView page={leaf.back} number={leaf.backNo} /> : <div className="bk-page bk-paper bk-blank" />}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-4">
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => go(current - 1)} disabled={current === 0} aria-label="Previous page" className="p-2.5 rounded-full border border-white/10 hover:bg-surface disabled:opacity-30 transition"><ChevronLeft size={18} /></button>
          <span className="text-sm text-muted min-w-32 text-center tabular-nums" aria-live="polite">{label}</span>
          <button type="button" onClick={() => go(current + 1)} disabled={current === maxCurrent} aria-label="Next page" className="p-2.5 rounded-full border border-white/10 hover:bg-surface disabled:opacity-30 transition"><ChevronRight size={18} /></button>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {chapterStarts.map(c => (
            <button key={c.title} type="button" onClick={() => goToPage(c.page)} className={clsx('px-3 py-1 rounded-full text-xs border transition', activeChapter === c.title && current > 0 ? 'bg-accent/20 border-accent text-accent' : 'border-white/10 text-muted hover:text-text')}>{c.title}</button>
          ))}
        </div>
        <p className="text-xs text-muted/70">Scroll over the book, click, or swipe to turn pages · ← → keys work too</p>
      </div>
    </div>
  )
}
