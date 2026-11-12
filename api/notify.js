// Vercel function: called by a Supabase trigger when a contact message arrives (see supabase/notifications.sql).
// Sends a desktop push notification to every browser where alerts were turned on in #admin.
import * as webpush from 'web-push'

export async function POST(req) {
  if (!process.env.NOTIFY_SECRET || req.headers.get('x-notify-secret') !== process.env.NOTIFY_SECRET) {
    return new Response('Forbidden', { status: 403 })
  }
  const { message = {}, subscriptions = [] } = await req.json()

  webpush.setVapidDetails('https://rjpines.vercel.app', process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY)
  const text = message.subject ? `${message.subject} — ${message.message ?? ''}` : (message.message ?? '')
  const payload = JSON.stringify({
    title: `New message from ${message.name ?? 'someone'}`,
    body: text.length > 140 ? text.slice(0, 137) + '…' : text,
    url: '/#admin',
  })

  const results = await Promise.allSettled(subscriptions.map(s => webpush.sendNotification(s, payload, { TTL: 60 * 60 * 24, urgency: 'high' })))
  const sent = results.filter(r => r.status === 'fulfilled').length
  return Response.json({ sent, failed: results.length - sent })
}
