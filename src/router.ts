import { useEffect, useState } from 'react'

// Each nav tab is its own page, addressed by the URL hash (#about, #projects …).
// Case studies live at #project/<id>.
export const tabs = ['home', 'summary', 'about', 'skills', 'projects', 'experience', 'services', 'contact'] as const
export type Tab = typeof tabs[number]
// #admin is the private contact inbox; it isn't a nav tab
export type Route = { tab: Tab, project?: string, admin?: boolean }

export const tabLabel = (t: Tab) => t[0].toUpperCase() + t.slice(1)
export const projectHref = (id: string) => `#project/${id}`

// older in-page anchors that now live inside a tab
const aliases: Record<string, Tab> = { book: 'summary', education: 'about' }

const parse = (): Route => {
  const h = location.hash.slice(1).toLowerCase()
  if (h.startsWith('project/')) return { tab: 'projects', project: h.slice(8) }
  if (h === 'admin') return { tab: 'home', admin: true }
  return { tab: (tabs as readonly string[]).includes(h) ? h as Tab : aliases[h] ?? 'home' }
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(parse)
  useEffect(() => {
    const onHash = () => setRoute(parse())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}
