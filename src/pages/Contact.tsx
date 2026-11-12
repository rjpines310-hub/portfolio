import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, Loader2, ArrowUpRight, Download } from 'lucide-react'
import { Reveal } from '../components/Motion'
import { PageHeader, SectionTitle } from '../components/Page'
import { socials, EMAIL } from '../data/socials'
import { supabase } from '../lib/supabase'

const steps = [
  { title: 'You send a message', text: 'A few lines about your project, your business and your timeline is plenty.' },
  { title: 'We talk it through', text: 'I reply by email to ask questions and set up a call if it helps.' },
  { title: 'You get a plan', text: 'A clear scope, timeline and quote before any work starts.' },
]

const field = 'w-full px-4 py-3 rounded-lg bg-bg border border-white/10 focus:border-primary transition outline-none'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [trap, setTrap] = useState('') // hidden from people; bots that fill it are ignored
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'failed'>('idle')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) { setStatus('error'); return }
    setStatus('loading')
    if (!trap) {
      // saved to the private inbox at #admin (see supabase/schema.sql)
      const { error } = supabase
        ? await supabase.from('messages').insert({ name: form.name.trim(), email: form.email.trim(), subject: form.subject.trim() || null, message: form.message.trim() })
        : { error: new Error('Inbox not configured') }
      if (error) { setStatus('failed'); return }
    }
    setStatus('success')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's build something meaningful" intro="Have a project in mind, or looking for a developer to join your team? Send a message or reach me on any of the channels below."/>

      <section className="px-4 pb-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-14">
          <div>
            <SectionTitle eyebrow="Reach me directly" title="Pick a channel"/>
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {socials.map(({ label, handle, href, icon: Icon }, i) => (
                <Reveal key={label} y={16} scale={0.96} delay={i * 0.05}>
                  <a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-surface/60 p-4 hover:border-accent/40 hover:bg-surface transition-colors">
                    <span className="grid place-items-center w-11 h-11 shrink-0 rounded-xl bg-accent/10 text-accent"><Icon size={19}/></span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-muted">{label}</p>
                      <p className="text-sm font-medium truncate">{handle}</p>
                    </div>
                    <ArrowUpRight size={18} className="text-muted group-hover:text-accent transition-colors"/>
                  </a>
                </Reveal>
              ))}
            </div>
            <a href="/resume.pdf" download="RJ-Pines-CV.pdf" className="mt-4 inline-flex items-center gap-2 text-sm text-muted hover:text-text"><Download size={15}/> Download my CV</a>

            <div className="mt-12">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-4">What happens next</p>
              <ol className="space-y-5">
                {steps.map((s, i) => (
                  <Reveal key={s.title} x={-20} y={0} scale={0.97} delay={i * 0.08}>
                    <li className="flex gap-4">
                      <span className="grid place-items-center w-8 h-8 shrink-0 rounded-full border border-accent/40 text-accent text-sm tabular-nums">{i + 1}</span>
                      <div>
                        <p className="font-medium">{s.title}</p>
                        <p className="text-sm text-muted">{s.text}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          <Reveal scale={0.9}>
            <form onSubmit={submit} className="rounded-3xl border border-white/[0.08] bg-surface p-6 sm:p-8 space-y-4 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]">
              <h2 className="text-2xl font-semibold">Send a message</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block text-sm"><span className="text-muted">Name *</span>
                  <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={`mt-1.5 ${field}`}/></label>
                <label className="block text-sm"><span className="text-muted">Email *</span>
                  <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={`mt-1.5 ${field}`}/></label>
              </div>
              <label className="block text-sm"><span className="text-muted">Subject</span>
                <input placeholder="e.g. Booking system for my resort" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className={`mt-1.5 ${field}`}/></label>
              <label className="block text-sm"><span className="text-muted">Message *</span>
                <textarea required rows={7} maxLength={5000} placeholder="Tell me about your business, what you need built and your timeline." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={`mt-1.5 ${field} resize-none`}/></label>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden value={trap} onChange={e => setTrap(e.target.value)} className="absolute -left-[9999px] w-px h-px opacity-0"/>
              <div className="flex flex-wrap items-center gap-4">
                <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }} disabled={status === 'loading'} className="px-6 py-3 bg-primary text-[#fff] rounded-full font-semibold inline-flex items-center gap-2 disabled:opacity-50">
                  {status === 'loading' ? <Loader2 size={16} className="animate-spin"/> : <Send size={16}/>} Send message
                </motion.button>
                <AnimatePresence>
                  {status === 'success' && <motion.p initial={{ scale:0 }} animate={{ scale:1 }} exit={{ scale:0 }} className="text-accent inline-flex items-center gap-2 origin-left"><CheckCircle size={16}/> Message sent successfully.</motion.p>}
                  {status === 'error' && <motion.p initial={{ scale:0 }} animate={{ scale:1 }} exit={{ scale:0 }} className="text-red-400 inline-flex items-center gap-2 origin-left"><AlertCircle size={16}/> Please fill all required fields.</motion.p>}
                  {status === 'failed' && <motion.p initial={{ scale:0 }} animate={{ scale:1 }} exit={{ scale:0 }} className="text-red-400 inline-flex items-center gap-2 origin-left"><AlertCircle size={16}/> Couldn't send. Please email me at <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>.</motion.p>}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}
