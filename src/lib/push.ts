import { supabase } from './supabase'

// Desktop alerts for new contact messages: registers public/sw.js and saves this browser's
// push subscription so the Supabase trigger + api/notify.js can reach it.
const VAPID = import.meta.env.VITE_VAPID_PUBLIC_KEY as string | undefined

export const pushSupported = () =>
  !!VAPID && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window

const toKey = (b64: string) => {
  const raw = atob((b64 + '='.repeat((4 - b64.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(raw, c => c.charCodeAt(0))
}

export async function currentSubscription() {
  if (!pushSupported()) return null
  const reg = await navigator.serviceWorker.getRegistration('/')
  return (await reg?.pushManager.getSubscription()) ?? null
}

export async function enablePush(): Promise<string | null> {
  if (!pushSupported() || !supabase) return 'This browser does not support desktop notifications.'
  if (await Notification.requestPermission() !== 'granted') return 'Notifications are blocked. Allow them in the site settings (lock icon in the address bar).'
  const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' })
  await navigator.serviceWorker.ready
  const sub = await reg.pushManager.getSubscription() ?? await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: toKey(VAPID!) })
  const { endpoint, keys } = sub.toJSON()
  const { error } = await supabase.from('push_subscriptions').upsert({ endpoint, keys })
  return error ? error.message : null
}

export async function disablePush() {
  const sub = await currentSubscription()
  if (!sub) return
  await supabase?.from('push_subscriptions').delete().eq('endpoint', sub.endpoint)
  await sub.unsubscribe()
}
