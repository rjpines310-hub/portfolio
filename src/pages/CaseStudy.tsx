import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail, Target, Hammer, Trophy, TrendingUp } from 'lucide-react'
import { Reveal, ZoomImage, Wipe } from '../components/Motion'
import { projects } from '../data/projects'
import { caseStudies } from '../data/caseStudies'
import { disciplines } from '../data/disciplines'
import { EMAIL } from '../data/socials'
import { projectHref } from '../router'

// prev/next follows the order of data/projects (prototypes first)
const ids = projects.filter(p => caseStudies[p.id]).map(p => p.id)

/** Screenshot in a simple browser window frame */
function Desktop({ src, alt }: { src: string, alt: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-surface overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
      <div className="flex items-center gap-1.5 px-4 h-9 border-b border-white/[0.08] bg-white/[0.03]">
        {['#f87171', '#fbbf24', '#34d399'].map(c => <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }}/>)}
      </div>
      <img src={src} alt={alt} loading="lazy" className="w-full h-auto"/>
    </div>
  )
}

/** Screenshot in a phone frame */
function Phone({ src, alt }: { src: string, alt: string }) {
  return (
    <div className="mx-auto w-full max-w-[260px] rounded-[2.2rem] border-[6px] border-[#1c2420] bg-[#1c2420] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] overflow-hidden">
      <div className="relative">
        <span className="absolute left-1/2 top-2 -translate-x-1/2 w-20 h-5 rounded-full bg-[#1c2420] z-10"/>
        <img src={src} alt={alt} loading="lazy" className="w-full aspect-[9/19] object-cover object-top rounded-[1.7rem]"/>
      </div>
    </div>
  )
}

export default function CaseStudy({ id }: { id: string }) {
  const p = projects.find(x => x.id === id)
  const cs = caseStudies[id]
  if (!p || !cs) {
    return (
      <section className="min-h-[70vh] grid place-items-center px-4 pt-32 text-center">
        <div>
          <p className="text-muted">That project page doesn't exist.</p>
          <a href="#projects" className="mt-4 inline-flex items-center gap-1.5 text-accent"><ArrowLeft size={15}/> All projects</a>
        </div>
      </section>
    )
  }

  const service = disciplines.find(d => d.title === cs.service)
  const i = ids.indexOf(id)
  const prev = projects.find(x => x.id === ids[(i - 1 + ids.length) % ids.length])!
  const next = projects.find(x => x.id === ids[(i + 1) % ids.length])!
  // until real screenshots are added, show the cover in the frame that fits the platform
  const screens = cs.screens ?? (cs.platform === 'Mobile'
    ? [{ src: p.image, kind: 'mobile' as const }, { src: p.image, kind: 'desktop' as const }]
    : [{ src: p.image, kind: 'desktop' as const }, { src: p.image, kind: 'mobile' as const }])

  const steps = [
    { icon: Target, title: 'The challenge', text: cs.challenge },
    { icon: Hammer, title: 'The approach', text: cs.approach },
    { icon: Trophy, title: 'The result', text: cs.result },
  ]

  return (
    <>
      {/* Title + at a glance */}
      <header className="relative pt-32 pb-12 px-4 overflow-hidden">
        <div aria-hidden className="absolute left-1/2 -top-48 -translate-x-1/2 w-[1000px] h-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(165,230,193,0.09),transparent)] pointer-events-none"/>
        <div className="relative max-w-6xl mx-auto">
          <a href="#projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-text"><ArrowLeft size={15}/> All projects</a>
          <div className="mt-8 grid lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] gap-10 items-start">
            <div>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-accent text-xs uppercase tracking-[0.25em] mb-4">Case study</motion.p>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.05]">{p.title}</motion.h1>
              <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-6 text-muted text-lg leading-relaxed max-w-2xl font-light">{p.description}</motion.p>
              {p.demoUrl && (
                <motion.a initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
                  href={p.demoUrl} target="_blank" rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-[#fff] font-semibold">
                  Open live demo <ArrowUpRight size={16}/>
                </motion.a>
              )}
            </div>
            <motion.aside initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-white/[0.08] bg-surface/70 p-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-4">At a glance</p>
              <dl className="space-y-3 text-sm">
                {[
                  ['Status', <span className="inline-flex items-center gap-1.5 text-accent"><span className="w-1.5 h-1.5 rounded-full bg-current"/>{p.status === 'Completed' ? 'Shipped' : p.status}</span>],
                  ['Built for', cs.client],
                  ['Platform', `${cs.platform} · ${p.category}`],
                  ['Service', <a href="#services" className="text-accent hover:underline">{cs.service}</a>],
                ].map(([k, v]) => (
                  <div key={k as string} className="flex justify-between gap-4 border-b border-white/[0.06] pb-3">
                    <dt className="text-muted">{k}</dt><dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.technologies.map(t => <span key={t} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-text/75">{t}</span>)}
              </div>
            </motion.aside>
          </div>
        </div>
      </header>

      {/* Cover */}
      <section className="px-4">
        <Reveal y={40} scale={0.94} className="max-w-6xl mx-auto">
          {cs.mockup
            ? <img src={cs.mockup} alt={`${p.title} on a laptop and a phone`} className="w-full h-auto rounded-3xl drop-shadow-[0_40px_60px_rgba(0,0,0,0.5)]"/>
            : <ZoomImage src={p.image} alt={`${p.title} cover`} className="rounded-3xl border border-white/10 aspect-[21/9]" imgClassName="w-full h-full object-cover"/>}
        </Reveal>
      </section>

      {/* Story */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-10">
          <div className="lg:sticky lg:top-28 self-start">
            <p className="text-accent text-xs uppercase tracking-[0.25em] mb-3">The story</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">How it came together</h2>
          </div>
          <ol className="space-y-5">
            {steps.map(({ icon: Icon, title, text }, k) => (
              <Reveal key={title} y={30} scale={0.97} delay={k * 0.06}>
                <li className="flex gap-5 rounded-2xl border border-white/[0.08] bg-surface/60 p-6 sm:p-7">
                  <div className="shrink-0 flex flex-col items-center gap-2">
                    <span className="grid place-items-center w-11 h-11 rounded-xl bg-accent/10 text-accent"><Icon size={20}/></span>
                    <span className="font-display text-2xl text-white/20">0{k + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <p className="mt-2 text-muted leading-relaxed">{text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Business value */}
      <section className="pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-accent text-xs uppercase tracking-[0.25em] mb-3">Business value</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-10">How it pays off</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {cs.impact.map((t, k) => (
              <Reveal key={t} y={24} scale={0.96} delay={k * 0.08}>
                <div className="h-full rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/[0.07] to-transparent p-6">
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-accent/15 text-accent"><TrendingUp size={19}/></span>
                  <p className="mt-4 text-lg font-medium leading-snug">{t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-surface/40">
        <div className="max-w-6xl mx-auto">
          <p className="text-accent text-xs uppercase tracking-[0.25em] mb-3">Features</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-10">What it does.</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {p.features.map((f, k) => (
              <motion.li key={f} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.05 }}
                className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-bg/50 px-5 py-4">
                <span className="grid place-items-center w-6 h-6 shrink-0 rounded-full bg-accent/15 text-accent mt-0.5"><Check size={13}/></span>{f}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Showcase */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-accent text-xs uppercase tracking-[0.25em] mb-3">Showcase</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-10">A closer look.</h2>
          <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-8 items-center">
            {[...screens].sort((a, b) => (a.kind === 'desktop' ? -1 : 1) - (b.kind === 'desktop' ? -1 : 1)).map((s, k) => (
              <Wipe key={k} delay={k * 0.15}>
                {s.kind === 'desktop' ? <Desktop src={s.src} alt={`${p.title} screen ${k + 1}`}/> : <Phone src={s.src} alt={`${p.title} screen ${k + 1}`}/>}
              </Wipe>
            ))}
          </div>
        </div>
      </section>

      {/* Stack + service */}
      <section className="pb-24 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-5">
          <Reveal y={30} scale={0.96} className="rounded-3xl border border-white/[0.08] bg-surface/60 p-8">
            <p className="text-accent text-xs uppercase tracking-[0.25em] mb-3">Stack</p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Built with.</h2>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {p.technologies.map(t => (
                <li key={t} className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-bg/50 px-4 py-3">
                  <span className="grid place-items-center w-8 h-8 shrink-0 rounded-lg bg-accent/10 text-accent text-sm font-semibold">{t[0]}</span>
                  <span className="text-sm font-medium">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          {service && (
            <Reveal y={30} scale={0.96} delay={0.08}>
              <a href="#services" className="group flex h-full flex-col rounded-3xl border border-accent/20 bg-gradient-to-br from-primary/20 via-surface to-surface p-8 hover:border-accent/50 transition-colors">
                <p className="text-accent text-xs uppercase tracking-[0.25em] mb-3">The service behind it</p>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight flex items-start justify-between gap-4">{service.title}<ArrowUpRight size={24} className="shrink-0 text-muted group-hover:text-accent transition-colors"/></h2>
                <p className="mt-3 text-muted leading-relaxed flex-1">{service.summary}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {service.details.map(d => <span key={d.title} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-text/70">{d.title}</span>)}
                </div>
              </a>
            </Reveal>
          )}
        </div>
      </section>

      {/* Prev / next */}
      <section className="pb-20 px-4">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 gap-4">
          {[{ x: prev, label: 'Previous project', left: true }, { x: next, label: 'Next project', left: false }].map(({ x, label, left }) => (
            <a key={label} href={projectHref(x.id)} className={`group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-surface/60 p-4 hover:border-accent/40 transition-colors ${left ? '' : 'sm:flex-row-reverse sm:text-right'}`}>
              <img src={x.image} alt="" className="w-24 h-16 rounded-lg object-cover shrink-0"/>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted inline-flex items-center gap-1.5">{left && <ArrowLeft size={12}/>}{label}{!left && <ArrowRight size={12}/>}</p>
                <p className="mt-1 font-semibold truncate group-hover:text-accent transition-colors">{x.title}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-4 pb-24">
        <Reveal scale={0.92} className="relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] border border-accent/20 bg-gradient-to-br from-primary/25 via-surface to-surface px-8 py-14 md:px-14 grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-10 items-center">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-accent/10 blur-3xl"/>
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-tight">Want a system like this?</h2>
            <p className="mt-4 text-muted max-w-md">Tell me what your business needs, and I'll scope a system built around how your team works.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact" className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-full bg-accent text-bg font-semibold hover:brightness-110 transition">Get a similar build <ArrowRight size={17}/></a>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 text-sm text-text/80 hover:text-accent"><Mail size={16}/>{EMAIL}</a>
            </div>
          </div>
          <ul className="relative space-y-3">
            {['Design and build in one', 'Secure by design', cs.platform === 'Mobile' ? 'iOS and Android from one codebase' : 'Works on every screen'].map(t => (
              <li key={t} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-bg/50 px-5 py-4">
                <span className="grid place-items-center w-7 h-7 rounded-full bg-accent/15 text-accent"><Check size={15}/></span>{t}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  )
}
