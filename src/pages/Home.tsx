import { motion } from 'framer-motion'
import { Hand, Download, BookOpen, ArrowRight, TrendingUp, Clock, PiggyBank, Check, Mail, Wrench } from 'lucide-react'
import Plexus from '../components/Plexus'
import GravitySkills from '../components/GravitySkills'
import { HeroPhotos, RotatingWord, MagneticButton, Reveal, TiltCard, Wipe, CountUp } from '../components/Motion'
import { heroWords, stack } from '../data/builds'
import { socials, EMAIL } from '../data/socials'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'
import { disciplines } from '../data/disciplines'
import { industries } from '../data/industries'
import { levers } from '../data/value'
import type { Project } from '../types'

const edgeFade = {
  maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent), linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)',
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
} as React.CSSProperties
const fadeX = { maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)' } as React.CSSProperties

const allSkills = skillGroups.flatMap(g => g.items)
const industryCount = industries.reduce((n, g) => n + g.items.length, 0)
const shipped = projects.filter(p => p.status === 'Completed')
// live demos lead (shipped client work is blurred for privacy)
const built = projects.filter(p => p.status === 'Live Demo').slice(0, 6)

const verbs = ['Build', 'Ship', 'Automate', 'Secure']
const stats = [
  { n: projects.length, label: 'Projects built', text: 'Web apps, mobile apps and business systems, from concept to completed.' },
  { n: shipped.length, label: 'Systems shipped', text: 'Completed for a university, a government office, a local community and a cosmetics business.' },
  { n: allSkills.length, label: 'Tools in the stack', text: 'Modern, proven tools only — the ones clients and teams already rely on.' },
  { n: industryCount, label: 'Industries served', text: 'From schools and government offices to cafés, hotels and online stores.' },
]

/** Section heading in the home page style: eyebrow, big statement, optional right-hand note */
function Heading({ eyebrow, title, note }: { eyebrow: string, title?: string, note?: string }) {
  return (
    <div className="mb-12 grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-6 items-end">
      <div>
        <p className="text-accent text-xs uppercase tracking-[0.25em] mb-3">{eyebrow}</p>
        {title && <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">{title}</h2>}
      </div>
      {note && <p className="text-muted md:text-right md:ml-auto max-w-md">{note}</p>}
    </div>
  )
}

function CtaPair({ primary, secondary }: { primary: [string, string], secondary: [string, string] }) {
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      <a href={primary[1]} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-accent text-bg font-semibold hover:brightness-110 transition">{primary[0]} <ArrowRight size={16}/></a>
      <a href={secondary[1]} className="px-6 py-3 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.07] transition-colors font-medium">{secondary[0]}</a>
    </div>
  )
}

export default function Home({ openProject }: { openProject: (p: Project) => void }) {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-4">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute left-1/2 -top-40 -translate-x-1/2 w-[1100px] h-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(165,230,193,0.10),transparent)]"/>
        </div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
            {[
              <motion.div key="badge" initial="rest" animate="wave" whileHover="wave" className="group mb-8 inline-flex items-center gap-4 cursor-default">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-[conic-gradient(from_0deg,#a5e6c1,#2f855a,#f2c49b,#a5e6c1)] opacity-70 blur-[3px] group-hover:opacity-100 transition-opacity"/>
                  <img src="/me/avatar.jpg" alt="RJ" className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-bg transition-transform duration-300 group-hover:scale-105"/>
                  <span className="absolute bottom-0.5 right-0.5 flex w-3.5 h-3.5">
                    <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75"/>
                    <span className="relative w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-bg"/>
                  </span>
                </div>
                <div>
                  <p className="flex items-center gap-2 text-xl sm:text-2xl font-medium leading-tight">
                    Hi, I'm <span className="font-semibold text-accent">RJ</span>
                    <motion.span variants={{ rest: { rotate: 0 }, wave: { rotate: [0, 18, -10, 18, -4, 12, 0], transition: { duration: 1.4, delay: 0.6 } } }} className="inline-block origin-[70%_80%] text-accent"><Hand size={22}/></motion.span>
                  </p>
                  <p className="mt-1 text-[13px] text-muted">
                    Full-stack developer
                  </p>
                </div>
              </motion.div>,
              <h1 key="headline" className="text-[2.6rem] sm:text-6xl lg:text-[4.4rem] font-semibold leading-[1.02] tracking-[-0.035em]">
                I build<br/>
                <RotatingWord words={heroWords} className="bg-gradient-to-r from-[#1f7a4f] via-[#2f855a] to-[#b45309] dark:from-[#d8f5e4] dark:via-accent dark:to-[#f2c49b] bg-clip-text text-transparent"/><br/>
                <span className="text-text/55">that grow your</span> business
              </h1>,
              <div key="proof" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-text/70">
                <span className="inline-flex items-center gap-1.5"><TrendingUp size={16} className="text-accent"/> More sales</span>
                <span className="inline-flex items-center gap-1.5"><Clock size={16} className="text-accent"/> Fewer manual hours</span>
                <span className="inline-flex items-center gap-1.5"><PiggyBank size={16} className="text-accent"/> Fewer costly mistakes</span>
              </div>,
            ].map(el => (
              <motion.div key={el.key} variants={{ hidden: { opacity:0, scale:0.6, y:20 }, show: { opacity:1, scale:1, y:0, transition: { duration:0.7, ease:[0.22,1,0.36,1] } } }} className="origin-left">{el}</motion.div>
            ))}
            <motion.div variants={{ hidden: { opacity:0, scale:0.8 }, show: { opacity:1, scale:1 } }} className="mt-10 flex flex-wrap items-center gap-3">
              <MagneticButton href="#contact" className="px-7 py-3.5 rounded-full bg-accent text-bg font-semibold shadow-[0_0_0_1px_rgba(165,230,193,0.4),0_12px_40px_-12px_rgba(165,230,193,0.7)]">Hire me <ArrowRight size={17}/></MagneticButton>
              <motion.a whileHover={{ y:-2 }} whileTap={{ scale:0.97 }} href="#projects" className="px-6 py-3.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.07] transition-colors font-medium">See my work</motion.a>
              <motion.a whileHover={{ y:-2 }} whileTap={{ scale:0.97 }} href="#summary" className="px-4 py-3.5 rounded-full text-muted hover:text-text transition-colors inline-flex items-center gap-2"><BookOpen size={16}/> Open my book</motion.a>
            </motion.div>
            <motion.div variants={{ hidden: { opacity:0 }, show: { opacity:1 } }} className="mt-6 flex items-center gap-4 text-muted">
              {socials.map(({ label, href, icon: Icon }) => (
                <motion.a key={label} whileHover={{ y:-3 }} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" aria-label={label}
                  className="grid place-items-center w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] hover:text-text hover:border-accent/40 transition-colors"><Icon size={17}/></motion.a>
              ))}
              <a href="/resume.pdf" download="RJ-Pines-CV.pdf" className="ml-2 text-sm hover:text-text inline-flex items-center gap-1.5"><Download size={15}/> Download CV</a>
            </motion.div>
          </motion.div>
          <HeroPhotos/>
        </div>
      </section>

      {/* How the software makes money */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <Heading eyebrow="Why it's worth it" title="Software that pays for itself" note="Earn more, save time, lose less."/>
          <div className="grid md:grid-cols-2 gap-4">
            {levers.map(({ icon: Icon, title, text, proof }, i) => (
              <Reveal key={title} y={30} scale={0.96} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-3xl border border-white/[0.08] bg-surface/60 p-7 hover:border-accent/40 transition-colors">
                  <span className="grid place-items-center w-12 h-12 rounded-2xl bg-accent/15 text-accent"><Icon size={22}/></span>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-3 text-muted leading-relaxed">{text}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
                    <span className="text-text/60">Built into:</span>
                    {proof.map(id => {
                      const p = projects.find(x => x.id === id)
                      return p && (
                        <button key={id} type="button" onClick={() => openProject(p)} className="px-3 py-1 rounded-full border border-accent/30 text-accent hover:bg-accent/10 transition-colors">{p.title.replace(/ (System|App|Application|Website)$/, '')}</button>
                      )
                    })}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <CtaPair primary={['Find where I can help', '#contact']} secondary={['See the projects', '#projects']}/>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <Heading eyebrow="Services"/>
          <div className="grid md:grid-cols-2 gap-4">
            {disciplines.map((d, i) => (
              <Reveal key={d.title} y={30} scale={0.96} delay={(i % 2) * 0.08}>
                <a href="#services" className="group relative flex h-full flex-col rounded-3xl border border-white/[0.08] bg-surface/60 p-7 hover:border-accent/40 hover:bg-surface transition-colors overflow-hidden">
                  <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-accent/0 group-hover:bg-accent/10 blur-3xl transition-colors duration-500"/>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="font-display text-3xl text-white/20 group-hover:text-accent transition-colors tabular-nums">0{i + 1}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-[0.18em] bg-accent/10 text-accent">{verbs[i]}</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight">{d.title}</h3>
                  <p className="mt-3 text-muted leading-relaxed">{d.summary}</p>
                  <p className="mt-4 flex items-start gap-2 font-medium flex-1"><TrendingUp size={18} className="shrink-0 mt-0.5 text-accent"/>{d.outcome}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {d.tech.map(t => <li key={t} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-text/70">{t}</li>)}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-accent group-hover:gap-2.5 transition-all">Learn more <ArrowRight size={14}/></span>
                </a>
              </Reveal>
            ))}
          </div>
          <CtaPair primary={['Request a quote', '#contact']} secondary={['See how I work', '#services']}/>
        </div>
      </section>

      {/* Latest work: endless strips of project covers */}
      <section className="py-24 bg-surface/40 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <Heading eyebrow="Projects" title="Discover my latest work"/>
        </div>
        <div className="space-y-4 marquee-wrap" style={fadeX}>
          {[0, 1].map(row => {
            const list = row ? [...projects].reverse() : projects
            return (
              <div key={row} className={`marquee gap-4 pr-4 ${row ? 'marquee-reverse' : ''}`} style={{ '--marquee-dur': '70s' } as React.CSSProperties}>
                {[...list, ...list].map((p, k) => (
                  <button key={`${p.id}-${k}`} type="button" onClick={() => openProject(p)} aria-hidden={k >= list.length} tabIndex={k >= list.length ? -1 : 0}
                    className="group relative shrink-0 w-64 sm:w-80 aspect-[16/10] rounded-2xl overflow-hidden border border-white/10">
                    <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
                    <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"/>
                    <span className="absolute left-4 right-4 bottom-3 text-left text-[#fff]">
                      <span className="block text-[11px] uppercase tracking-[0.18em] opacity-75">{p.category}</span>
                      <span className="block text-sm font-semibold truncate">{p.title}</span>
                    </span>
                  </button>
                ))}
              </div>
            )
          })}
        </div>
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <CtaPair primary={['Explore my work', '#projects']} secondary={['Start your project', '#contact']}/>
        </div>
      </section>

      {/* Tech stack strip */}
      <section aria-label="Tech stack" className="py-10 border-y border-white/[0.06] overflow-hidden marquee-wrap" style={fadeX}>
        <div className="marquee gap-3 pr-3" style={{ '--marquee-dur': '60s' } as React.CSSProperties}>
          {[...allSkills, ...allSkills].map((s, k) => (
            <span key={k} aria-hidden={k >= allSkills.length} className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-sm text-text/80 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-accent"/>{s}
            </span>
          ))}
        </div>
      </section>

      <section aria-label="What I build" className="relative h-[380px] sm:h-[320px] overflow-hidden">
        {/* fade on all four sides so the network blends into the sections around it */}
        <div className="absolute inset-0" style={edgeFade}>
          <Plexus primary={heroWords} labels={stack} density={5000}/>
        </div>
        <p className="absolute top-4 inset-x-0 text-center text-xs uppercase tracking-[0.25em] text-accent/70 pointer-events-none">What I build — and what I build it with</p>
      </section>

      {/* Stats */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <Heading eyebrow="By the numbers" title="Shipped, secured and kept running."/>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden border border-white/[0.08] bg-white/[0.08]">
            {stats.map((s, i) => (
              <div key={s.label} className="bg-bg p-7">
                <p className="font-display text-6xl text-accent tabular-nums leading-none"><CountUp to={s.n} delay={0.2 + i * 0.12}/></p>
                <p className="mt-4 font-semibold">{s.label}</p>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
          <CtaPair primary={['Request a quote', '#contact']} secondary={['Get to know me', '#about']}/>
        </div>
      </section>

      {/* What I've built */}
      <section className="py-24 px-4 bg-surface/40">
        <div className="max-w-6xl mx-auto">
          <Heading eyebrow="Case studies" title="What I've built"/>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {built.map((p, i) => (
              <Reveal key={p.id} y={30} scale={0.94} delay={(i % 3) * 0.08}>
                <TiltCard className="group h-full">
                  <button type="button" onClick={() => openProject(p)} className="flex h-full w-full flex-col text-left rounded-2xl overflow-hidden border border-white/[0.08] bg-surface">
                    <Wipe delay={0.1 + (i % 3) * 0.08} className="relative overflow-hidden">
                      <img src={p.image} alt={p.title} loading="lazy" className="w-full h-44 object-cover transition-transform duration-700 group-hover:scale-110"/>
                      <span className="absolute left-3 top-3 px-2.5 py-0.5 rounded-full text-[11px] bg-black/60 text-[#fff] backdrop-blur">{p.technologies[0] ?? p.category}</span>
                    </Wipe>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-semibold text-lg leading-snug">{p.title}</h3>
                      <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2 flex-1">{p.description}</p>
                      <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs">
                        <span className={`inline-flex items-center gap-1.5 ${p.status === 'Completed' ? 'text-accent' : 'text-orange-600 dark:text-orange-300'}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-current"/>{p.status === 'Completed' ? 'Shipped' : p.status}
                        </span>
                        <span className="text-muted inline-flex items-center gap-1"><Wrench size={12}/> {p.technologies.length} tools</span>
                        <span className="text-muted">{p.category}</span>
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <CtaPair primary={['Explore all projects', '#projects']} secondary={['Read my story', '#summary']}/>
        </div>
      </section>

      {/* Contact band */}
      <section className="px-4 py-20">
        <Reveal scale={0.92} className="relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] border border-accent/20 bg-gradient-to-br from-primary/25 via-surface to-surface px-8 py-14 md:px-14 grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-10 items-center">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-accent/10 blur-3xl"/>
          <div className="relative">
            <p className="text-accent text-xs uppercase tracking-[0.25em] mb-3">Contact</p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-tight">Where could your<br/>business earn more?</h2>
            <p className="mt-4 text-muted max-w-md">Tell me how your business runs. You'll get a clear plan and quote first.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton href="#contact" className="px-7 py-3.5 rounded-full bg-accent text-bg font-semibold">Start a conversation <ArrowRight size={17}/></MagneticButton>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 text-sm text-text/80 hover:text-accent"><Mail size={16}/>{EMAIL}</a>
            </div>
          </div>
          <ul className="relative space-y-3">
            {['Built around your revenue goals', 'Clear scope and quote first', 'Secure by design', 'Support after launch'].map((t, i) => (
              <motion.li key={t} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.08 }}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-bg/50 px-5 py-4">
                <span className="grid place-items-center w-7 h-7 rounded-full bg-accent/15 text-accent"><Check size={15}/></span>{t}
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Industries */}
      <section className="pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          <Heading eyebrow="Industries" title="Industries I've built for"/>
          <GravitySkills groups={industries} note="Industries from my projects — tap a category to filter" hint="Grab, throw, or poke an industry — or flip gravity on"/>
        </div>
      </section>
    </>
  )
}
