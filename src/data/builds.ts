import { Globe, Code2, Users, ShoppingCart, Smartphone, CalendarCheck, CreditCard, LayoutDashboard } from 'lucide-react'

export const builds = [
  { label: 'Websites', icon: Globe }, { label: 'Custom Software', icon: Code2 }, { label: 'CRMs', icon: Users }, { label: 'Online Stores', icon: ShoppingCart },
  { label: 'Mobile Apps', icon: Smartphone }, { label: 'Booking Systems', icon: CalendarCheck }, { label: 'POS Systems', icon: CreditCard }, { label: 'Dashboards', icon: LayoutDashboard },
]
export const heroWords = builds.map(b => b.label)
export const stack = ['React', 'TypeScript', 'Node.js', 'Express.js', 'PHP', 'Python', 'FastAPI', 'ASP.NET Core', 'MySQL', 'PostgreSQL', 'Prisma', 'React Native', 'Docker', 'Git']
