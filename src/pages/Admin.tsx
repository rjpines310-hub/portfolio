import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Session } from '@supabase/supabase-js'
import { Lock, LogOut, Loader2, Mail, MailOpen, Trash2, RefreshCw, Reply, Inbox, AlertCircle, Bell, BellOff } from 'lucide-react'
import { supabase, type Message } from '../lib/supabase'
import { pushSupported, currentSubscription, enablePush, disablePush } from '../lib/push'

const field = 'w-full px-4 py-3 rounded-lg bg-bg border border-white/10 focus:border-primary transition outline-none'
const when = (iso: string) => new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })

// Private inbox at #admin. Not linked from the nav; access is enforced by Supabase row level security.
export default function Admin() {
  const [session, setSession] = useState<Session | null>(null)
  const [checking, setChecking] = useState(!!supabase)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setChecking(false) })
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  return (
    <section className="min-h-[80vh] pt-32 pb-24 px-4">
      <div className="max-w-5xl mx-auto">
        {!supabase ? <NotConfigured/>
          : checking ? <p className="text-muted inline-flex items-center gap-2"><Loader2 size={16} className="animate-spin"/> Checking session…</p>
          : session ? <InboxView email={session.user.email ?? ''}/>
          : <Login/>}
      </div>
    </section>
  )
}

function NotConfigured() {
  return (
    <div className="max-w-md mx-auto rounded-2xl border border-white/10 bg-surface p-8">
      <h1 className="text-2xl font-semibold">Inbox not connected</h1>
      <p className="mt-3 text-muted text-sm leading-relaxed">Add <code className="text-accent">VITE_SUPABASE_URL</code> and <code className="text-accent">VITE_SUPABASE_ANON_KEY</code> to <code>.env.local</code> (and to your host's environment variables), then restart the dev server.</p>
    </div>
  )
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true); setError('')
    const { error } = await supabase!.auth.signInWithPassword({ email, password })
    setBusy(false)
    if (error) setError('Wrong email or password.')
  }

  return (
    <motion.form onSubmit={submit} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      className="max-w-sm mx-auto rounded-2xl border border-white/10 bg-surface p-8 space-y-4">
      <div className="grid place-items-center w-11 h-11 rounded-full bg-accent/15 text-accent"><Lock size={18}/></div>
      <div>
        <h1 className="text-2xl font-semibold">Owner login</h1>
        <p className="mt-1 text-sm text-muted">Sign in to read messages from the contact form.</p>
      </div>
      <input className={field} type="email" autoComplete="username" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required/>
      <input className={field} type="password" autoComplete="current-password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required/>
      {error && <p className="text-sm text-red-400 inline-flex items-center gap-2"><AlertCircle size={15}/>{error}</p>}
      <button disabled={busy} className="w-full py-3 rounded-full bg-primary text-[#fff] font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50">
        {busy && <Loader2 size={16} className="animate-spin"/>} Sign in
      </button>
    </motion.form>
  )
}

// Turns desktop notification bubbles on or off for this browser
function AlertsButton({ onError }: { onError: (e: string) => void }) {
  const [on, setOn] = useState<boolean | null>(null)
  const [busy, setBusy] = useState(false)
  useEffect(() => { void currentSubscription().then(s => setOn(!!s && Notification.permission === 'granted')) }, [])
  if (!pushSupported()) return null

  const toggle = async () => {
    setBusy(true)
    if (on) { await disablePush(); setOn(false) }
    else { const err = await enablePush(); if (err) onError(err); else { setOn(true); onError('') } }
    setBusy(false)
  }
  return (
    <button onClick={() => void toggle()} disabled={busy || on === null} title="Get a desktop notification when a new message arrives"
      className={`px-4 py-2 rounded-full border inline-flex items-center gap-1.5 disabled:opacity-60 ${on ? 'bg-accent/20 border-accent text-accent' : 'border-white/10 text-muted hover:text-text'}`}>
      {busy ? <Loader2 size={14} className="animate-spin"/> : on ? <Bell size={14}/> : <BellOff size={14}/>} Desktop alerts {on ? 'on' : 'off'}
    </button>
  )
}

function InboxView({ email }: { email: string }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [onlyUnread, setOnlyUnread] = useState(false)
  const [open, setOpen] = useState<string | null>(null)

  const load = useCallback(async () => {
    const { data, error } = await supabase!.from('messages').select('*').order('created_at', { ascending: false })
    setLoading(false)
    if (error) { setError(error.message); return }
    setError(''); setMessages(data as Message[])
  }, [])

  useEffect(() => { void load() }, [load])

  // live inbox: new messages slide in without refreshing
  useEffect(() => {
    const ch = supabase!.channel('inbox')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, ({ new: m }) =>
        setMessages(ms => ms.some(x => x.id === (m as Message).id) ? ms : [m as Message, ...ms]))
      .subscribe()
    return () => { void supabase!.removeChannel(ch) }
  }, [])

  const setRead = async (m: Message, read: boolean) => {
    setMessages(ms => ms.map(x => x.id === m.id ? { ...x, read } : x))
    const { error } = await supabase!.from('messages').update({ read }).eq('id', m.id)
    if (error) { setError(error.message); void load() }
  }

  const remove = async (m: Message) => {
    if (!confirm(`Delete the message from ${m.name}? This can't be undone.`)) return
    setMessages(ms => ms.filter(x => x.id !== m.id))
    const { error } = await supabase!.from('messages').delete().eq('id', m.id)
    if (error) { setError(error.message); void load() }
  }

  const toggle = (m: Message) => {
    setOpen(open === m.id ? null : m.id)
    if (!m.read) void setRead(m, true)
  }

  const unread = messages.filter(m => !m.read).length
  const list = onlyUnread ? messages.filter(m => !m.read) : messages

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-accent text-xs uppercase tracking-[0.25em] mb-2">Inbox</p>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Messages</h1>
          <p className="mt-1 text-sm text-muted">{messages.length} total · {unread} unread · signed in as {email}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <AlertsButton onError={setError}/>
          <button onClick={() => setOnlyUnread(!onlyUnread)} className={`px-4 py-2 rounded-full border ${onlyUnread ? 'bg-accent/20 border-accent text-accent' : 'border-white/10 text-muted hover:text-text'}`}>Unread only</button>
          <button onClick={() => { setLoading(true); void load() }} className="px-4 py-2 rounded-full border border-white/10 text-muted hover:text-text inline-flex items-center gap-1.5"><RefreshCw size={14} className={loading ? 'animate-spin' : ''}/> Refresh</button>
          <button onClick={() => void supabase!.auth.signOut()} className="px-4 py-2 rounded-full border border-white/10 text-muted hover:text-text inline-flex items-center gap-1.5"><LogOut size={14}/> Sign out</button>
        </div>
      </div>

      {error && <p className="mb-6 text-sm text-red-400 inline-flex items-center gap-2"><AlertCircle size={15}/>{error}</p>}

      {!loading && list.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-surface p-12 text-center text-muted">
          <Inbox className="mx-auto mb-3" size={28}/>{onlyUnread ? 'No unread messages.' : 'No messages yet.'}
        </div>
      ) : (
        <ul className="space-y-3">
          {list.map(m => (
            <li key={m.id} className={`rounded-2xl border bg-surface overflow-hidden ${m.read ? 'border-white/[0.06]' : 'border-accent/40'}`}>
              <button type="button" onClick={() => toggle(m)} className="w-full text-left p-5 flex items-start gap-4">
                <span className={`mt-1 shrink-0 ${m.read ? 'text-muted' : 'text-accent'}`}>{m.read ? <MailOpen size={18}/> : <Mail size={18}/>}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className={`truncate ${m.read ? '' : 'font-semibold'}`}>{m.name} <span className="text-muted font-normal text-sm">&lt;{m.email}&gt;</span></span>
                    <span className="text-xs text-muted shrink-0">{when(m.created_at)}</span>
                  </span>
                  <span className="block mt-1 text-sm text-text/85 truncate">{m.subject || '(no subject)'}</span>
                  {open !== m.id && <span className="block mt-1 text-sm text-muted truncate">{m.message}</span>}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === m.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="px-5 pb-5 pl-14">
                      <p className="whitespace-pre-wrap text-sm leading-relaxed text-text/90">{m.message}</p>
                      <div className="mt-5 flex flex-wrap gap-2 text-sm">
                        <a href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + (m.subject || 'your message'))}`} className="px-4 py-2 rounded-full bg-primary text-[#fff] font-semibold inline-flex items-center gap-1.5"><Reply size={14}/> Reply</a>
                        <button onClick={() => void setRead(m, false)} className="px-4 py-2 rounded-full border border-white/10 text-muted hover:text-text inline-flex items-center gap-1.5"><Mail size={14}/> Mark unread</button>
                        <button onClick={() => void remove(m)} className="px-4 py-2 rounded-full border border-red-400/30 text-red-400 hover:bg-red-400/10 inline-flex items-center gap-1.5"><Trash2 size={14}/> Delete</button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
