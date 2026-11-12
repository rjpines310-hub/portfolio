import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Code2, ShieldCheck, Briefcase, Handshake, Cog, MousePointerClick, HeartHandshake } from 'lucide-react'
import { Reveal, Parallax, Wipe, ScrollTimeline, ZoomImage } from '../components/Motion'
import { PageHeader, SectionTitle, NextPage, CtaBanner } from '../components/Page'
import { education } from '../data/education'

const facts = [
  { icon: Code2, label: 'Role', value: 'Full-Stack Developer' },
  { icon: GraduationCap, label: 'Degree', value: 'BSIT, Cybersecurity — UDM' },
  { icon: MapPin, label: 'Based in', value: 'Philippines' },
  { icon: Briefcase, label: 'Before code', value: 'Workforce Management, Startek' },
  { icon: Handshake, label: 'Open to', value: 'Freelance & full-time roles' },
]

// from my belief that great software is functional, secure, intuitive and people-first
const values = [
  { icon: Cog, title: 'Functional', text: 'It has to work, every time. Features are tested against the real workflow, not just the happy path.' },
  { icon: ShieldCheck, title: 'Secure', text: 'A cybersecurity degree means access control, validation and safe data handling are built in from day one.' },
  { icon: MousePointerClick, title: 'Intuitive', text: 'Clear screens and sensible flows, so the people using it need no manual to get their work done.' },
  { icon: HeartHandshake, title: 'People-first', text: 'Designed around the people who use it every day: staff, admins and the customers they serve.' },
]

const bio = [
  'I am a Full-Stack Developer and Bachelor of Science in Information Technology graduate specializing in Cybersecurity from Universidad de Manila.',
  'My experience spans software development, database design, system architecture, deployment, and business process automation. I have developed solutions ranging from internship management platforms and facial recognition attendance systems to e-commerce applications and community case monitoring systems.',
  'Before focusing on software development, I gained professional experience in Workforce Management at Startek Philippines, progressing from Real-Time Analyst to Workforce Management Supervisor. This background strengthened my analytical thinking, problem-solving, communication, and leadership skills.',
  'I believe great software should be functional, secure, intuitive, and designed around the people who use it.',
]

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About me" title="Developer by trade, problem-solver by habit" intro="A cybersecurity-trained full-stack developer who spent years in workforce operations before writing code full time — so I build software that fits how a business actually runs."/>

      {/* Portrait + story */}
      <section className="px-4 pb-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-12 items-start">
          <Reveal x={-60} y={0} scale={0.7}>
            <Parallax speed={0.2} className="relative">
              <div className="absolute inset-x-4 top-10 bottom-0 rounded-[2rem] bg-gradient-to-b from-primary/40 to-accent/10"/>
              <motion.img src="/me/barong-cut.png" alt="RJ Pines in barong with UDM sash" initial={{ scale:1.2, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:1, ease:[0.22,1,0.36,1] }}
                whileHover={{ scale:1.04 }} className="relative w-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.55)]"/>
              <motion.div animate={{ y:[0,-8,0] }} transition={{ duration:5, repeat:Infinity }} className="absolute -bottom-6 -right-2 bg-surface border border-accent/30 rounded-xl px-4 py-2 shadow-xl text-sm">
                <span className="text-accent font-semibold">BSIT</span> · Cybersecurity
              </motion.div>
            </Parallax>
          </Reveal>
          <div>
            <SectionTitle eyebrow="My story" title="From workforce operations to full-stack development"/>
            <div className="space-y-5 text-muted leading-relaxed text-[17px]">
              {bio.map((p, i) => (
                <motion.p key={i} initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay: i * 0.08 }}
                  className={i === bio.length - 1 ? 'text-text font-medium text-2xl leading-snug' : ''}>{p}</motion.p>
              ))}
            </div>
            <dl className="mt-10 grid sm:grid-cols-2 gap-3">
              {facts.map(({ icon: Icon, label, value }, i) => (
                <Reveal key={label} y={16} scale={0.95} delay={i * 0.05}>
                  <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-surface/60 px-4 py-3">
                    <span className="grid place-items-center w-9 h-9 shrink-0 rounded-lg bg-accent/10 text-accent"><Icon size={17}/></span>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-muted">{label}</dt>
                      <dd className="text-sm font-medium">{value}</dd>
                    </div>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-surface/40">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="What I value" title="Four things every project I build has to be"/>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} y={30} scale={0.94} delay={i * 0.07}>
                <div className="group h-full rounded-2xl border border-white/[0.08] bg-surface/70 p-6 hover:border-accent/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center w-11 h-11 rounded-xl bg-accent/10 text-accent group-hover:scale-110 transition-transform"><Icon size={20}/></span>
                    <span className="font-display text-3xl text-white/15 group-hover:text-accent transition-colors">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <SectionTitle eyebrow="Education" title="Where I learned"/>
          <Reveal scale={0.9} className="relative overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-primary/20 via-surface to-surface p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-8">
            <Wipe delay={0.2} className="shrink-0 -rotate-3 hover:rotate-0 transition-transform duration-500">
              <img src="/me/toga.jpg" alt="RJ Pines graduation photo" className="w-40 aspect-[3/4] object-cover object-top rounded-lg bg-[#fff] p-1.5 shadow-2xl"/>
            </Wipe>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <GraduationCap size={28} className="text-accent"/>
                <span className="px-2.5 py-0.5 rounded-full text-xs bg-accent/10 text-accent tabular-nums">{education[0].years}</span>
              </div>
              <h3 className="text-xl font-semibold">{education[0].school}</h3>
              <p className="mt-1 text-text/85">{education[0].program}</p>
              <p className="text-accent text-sm">{education[0].detail}</p>
            </div>
          </Reveal>
          <ScrollTimeline className="mt-10 ml-2">
            <div className="space-y-6">
              {education.slice(1).map((e, i) => (
                <Reveal key={e.school} x={-30} y={0} scale={0.95} delay={i * 0.08}>
                  <div className="relative">
                    <span className="absolute -left-[37px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-accent/70 bg-bg"/>
                    <p className="text-xs text-muted tabular-nums">{e.years}</p>
                    <h3 className="font-semibold">{e.school}</h3>
                    <p className="text-sm text-muted">{e.program}{e.detail && <span className="text-text/70"> · {e.detail}</span>}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </ScrollTimeline>
        </div>
      </section>

      {/* Photos */}
      <section className="py-16 px-4 bg-surface/40">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="Off the screen" title="The person behind the code"/>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {['/me/toga.jpg', '/me/barong.jpg', '/me/baguio.jpg'].map((src, i) => (
              <Reveal key={src} y={30} scale={0.92} delay={i * 0.08} className={i === 2 ? 'col-span-2 md:col-span-1' : ''}>
                <ZoomImage src={src} alt="RJ Pines" className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/5]" imgClassName="w-full h-full object-cover object-top"/>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner/>
      <NextPage to="skills" blurb="The tools and languages I build with."/>
    </>
  )
}
