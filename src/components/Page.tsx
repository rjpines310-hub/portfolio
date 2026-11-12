import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Reveal, RotatingWord, MagneticButton, WordsTitle } from './Motion'
import { heroWords } from '../data/builds'
import { tabLabel, type Tab } from '../router'

/** Big page title block shared by every tab */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string, title: string, intro: string, children?: ReactNode }) {
  return (
    <header className="relative pt-36 pb-14 px-4 overflow-hidden">
      <div aria-hidden className="absolute left-1/2 -top-48 -translate-x-1/2 w-[1000px] h-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(165,230,193,0.09),transparent)] pointer-events-none"/>
      <div className="relative max-w-6xl mx-auto">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-accent text-xs uppercase tracking-[0.25em] mb-4">{eyebrow}</motion.p>
        <WordsTitle text={title} className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.05] max-w-4xl"/>
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-6 text-muted text-lg leading-relaxed max-w-2xl font-light">{intro}</motion.p>
        {children}
      </div>
    </header>
  )
}

/** Small section heading inside a page */
export function SectionTitle({ eyebrow, title, className = '' }: { eyebrow: string, title: string, className?: string }) {
  return (
    <div className={`mb-8 ${className}`}>
      <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-2">{eyebrow}</p>
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>
    </div>
  )
}

export function CtaBanner() {
  return (
    <section className="px-4 py-16">
      <Reveal scale={0.9} className="relative max-w-5xl mx-auto overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-primary/25 via-surface to-surface px-8 py-12 md:px-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent/10 blur-3xl"/>
        <div className="relative">
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-3">Have a project in mind?</p>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">Let's build <RotatingWord words={heroWords} className="text-accent"/><br/>for your business.</h2>
        </div>
        <MagneticButton href="#contact" className="relative shrink-0 self-start md:self-center px-7 py-3.5 rounded-xl bg-gradient-to-r from-primary to-emerald-500 text-[#fff] font-semibold text-lg shadow-[0_10px_40px_-10px_rgba(47,133,90,0.9)]">Hire Me <ArrowRight size={18}/></MagneticButton>
      </Reveal>
    </section>
  )
}

/** "Up next" link at the foot of a page, so the tabs read in order */
export function NextPage({ to, blurb }: { to: Tab, blurb: string }) {
  return (
    <div className="px-4 pb-20">
      <a href={`#${to}`} className="group max-w-6xl mx-auto flex items-end justify-between gap-6 border-t border-white/10 pt-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Up next</p>
          <p className="mt-2 font-semibold tracking-[-0.02em] text-4xl sm:text-5xl group-hover:text-accent transition-colors">{tabLabel(to)}</p>
          <p className="mt-2 text-sm text-muted">{blurb}</p>
        </div>
        <span className="grid place-items-center w-14 h-14 shrink-0 rounded-full border border-white/15 group-hover:border-accent group-hover:bg-accent group-hover:text-bg transition-colors">
          <ArrowRight size={22} className="group-hover:translate-x-0.5 transition-transform"/>
        </span>
      </a>
    </div>
  )
}
