import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Code2, Check, ArrowRight } from 'lucide-react'
import { Reveal, TiltCard, Wipe, ZoomImage } from '../components/Motion'
import { PageHeader, SectionTitle, NextPage, CtaBanner } from '../components/Page'
import { projects } from '../data/projects'
import type { Project } from '../types'

// live demos are featured; shipped client work is blurred, so it stays in the full grid below
const caseStudies = projects.filter(p => p.status === 'Live Demo')
const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))]
const count = (f: (p: Project) => boolean) => projects.filter(f).length

export default function Projects({ openProject }: { openProject: (p: Project) => void }) {
  const [filter, setFilter] = useState<'All' | 'Projects' | 'Business Solutions'>('All')
  const [catFilter, setCatFilter] = useState('All')
  const filtered = projects.filter(p => (filter === 'All' || p.filter === filter) && (catFilter === 'All' || p.category === catFilter))

  return (
    <>
      <PageHeader eyebrow="Projects" title="Systems I've built, and the ones I can build for you" intro="Ready-to-adapt business solutions for hotels, warehouses, travel, gyms, bars, cafés and retail — plus completed projects running real workflows for attendance, internships, case reporting and commerce.">
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <span className="px-4 py-2 rounded-full border border-accent/40 bg-accent/10 text-accent">{count(p => p.status === 'Live Demo')} live demos</span>
          <span className="px-4 py-2 rounded-full border border-white/10 text-text/75">{count(p => p.status === 'Completed')} completed</span>
        </div>
      </PageHeader>

      {/* Case studies */}
      <section className="px-4 pb-20">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="Case studies" title="Business solutions, in detail"/>
          <div className="space-y-20">
            {caseStudies.map((p, i) => (
              <article key={p.id} className={`grid md:grid-cols-2 gap-8 lg:gap-14 items-center ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <Reveal x={i % 2 ? 50 : -50} y={0} scale={0.9}>
                  <button type="button" onClick={() => openProject(p)} className="group relative block w-full rounded-2xl overflow-hidden border border-white/10 text-left">
                    <ZoomImage src={p.image} alt={p.title} className="aspect-[16/10]" imgClassName="w-full h-full object-cover"/>
                    <span className="absolute left-4 top-4 px-3 py-1 rounded-full text-xs bg-bg/80 backdrop-blur border border-white/10">{p.category}</span>
                  </button>
                </Reveal>
                <Reveal x={i % 2 ? -40 : 40} y={0} scale={0.95} delay={0.1}>
                  <p className="font-display text-6xl text-white/10 leading-none">0{i + 1}</p>
                  <h3 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-muted leading-relaxed">{p.description}</p>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-x-5 gap-y-2">
                    {p.features.map((f, k) => (
                      <motion.li key={f} initial={{ opacity:0, x:-10 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay: 0.1 + k * 0.05 }}
                        className="flex items-start gap-2 text-sm text-text/85"><Check size={15} className="mt-0.5 shrink-0 text-accent"/>{f}</motion.li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.technologies.map(t => <span key={t} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-text/70">{t}</span>)}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <button type="button" onClick={() => openProject(p)} className="inline-flex items-center gap-1.5 text-accent hover:gap-2.5 transition-all">Full details <ArrowRight size={14}/></button>
                    {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-text"><ExternalLink size={13}/> Live demo</a>}
                    {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-text"><Code2 size={13}/> Code</a>}
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Everything, filterable */}
      <section className="py-20 px-4 bg-surface/40">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="All work" title="Browse every project and business solution"/>
          <div className="flex flex-wrap gap-2 mb-4">
            {(['All', 'Projects', 'Business Solutions'] as const).map(f => (
              <motion.button key={f} whileHover={{ scale:1.06 }} whileTap={{ scale:0.94 }} onClick={() => setFilter(f)} className={`px-4 py-1.5 rounded-full text-sm border ${filter === f ? 'bg-primary border-primary text-[#fff]' : 'border-white/10 text-muted'}`}>{f}</motion.button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(c => (
              <motion.button key={c} whileHover={{ scale:1.06 }} whileTap={{ scale:0.94 }} onClick={() => setCatFilter(c)} className={`px-3 py-1 rounded-full text-xs border ${catFilter === c ? 'bg-accent/20 border-accent text-accent' : 'border-white/10 text-muted'}`}>{c}</motion.button>
            ))}
          </div>
          {filtered.length === 0 ? <p className="text-muted">No projects found.</p> : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, idx) => (
                  <motion.div key={p.id} layout initial={{ opacity:0, scale:0.6 }} whileInView={{ opacity:1, scale:1 }} exit={{ opacity:0, scale:0.6 }} viewport={{ once:true, margin:'-60px' }}
                    transition={{ duration:0.5, delay:(idx % 3) * 0.08 }}>
                    <TiltCard className="group h-full bg-surface rounded-xl overflow-hidden border border-white/5">
                      <Wipe delay={0.15 + (idx % 3) * 0.08} className="overflow-hidden">
                        <img src={p.image} alt={p.title} loading="lazy" className="w-full h-44 object-cover transition-transform duration-700 group-hover:scale-110"/>
                      </Wipe>
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-accent">{p.category}</span>
                          <span className="text-xs text-muted">{p.status}</span>
                        </div>
                        <h3 className="font-semibold mb-2">{p.title}</h3>
                        <p className="text-sm text-muted mb-3 line-clamp-3">{p.description}</p>
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {p.technologies.slice(0, 4).map(t => <span key={t} className="text-xs px-2 py-0.5 rounded bg-bg border border-white/10">{t}</span>)}
                        </div>
                        <div className="flex items-center gap-4">
                          <button onClick={() => openProject(p)} className="text-sm text-accent hover:underline">View details</button>
                          {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-muted hover:text-text"><ExternalLink size={13}/> Live demo</a>}
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <CtaBanner/>
      <NextPage to="experience" blurb="Where these projects came from, and the work before them."/>
    </>
  )
}
