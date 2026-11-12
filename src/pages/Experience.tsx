import { motion } from 'framer-motion'
import { ArrowRight, LineChart, Puzzle, MessagesSquare, Users } from 'lucide-react'
import { Reveal, ScrollTimeline } from '../components/Motion'
import { PageHeader, SectionTitle, NextPage, CtaBanner } from '../components/Page'
import { experience } from '../data/experience'
import { projects } from '../data/projects'
import type { Project } from '../types'

// what the Startek years added, in the words of my own background
const strengths = [
  { icon: LineChart, title: 'Analytical thinking', text: 'Reading service levels, adherence and productivity data in real time, and acting on it fast.' },
  { icon: Puzzle, title: 'Problem-solving', text: 'Turning staffing and performance issues into fixes, and spreadsheets into tracking tools.' },
  { icon: MessagesSquare, title: 'Communication', text: 'Coordinating daily with Operations and Team Leaders, so I speak business, not just code.' },
  { icon: Users, title: 'Leadership', text: 'Growing from Real-Time Analyst to Supervisor, supporting a team and its decisions.' },
]

export default function Experience({ openProject }: { openProject: (p: Project) => void }) {
  return (
    <>
      <PageHeader eyebrow="Experience" title="Building software, backed by real operations work" intro="Today I design and build full-stack systems for clients and institutions. Before that, years in workforce management taught me how teams actually run — and what software they need."/>

      <section className="px-4 pb-24">
        <div className="max-w-4xl mx-auto">
          <ScrollTimeline>
            <div className="space-y-12">
              {experience.map(job => (
                <Reveal key={job.company} x={-40} y={0} scale={0.92}>
                  <div className="relative rounded-2xl border border-white/10 bg-surface/70 p-6 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                    <span className="absolute -left-[39px] top-9 w-3 h-3 rounded-full border-2 border-accent bg-bg"/>
                    <span className="inline-block mb-3 px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-[0.15em] bg-accent/10 text-accent">{job.tag}</span>
                    <h2 className="font-semibold text-2xl">{job.company}</h2>
                    <p className="text-accent/90">{job.role}</p>

                    <ul className="mt-5 text-muted space-y-2">
                      {job.points.map((t, i) => (
                        <motion.li key={t} initial={{ opacity:0, x:-12 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:0.1 + i * 0.07 }}
                          className="relative pl-4 before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent/70">{t}</motion.li>
                      ))}
                    </ul>

                    {job.highlights && (
                      <>
                        <p className="mt-8 mb-3 text-[11px] uppercase tracking-[0.22em] text-muted">Key projects — click for details</p>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {job.highlights.map(h => {
                            const project = projects.find(p => p.id === h.projectId)
                            return (
                              <button key={h.projectId} type="button" onClick={() => project && openProject(project)}
                                className="group text-left rounded-xl border border-white/5 bg-bg/60 p-4 hover:border-accent/40 transition-colors">
                                <p className="font-medium text-sm flex items-start justify-between gap-2">{h.title}<ArrowRight size={14} className="mt-0.5 shrink-0 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition"/></p>
                                <p className="mt-1.5 text-xs text-muted leading-relaxed">{h.summary}</p>
                                {project && project.technologies.length > 0 && (
                                  <div className="mt-3 flex flex-wrap gap-1">
                                    {project.technologies.map(t => <span key={t} className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-text/65">{t}</span>)}
                                  </div>
                                )}
                              </button>
                            )
                          })}
                        </div>
                      </>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </ScrollTimeline>
        </div>
      </section>

      <section className="py-20 px-4 bg-surface/40">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="Why it matters to you" title="What operations taught me that most developers skip"/>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {strengths.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} y={30} scale={0.94} delay={i * 0.07}>
                <div className="h-full rounded-2xl border border-white/[0.08] bg-surface/70 p-6 hover:border-accent/40 transition-colors">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-accent/10 text-accent"><Icon size={20}/></span>
                  <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner/>
      <NextPage to="services" blurb="What I can build for your business."/>
    </>
  )
}
