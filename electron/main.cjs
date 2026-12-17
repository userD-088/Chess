const { app, BrowserWindow, Menu, ipcMain, protocol, net, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

// file:// can't load ES-module workers, so the built game is served from app://game/
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);

const ROOT = path.join(__dirname, '..', 'dist');

if (!app.requestSingleInstanceLock()) app.quit();

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1600, height: 960, minWidth: 960, minHeight: 600,
    backgroundColor: '#060607', show: false, title: 'Marble Chess',
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, sandbox: true },
  });
  win.once('ready-to-show', () => { if (!win.isFullScreen()) win.maximize(); win.show(); });
  // native fullscreen: unlike the HTML fullscreen API, Esc does not leave it (F11 does, via the renderer)
  win.on('enter-full-screen', () => win.webContents.send('fullscreen', true));
  win.on('leave-full-screen', () => win.webContents.send('fullscreen', false));
  // the menu's note on a newer version opens the release page in the browser; nothing else leaves the game
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://github.com/userD-088/Chess/releases/')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.loadURL('app://game/index.html');
}

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

app.whenReady().then(() => {
  protocol.handle('app', (req) => {
    const file = path.normalize(path.join(ROOT, decodeURIComponent(new URL(req.url).pathname)));
    if (!file.startsWith(ROOT + path.sep)) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
  Menu.setApplicationMenu(null);
  ipcMain.on('quit', () => app.quit());
  ipcMain.on('fullscreen', (_e, on) => win?.setFullScreen(!!on));
  createWindow();
});

app.on('window-all-closed', () => app.quit());
