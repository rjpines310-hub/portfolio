import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Hide the loading screen from index.html once fonts are in and the intro has played a moment.
const boot = document.getElementById('boot')
if (boot) {
  const minShown = new Promise(r => setTimeout(r, Math.max(0, 1100 - performance.now())))
  const fonts = Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))])
  void Promise.all([minShown, fonts]).then(() => {
    boot.classList.add('done')
    document.dispatchEvent(new Event('app:ready'))
    setTimeout(() => boot.remove(), 900)
  })
}
