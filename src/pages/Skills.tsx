import { Layout, Server, Database, Wrench, Shield, Star, ArrowRight } from 'lucide-react'
import GravitySkills from '../components/GravitySkills'
import { Reveal, CountUp } from '../components/Motion'
import { PageHeader, SectionTitle, NextPage, CtaBanner } from '../components/Page'
import { skillGroups } from '../data/skills'
import { projects } from '../data/projects'
import type { Project, SkillGroup } from '../types'

const icons = { layout: Layout, server: Server, database: Database, wrench: Wrench, shield: Shield } as Record<string, typeof Layout>

// loose match so "Python" finds "Python FastAPI" and "PHP" finds "PHP 8.2"
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#]/g, '')
const usedIn = (g: SkillGroup) =>
  projects.filter(p => p.technologies.some(t => g.items.some(i => norm(t).includes(norm(i)) || norm(i).includes(norm(t)))))

const total = skillGroups.reduce((n, g) => n + g.items.length, 0)
const featured = skillGroups.flatMap(g => g.featured ?? [])
const shipped = projects.filter(p => p.status === 'Completed').length

export default function Skills({ openProject }: { openProject: (p: Project) => void }) {
  return (
    <>
      <PageHeader eyebrow="Skills" title="The stack I build with" intro="Only the tools that matter for modern products — chosen to ship fast, stay secure and scale with your business. Play with them below, then see where each one has been used.">
        <div className="mt-10 grid grid-cols-3 max-w-lg gap-6">
          {[{ n: total, l: 'Skills' }, { n: skillGroups.length, l: 'Disciplines' }, { n: shipped, l: 'Systems shipped' }].map((s, i) => (
            <div key={s.l}>
              <p className="font-display text-5xl text-accent tabular-nums"><CountUp to={s.n} delay={0.3 + i * 0.1}/></p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">{s.l}</p>
            </div>
          ))}
        </div>
      </PageHeader>

      <section className="px-4 pb-20">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="Playground" title="Grab, throw, or switch gravity on"/>
          <GravitySkills groups={skillGroups}/>
        </div>
      </section>

      {/* Breakdown */}
      <section className="py-20 px-4 bg-surface/40">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="Breakdown" title="What each area covers, and where I've used it"/>
          <div className="space-y-4">
            {skillGroups.map((g, i) => {
              const Icon = icons[g.icon] ?? Wrench
              const used = usedIn(g)
              return (
                <Reveal key={g.title} y={30} scale={0.97} delay={0.05}>
                  <article className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)] gap-6 lg:gap-10 rounded-2xl border border-white/[0.08] bg-surface/70 p-6 sm:p-8">
                    <div className="flex gap-4">
                      <span className="grid place-items-center w-12 h-12 shrink-0 rounded-xl bg-accent/10 text-accent"><Icon size={22}/></span>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-muted tabular-nums">0{i + 1} · {g.items.length} skills</p>
                        <h3 className="mt-1 text-xl font-semibold">{g.title}</h3>
                        <p className="mt-2 text-sm text-muted leading-relaxed">{g.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap content-start gap-2">
                      {g.items.map(s => {
                        const star = g.featured?.includes(s)
                        return (
                          <span key={s} className={`inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full border ${star ? 'border-accent/50 bg-accent/10 text-text' : 'border-white/10 text-text/75'}`}>
                            {star && <Star size={12} className="text-accent fill-current"/>}{s}
                          </span>
                        )
                      })}
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-muted mb-2">Used in</p>
                      {used.length ? (
                        <ul className="space-y-1">
                          {used.slice(0, 5).map(p => (
                            <li key={p.id}>
                              <button type="button" onClick={() => openProject(p)} className="group w-full text-left text-sm text-text/85 hover:text-accent inline-flex items-center justify-between gap-2 py-0.5">
                                <span className="truncate">{p.title}</span><ArrowRight size={13} className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"/>
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : <p className="text-sm text-muted">Applied across every project, from planning to deployment.</p>}
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
          <p className="mt-6 text-sm text-muted inline-flex items-center gap-2"><Star size={13} className="text-accent fill-current"/> Starred skills are the ones I reach for first: {featured.join(', ')}.</p>
        </div>
      </section>

      <CtaBanner/>
      <NextPage to="projects" blurb="See these skills put to work in real systems."/>
    </>
  )
}
