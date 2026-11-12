import { TrendingUp, Repeat, Clock, ShieldCheck, type LucideIcon } from 'lucide-react'

/** The ways a system pays for itself, each backed by projects that do it (ids from data/projects) */
export interface Lever {
  icon: LucideIcon
  title: string
  text: string
  proof: string[]
}

export const levers: Lever[] = [
  { icon: TrendingUp, title: 'Sell 24/7', text: 'Your store keeps taking orders after you close.', proof: ['cosmetic', 'coffee', 'clothing'] },
  { icon: Repeat, title: 'Bring customers back', text: 'Rewards and memberships turn buyers into regulars.', proof: ['gym', 'coffee'] },
  { icon: Clock, title: 'Save staff hours', text: 'Paperwork, attendance and reports run themselves.', proof: ['ojt', 'attendance'] },
  { icon: ShieldCheck, title: 'Stop money leaks', text: 'Synced stock, POS records and audit logs catch what goes missing.', proof: ['gym', 'cosmetic', 'clothing'] },
]
