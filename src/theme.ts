import { useEffect, useState } from 'react'

const KEY = 'theme'
const isDark = () => document.documentElement.classList.contains('dark')
const stored = () => { try { return localStorage.getItem(KEY) !== 'light' } catch { return true } }

// apply the saved theme before the first render, so components that read it on mount get the right one
document.documentElement.classList.toggle('dark', stored())

// Theme toggle state; the choice is remembered per browser
export function useTheme() {
  const [dark, setDark] = useState(stored)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem(KEY, dark ? 'dark' : 'light') } catch { /* storage unavailable */ }
  }, [dark])
  return { dark, setDark }
}

// Follows the current theme for components that pick colours in JS (canvas, inline styles)
export function useIsDark() {
  const [dark, setDark] = useState(isDark)
  useEffect(() => {
    const mo = new MutationObserver(() => setDark(isDark()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    setDark(isDark())
    return () => mo.disconnect()
  }, [])
  return dark
}

/** Non-React read for render loops */
export { isDark }
