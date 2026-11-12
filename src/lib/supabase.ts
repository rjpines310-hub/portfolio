import { createClient } from '@supabase/supabase-js'

// Set these in .env.local (and in Vercel → Project → Settings → Environment Variables).
// The anon key is safe to ship in the browser: row level security in supabase/schema.sql
// only lets visitors insert messages, and only your account read them.
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabase = url && key ? createClient(url, key) : null

export interface Message {
  id: string
  created_at: string
  name: string
  email: string
  subject: string | null
  message: string
  read: boolean
}
