// Always-on-top inbox bubble for the portfolio's contact messages.
const { app, BrowserWindow, ipcMain, shell, Menu, screen } = require('electron')
const fs = require('node:fs')
const path = require('node:path')

const INBOX_URL = 'https://rjpines.vercel.app/#admin'
const SIZES = { bubble: [104, 104], login: [300, 270] }
const stateFile = () => path.join(app.getPath('userData'), 'bubble.json')

if (!app.requestSingleInstanceLock()) app.quit()

let win
let mode = 'bubble'
let drag = null

const readState = () => { try { return JSON.parse(fs.readFileSync(stateFile(), 'utf8')) } catch { return {} } }
const saveState = s => { try { fs.writeFileSync(stateFile(), JSON.stringify({ ...readState(), ...s })) } catch { /* ignore */ } }

// keep the window fully on the screen it is on
function clamp(x, y, w, h) {
  const { workArea: a } = screen.getDisplayNearestPoint({ x, y })
  return [Math.min(Math.max(x, a.x), a.x + a.width - w), Math.min(Math.max(y, a.y), a.y + a.height - h)]
}

function createWindow() {
  const [w, h] = SIZES.bubble
  const { workArea: a } = screen.getPrimaryDisplay()
  const saved = readState().pos
  const [x, y] = clamp(saved?.x ?? a.x + a.width - w - 24, saved?.y ?? a.y + a.height - h - 24, w, h)

  win = new BrowserWindow({
    x, y, width: w, height: h, frame: false, transparent: true, resizable: false, maximizable: false,
    alwaysOnTop: true, skipTaskbar: true, hasShadow: false, show: false, backgroundColor: '#00000000',
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true },
  })
  win.setAlwaysOnTop(true, 'screen-saver')
  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true })
  win.loadFile(path.join(__dirname, 'bubble.html'))
  win.once('ready-to-show', () => win.showInactive())
  // some apps steal "topmost"; re-assert it periodically
  setInterval(() => { if (win && !win.isDestroyed()) win.setAlwaysOnTop(true, 'screen-saver') }, 5000)
}

ipcMain.on('mode', (_e, m) => {
  if (!SIZES[m] || m === mode) return
  mode = m
  const [w, h] = SIZES[m]
  const b = win.getBounds()
  // grow/shrink around the bubble's bottom-right corner so it stays where you put it
  const [x, y] = clamp(b.x + b.width - w, b.y + b.height - h, w, h)
  win.setBounds({ x, y, width: w, height: h })
  if (m === 'login') win.focus()
})

ipcMain.on('drag-start', () => {
  const c = screen.getCursorScreenPoint(); const [x, y] = win.getPosition()
  drag = { dx: c.x - x, dy: c.y - y }
})
ipcMain.on('drag-move', () => {
  if (!drag) return
  const c = screen.getCursorScreenPoint()
  win.setPosition(c.x - drag.dx, c.y - drag.dy)
})
ipcMain.on('drag-end', () => {
  drag = null
  const [w, h] = win.getSize(); const [px, py] = win.getPosition()
  const [x, y] = clamp(px, py, w, h)
  win.setPosition(x, y)
  saveState({ pos: { x, y } })
})

ipcMain.on('open-inbox', () => shell.openExternal(INBOX_URL))

const loginItem = () => ({ path: process.execPath, args: [app.getAppPath()] })
ipcMain.on('menu', () => {
  Menu.buildFromTemplate([
    { label: 'Open inbox', click: () => shell.openExternal(INBOX_URL) },
    { type: 'separator' },
    { label: 'Start with Windows', type: 'checkbox', checked: app.getLoginItemSettings(loginItem()).openAtLogin,
      click: item => app.setLoginItemSettings({ ...loginItem(), openAtLogin: item.checked }) },
    { label: 'Reset position', click: () => {
      const { workArea: a } = screen.getPrimaryDisplay(); const [w, h] = win.getSize()
      win.setPosition(a.x + a.width - w - 24, a.y + a.height - h - 24); saveState({ pos: null })
    } },
    { label: 'Sign out', click: () => win.webContents.send('sign-out') },
    { type: 'separator' },
    { label: 'Quit', click: () => app.quit() },
  ]).popup({ window: win })
})

app.whenReady().then(() => {
  // turn on start-with-Windows the first time it runs
  if (!readState().launched) { app.setLoginItemSettings({ ...loginItem(), openAtLogin: true }); saveState({ launched: true }) }
  createWindow()
})
app.on('second-instance', () => win?.showInactive())
app.on('window-all-closed', () => app.quit())
