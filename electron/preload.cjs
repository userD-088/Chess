const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktop', {
  quit: () => ipcRenderer.send('quit'),
  setFullscreen: (on) => ipcRenderer.send('fullscreen', !!on),
  onFullscreen: (cb) => ipcRenderer.on('fullscreen', (_e, on) => cb(!!on)),
  netCheck: () => ipcRenderer.invoke('netcheck'), // the connection check (electron/main.cjs)
  awake: (on) => ipcRenderer.send('awake', !!on), // the game goes on behind other windows (src/online.js)
  archive: { read: () => ipcRenderer.invoke('archive:read'), write: (text) => ipcRenderer.invoke('archive:write', text) }, // src/storage.js
  saveFile: (content, name, title) => ipcRenderer.invoke('file:save', content, name, title), // a backup, PGN or photo, where the player picks
  backupLoad: (title) => ipcRenderer.invoke('backup:load', title),
});
