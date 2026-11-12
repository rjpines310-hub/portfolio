import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Sun, Moon, Menu, X, ArrowRight, House } from 'lucide-react'
import { useTheme } from './theme'
import { useRoute, tabs, tabLabel, projectHref, type Tab } from './router'
import { caseStudies } from './data/caseStudies'
import { projects } from './data/projects'
import { ScrollProgress, CursorGlow } from './components/Motion'
import { socials } from './data/socials'
import { disciplines } from './data/disciplines'
import type { Project } from './types'
import Home from './pages/Home'
import Summary from './pages/Summary'
import About from './pages/About'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import Services from './pages/Services'
import Contact from './pages/Contact'
import CaseStudy from './pages/CaseStudy'
import Admin from './pages/Admin'

// mounts only after the previous page has faded out, so each tab opens at its top
function PageTop({ children }: { children: ReactNode }) {
  useLayoutEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [])
  return children
}

// Panel that sweeps over the screen with the next page's name whenever the route changes (not on first load)
function RouteCurtain({ routeKey, label }: { routeKey: string, label: string }) {
  const reduce = useReducedMotion()
  const [prev, setPrev] = useState(routeKey)
  const [count, setCount] = useState(0)
  if (prev !== routeKey) { setPrev(routeKey); setCount(c => c + 1) }
  if (!count || reduce) return null
  const ease = [0.76, 0, 0.24, 1] as const
  return (
    <motion.div key={count} aria-hidden className="fixed inset-0 z-[60] pointer-events-none grid place-items-center bg-surface"
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      animate={{ clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)'] }}
      transition={{ duration: 0.95, times: [0, 0.38, 0.6, 1], ease }}>
      <motion.div className="text-center" initial={{ opacity: 0, y: 24 }} animate={{ opacity: [0, 1, 1, 0], y: [24, 0, 0, -24] }} transition={{ duration: 0.95, times: [0.15, 0.4, 0.6, 0.85], ease }}>
        <p className="px-6 max-w-4xl font-display text-5xl sm:text-7xl text-text leading-[1.05]">{label}</p>
        <span className="mt-4 block mx-auto h-0.5 w-16 rounded-full bg-accent"/>
      </motion.div>
    </motion.div>
  )
}

// true once the loading screen in index.html has faded out
function useAppReady() {
  const [ready, setReady] = useState(() => { const b = document.getElementById('boot'); return !b || b.classList.contains('done') })
  useEffect(() => {
    if (ready) return
    const on = () => setReady(true)
    document.addEventListener('app:ready', on)
    return () => document.removeEventListener('app:ready', on)
  }, [ready])
  return ready
}

export default function App() {
  const { dark, setDark } = useTheme()
  const ready = useAppReady()
  const { tab, project, admin } = useRoute()
  const [menuOpen, setMenuOpen] = useState(false)
  const [modal, setModal] = useState<Project | null>(null)
  // projects with a case study open their own page; the rest open the details pop-up
  const openProject = (p: Project) => { if (caseStudies[p.id]) location.hash = projectHref(p.id); else setModal(p) }

  const pages: Record<Tab, React.ReactNode> = {
    home: <Home openProject={openProject}/>,
    summary: <Summary openProject={openProject}/>,
    about: <About/>,
    skills: <Skills openProject={openProject}/>,
    projects: <Projects openProject={openProject}/>,
    experience: <Experience openProject={openProject}/>,
    services: <Services/>,
    contact: <Contact/>,
  }

  const linkClass = (t: Tab) => tab === t ? 'text-text bg-white/10' : 'text-muted hover:text-text hover:bg-white/5'
  const routeKey = admin ? 'admin' : project ? `project/${project}` : tab
  const routeName = admin ? 'Inbox' : project ? (projects.find(p => p.id === project)?.title ?? 'Project') : tabLabel(tab)

  // the loading screen covers the page until then; render after so every intro animation is seen
  if (!ready) return <div className="min-h-screen bg-bg"/>

  return (
    <div className="min-h-screen bg-bg text-text font-sans overflow-x-clip">
      <ScrollProgress/>
      <CursorGlow/>
      <RouteCurtain routeKey={routeKey} label={routeName}/>
      <motion.nav className="fixed top-3 inset-x-0 z-40 px-3" initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
        <div className="max-w-5xl mx-auto h-14 pl-5 pr-2 flex items-center justify-between rounded-full border border-white/10 bg-bg/60 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)]">
          <a href="#home" className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl leading-none text-text">RJ</span>
            <span className="text-[11px] uppercase tracking-[0.25em] text-muted">Pines</span>
          </a>
          <div className="hidden lg:flex items-center gap-0.5 text-sm">
            {tabs.map(t => (
              <a key={t} href={`#${t}`} aria-current={tab === t ? 'page' : undefined} className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors ${linkClass(t)}`}>
                {t === 'home' && <House size={14} className={tab === 'home' ? 'text-accent' : ''}/>}{tabLabel(t)}
                {tab === t && <motion.span layoutId="nav-dot" className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-1 h-1 rounded-full bg-accent"/>}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="p-2 rounded-full text-muted hover:text-text hover:bg-white/5">{dark ? <Sun size={16}/> : <Moon size={16}/>}</button>
            <a href="#contact" className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-bg text-sm font-semibold hover:brightness-110 transition">Hire me <ArrowRight size={14}/></a>
            <button className="lg:hidden p-2" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }} className="lg:hidden max-w-5xl mx-auto mt-2 rounded-3xl border border-white/10 bg-bg/90 backdrop-blur-xl px-3 py-3 flex flex-col">
              {tabs.map(t => <a key={t} href={`#${t}`} onClick={() => setMenuOpen(false)} className={`px-3 py-2.5 rounded-xl ${linkClass(t)}`}>{tabLabel(t)}</a>)}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* each tab is its own page; start the next one at the top once the old one has faded out */}
      <AnimatePresence mode="wait">
        <motion.main key={routeKey} className="relative z-10"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
          <PageTop>{admin ? <Admin/> : project ? <CaseStudy id={project}/> : pages[tab]}</PageTop>
        </motion.main>
      </AnimatePresence>

      <footer className="relative z-10 border-t border-white/[0.06] px-4 pt-16 text-sm text-muted overflow-hidden">
        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)]">
          <div>
            <a href="#home" className="flex items-baseline gap-1.5">
              <span className="font-display text-3xl leading-none text-text">RJ</span>
              <span className="text-[11px] uppercase tracking-[0.25em]">Pines</span>
            </a>
            <p className="mt-4 max-w-xs leading-relaxed">Websites, web and mobile apps, and business systems — secure by design and built end to end.</p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" aria-label={label} className="grid place-items-center w-9 h-9 rounded-full border border-white/10 hover:text-accent hover:border-accent/40 transition-colors"><Icon size={16}/></a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {disciplines.map(d => (
              <div key={d.title}>
                <p className="font-medium text-text">{d.title}</p>
                <ul className="mt-3 space-y-2">
                  {d.details.map(x => <li key={x.title}><a href="#services" className="hover:text-text">{x.title}</a></li>)}
                </ul>
              </div>
            ))}
            <div>
              <p className="font-medium text-text">Pages</p>
              <ul className="mt-3 space-y-2">
                {tabs.slice(1).map(t => <li key={t}><a href={`#${t}`} className="hover:text-text">{tabLabel(t)}</a></li>)}
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-14 py-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} Renato (RJ) Pines Jr. All rights reserved.</span>
          <span>Philippines · <a href="#contact" className="hover:text-text">Contact</a> · <a href="#about" className="hover:text-text">About</a></span>
        </div>
        <p aria-hidden className="max-w-6xl mx-auto -mb-[0.22em] font-display text-[22vw] lg:text-[15rem] leading-none tracking-tight text-white/[0.05] select-none text-center">RJ Pines</p>
      </footer>

      {/* Project details, shared by every page */}
      <AnimatePresence>
        {modal && (
          <motion.div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setModal(null)}>
            <motion.div className="bg-surface rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 border border-white/10" initial={{ scale:0.3, opacity:0 }} animate={{ scale:1, opacity:1 }} exit={{ scale:0.3, opacity:0 }} transition={{ type:'spring', stiffness:260, damping:22 }} onClick={e=>e.stopPropagation()}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">{modal.title}</h3>
                <motion.button whileHover={{ scale:1.2, rotate:90 }} onClick={() => setModal(null)} aria-label="Close"><X/></motion.button>
              </div>
              <div className="overflow-hidden rounded-lg mb-4">
                <motion.img src={modal.image} alt={modal.title} initial={{ scale:1.4 }} animate={{ scale:1 }} transition={{ duration:1.2, ease:[0.22,1,0.36,1] }} className="w-full h-52 object-cover"/>
              </div>
              <p className="text-muted mb-4">{modal.description}</p>
              <h4 className="font-semibold mb-2">Features</h4>
              <ul className="text-sm text-muted list-disc list-inside space-y-1 mb-4">
                {modal.features.map(f => <li key={f}>{f}</li>)}
              </ul>
              <h4 className="font-semibold mb-2">Technologies</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {modal.technologies.length ? modal.technologies.map(t => <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-bg border border-white/10">{t}</span>) : <span className="text-xs text-muted">Not specified</span>}
              </div>
              <div className="flex gap-3">
                {modal.demoUrl && <a href={modal.demoUrl} target="_blank" rel="noreferrer" className="px-4 py-2 bg-primary text-[#fff] rounded-lg text-sm">Live Demo</a>}
                {modal.repoUrl && <a href={modal.repoUrl} target="_blank" rel="noreferrer" className="px-4 py-2 border border-white/10 rounded-lg text-sm">GitHub</a>}
                <a href="#contact" onClick={() => setModal(null)} className="ml-auto px-4 py-2 rounded-lg text-sm bg-accent text-bg font-semibold">Build one like this</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
