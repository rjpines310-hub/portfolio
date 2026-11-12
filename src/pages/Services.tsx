import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp, Search, PenTool, Hammer, Rocket, ShieldCheck, Layers, Briefcase } from 'lucide-react'
import { Reveal } from '../components/Motion'
import { PageHeader, SectionTitle, NextPage, CtaBanner } from '../components/Page'
import { disciplines } from '../data/disciplines'

const process = [
  { icon: Search, title: 'Discover', text: 'We talk through your business, your users and the problem to solve, then agree on scope and priorities.' },
  { icon: PenTool, title: 'Plan & design', text: 'Screens, data model and architecture are mapped out before any code, so there are no surprises later.' },
  { icon: Hammer, title: 'Build', text: 'Development in small, reviewable steps. You see progress early and can steer it as we go.' },
  { icon: Rocket, title: 'Launch & support', text: 'Deployment, handover and ongoing fixes and updates once your system is live.' },
]

const why = [
  { icon: ShieldCheck, title: 'Secure by design', text: 'A cybersecurity degree means authentication, access control and data protection are part of the plan, not an afterthought.' },
  { icon: Layers, title: 'One developer, end to end', text: 'Frontend, backend, database and deployment from the same person — fewer handoffs, faster answers.' },
  { icon: Briefcase, title: 'Built to pay for itself', text: 'Every feature has to earn, save or protect money.' },
]

export default function Services() {
  return (
    <>
      <PageHeader eyebrow="Services" title="What I can do for you" intro="From the first screen to the server it runs on — one developer who can take your project the whole way, whether it's a website, a mobile app or the system that runs your business."/>

      <section className="px-4 pb-24">
        <div className="max-w-6xl mx-auto border-t border-white/10">
          {disciplines.map((d, idx) => (
            <Reveal key={d.title} y={30} scale={0.98} delay={0.05}>
              <article className="group grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-14 py-12 border-b border-white/10">
                <div className="flex gap-5 sm:gap-7">
                  <span className="shrink-0 w-14 sm:w-[4.5rem] font-display text-5xl sm:text-6xl leading-none text-white/15 group-hover:text-accent transition-colors duration-500 tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight">{d.title}</h2>
                    <p className="mt-3 text-muted leading-relaxed">{d.summary}</p>
                    <p className="mt-4 flex items-start gap-2 text-text font-medium"><TrendingUp size={18} className="shrink-0 mt-0.5 text-accent"/>{d.outcome}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {d.tech.map(t => <span key={t} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-text/70">{t}</span>)}
                    </div>
                    <a href="#contact" className="mt-6 inline-flex items-center gap-1.5 text-sm text-accent hover:gap-2.5 transition-all">Start a project <ArrowRight size={14}/></a>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-4">{d.title.split(' ')[0]} in depth</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {d.details.map((x, k) => (
                      <motion.div key={x.title} initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-40px' }} transition={{ delay: 0.1 + k * 0.07, duration: 0.5 }}
                        className="rounded-2xl border border-white/[0.07] bg-surface/60 p-5 hover:border-accent/30 hover:bg-surface transition-colors">
                        <h3 className="font-medium flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent"/>{x.title}</h3>
                        <p className="mt-2 text-sm text-muted leading-relaxed">{x.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 bg-surface/40">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="How we'll work together" title="From first call to launch, in four steps"/>
          <ol className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <li aria-hidden className="hidden lg:block absolute top-[2.35rem] left-[12%] right-[12%] h-px bg-gradient-to-r from-accent/0 via-accent/40 to-accent/0"/>
            {process.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} y={30} scale={0.94} delay={i * 0.1}>
                <li className="relative h-full rounded-2xl border border-white/[0.08] bg-surface/80 p-6 text-center">
                  <span className="relative mx-auto grid place-items-center w-12 h-12 rounded-full bg-bg border border-accent/40 text-accent"><Icon size={20}/></span>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-muted">Step {i + 1}</p>
                  <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Why me */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="Why work with me" title="What you get that a template can't give you"/>
          <div className="grid md:grid-cols-3 gap-4">
            {why.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} y={30} scale={0.94} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-accent/20 bg-gradient-to-br from-primary/15 via-surface to-surface p-7">
                  <Icon size={26} className="text-accent"/>
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-muted leading-relaxed">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner/>
      <NextPage to="contact" blurb="Tell me about your project."/>
    </>
  )
}
