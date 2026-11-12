// Renders resume/cv.html to public/resume.pdf with headless Chrome. Run: npm run cv
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].filter(Boolean)
const chrome = candidates.find(p => existsSync(p))
if (!chrome) throw new Error('Chrome not found. Set CHROME_PATH.')

const out = resolve('public/resume.pdf')
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=8000',
  `--print-to-pdf=${out}`, pathToFileURL(resolve('resume/cv.html')).href], { stdio: 'inherit' })
console.log(`Wrote ${out}`)
