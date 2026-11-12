// The only things the bubble page may ask the app to do.
const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('bubble', {
  mode: m => ipcRenderer.send('mode', m),
  dragStart: () => ipcRenderer.send('drag-start'),
  dragMove: () => ipcRenderer.send('drag-move'),
  dragEnd: () => ipcRenderer.send('drag-end'),
  openInbox: () => ipcRenderer.send('open-inbox'),
  menu: () => ipcRenderer.send('menu'),
  onSignOut: fn => ipcRenderer.on('sign-out', fn),
})
