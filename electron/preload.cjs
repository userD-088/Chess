const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktop', {
  quit: () => ipcRenderer.send('quit'),
  setFullscreen: (on) => ipcRenderer.send('fullscreen', !!on),
  onFullscreen: (cb) => ipcRenderer.on('fullscreen', (_e, on) => cb(!!on)),
  netCheck: () => ipcRenderer.invoke('netcheck'), // the connection check (electron/main.cjs)
  archive: { read: () => ipcRenderer.invoke('archive:read'), write: (text) => ipcRenderer.invoke('archive:write', text) }, // src/storage.js
  saveFile: (text, name, title) => ipcRenderer.invoke('file:save', text, name, title), // a backup or PGN, where the player picks
  backupLoad: (title) => ipcRenderer.invoke('backup:load', title),
});
