const { app, BrowserWindow, Menu, ipcMain, protocol, net, shell, session, dialog } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');
const { pathToFileURL } = require('node:url');

// file:// can't load ES-module workers, so the built game is served from app://game/
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);

const ROOT = path.join(__dirname, '..', 'dist');

// What the game may load and where it may connect: its own files, the release check, and the relays where online
// players meet (src/online.js; test/engine.test.js keeps the two lists in step). Nothing else, so even text that slipped
// past every check could neither run code nor send anything anywhere. (wasm-unsafe-eval: Stockfish is WebAssembly.)
const RELAYS = ['wss://relay.damus.io', 'wss://nos.lol', 'wss://relay.primal.net', 'wss://nostr.mom', 'wss://offchain.pub', 'wss://nostr.bitcoiner.social', 'wss://yabu.me', 'wss://relay.snort.social',
  'wss://nostr.oxtr.dev', 'wss://relay.nostr.net', 'wss://relay.nostrcheck.me', 'wss://relay.angor.io', 'wss://nostr.data.haus', 'wss://nostr.sathoarder.com'];
const CSP = [
  "default-src 'self'", "script-src 'self' 'wasm-unsafe-eval'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:", "font-src 'self' data:",
  "media-src 'self' data: blob:", "worker-src 'self' blob:", `connect-src 'self' data: blob: https://api.github.com ${RELAYS.join(' ')}`,
  "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-src 'none'",
].join('; ');

// An online game connects the two computers directly (WebRTC). Their addresses in the home network go only to the other
// player, sealed: as plain addresses, two computers on the same network find each other even where name lookups fail.
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns');

if (!app.requestSingleInstanceLock()) app.quit();

// The connection check, for when no relay answers (src/main.js): for the fixed hosts the game uses, and no others,
// whether their names resolve, whether they answer over HTTPS, and whose certificate they show (a security program or
// proxy that breaks the encryption open shows its own).
const HOSTS = [...RELAYS.map((url) => new URL(url).host), 'api.github.com'];
const tls = new Map();
const netError = (e) => String(e?.message ?? e).match(/net::ERR_\w+|timeout/)?.[0] ?? 'error';
const within = (promise, ms) => Promise.race([promise, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);
async function checkHost(ses, host) {
  const x = { host, relay: host !== 'api.github.com' };
  try { await within(ses.resolveHost(host), 8000); } catch (e) { x.dnsError = netError(e); }
  try { x.https = (await within(ses.fetch(`https://${host}/`, { method: 'HEAD', cache: 'no-store' }), 8000)).status; } catch (e) { x.httpsError = netError(e); }
  const cert = tls.get(host);
  if (cert) Object.assign(x, cert);
  return x;
}
let checking = null;
const checkNet = async () => {
  const ses = session.defaultSession;
  const hosts = await Promise.all(HOSTS.map((host) => checkHost(ses, host)));
  return { online: net.isOnline(), proxy: await ses.resolveProxy('https://nos.lol/').catch(() => '?'), hosts };
};

// The game archive (src/storage.js): a file in the user's folder, replaced whole on each change. It is written beside
// the old one first and then moved over it, so a crash leaves the old or the new archive, never half of one. Writes go
// one after another, and of those waiting only the newest is written. At each start the archive is copied aside (a way
// back should something go wrong later); a file that no longer reads is put aside, never written over.
const archivePath = (s = '') => path.join(app.getPath('userData'), `archive${s}.json`);
let pending = null, writing = null;
async function writeArchive() {
  while (pending !== null) {
    const text = pending, tmp = archivePath('.tmp');
    pending = null;
    const fh = await fs.open(tmp, 'w');
    try { await fh.writeFile(text); await fh.sync(); } finally { await fh.close(); }
    await fs.rename(tmp, archivePath());
  }
}
function saveArchive(text) {
  if (typeof text !== 'string') throw new TypeError('archive');
  pending = text;
  return (writing ??= writeArchive().finally(() => { writing = null; }));
}
async function readArchive() {
  let text;
  try { text = await fs.readFile(archivePath(), 'utf8'); } catch (e) { if (e.code === 'ENOENT') return null; throw e; }
  try { JSON.parse(text); } catch {
    await fs.rename(archivePath(), archivePath(`.broken-${Date.now()}`));
    return fs.readFile(archivePath('.previous'), 'utf8').catch(() => null);
  }
  await fs.writeFile(archivePath('.previous'), text);
  return text;
}

// A backup (src/storage.js) or games in PGN go to the file the player picks, and a backup comes from the one they pick:
// no other path. The name proposed says which kind of file it is.
const JSON_FILES = [{ name: 'Marble Chess', extensions: ['json'] }], PGN_FILES = [{ name: 'PGN', extensions: ['pgn'] }], PNG_FILES = [{ name: 'PNG', extensions: ['png'] }];
const label = (title) => String(title).slice(0, 80);
async function saveFile(content, name, title) {
  const png = content instanceof Uint8Array; // the photo mode's pictures; all else is text
  if (!png && typeof content !== 'string') throw new TypeError('file');
  const file = String(name).replace(/[^\w.-]/g, '').slice(0, 80) || 'MarbleChess.json';
  const filters = png ? PNG_FILES : file.endsWith('.pgn') ? PGN_FILES : JSON_FILES;
  const { canceled, filePath } = await dialog.showSaveDialog(win, { title: label(title), defaultPath: path.join(app.getPath(png ? 'pictures' : 'documents'), file), filters });
  if (canceled || !filePath) return null;
  await fs.writeFile(filePath, content);
  return path.basename(filePath);
}
async function loadBackup(title) {
  const { canceled, filePaths } = await dialog.showOpenDialog(win, { title: label(title), properties: ['openFile'], filters: JSON_FILES });
  if (canceled || !filePaths?.[0]) return null;
  if ((await fs.stat(filePaths[0])).size > 200e6) throw new Error('too big');
  return fs.readFile(filePaths[0], 'utf8');
}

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
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://game/')) e.preventDefault(); });
  win.loadURL('app://game/index.html');
}

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

app.whenReady().then(() => {
  protocol.handle('app', async (req) => {
    const file = path.normalize(path.join(ROOT, decodeURIComponent(new URL(req.url).pathname)));
    if (!file.startsWith(ROOT + path.sep)) return new Response('Not found', { status: 404 });
    const res = await net.fetch(pathToFileURL(file).toString());
    const headers = new Headers(res.headers);
    headers.set('Content-Security-Policy', CSP);
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  });
  // no camera, microphone, location or the like: only copying to the clipboard (a game as PGN, an online code)
  const allowed = (permission) => permission === 'clipboard-sanitized-write';
  session.defaultSession.setPermissionRequestHandler((_wc, permission, done) => done(allowed(permission)));
  session.defaultSession.setPermissionCheckHandler((_wc, permission) => allowed(permission));
  session.defaultSession.setCertificateVerifyProc((req, done) => {
    if (HOSTS.includes(req.hostname)) tls.set(req.hostname, { issuer: req.certificate.issuerName, knownRoot: req.isIssuedByKnownRoot, tls: req.verificationResult });
    done(-3); // Chromium's own verdict, unchanged
  });
  ipcMain.handle('netcheck', () => (checking ??= checkNet().finally(() => { checking = null; })));
  ipcMain.handle('archive:read', () => readArchive());
  ipcMain.handle('archive:write', (_e, text) => saveArchive(text));
  ipcMain.handle('file:save', (_e, content, name, title) => saveFile(content, name, title));
  ipcMain.handle('backup:load', (_e, title) => loadBackup(title));
  Menu.setApplicationMenu(null);
  ipcMain.on('quit', () => app.quit());
  ipcMain.on('fullscreen', (_e, on) => win?.setFullScreen(!!on));
  ipcMain.on('awake', (_e, on) => win?.webContents.setBackgroundThrottling(!on)); // an online game goes on behind other windows
  createWindow();
});

app.on('window-all-closed', () => app.quit());
// the archive's last change is written before the game ends
app.on('will-quit', (e) => { if (writing) { e.preventDefault(); writing.catch(() => {}).then(() => app.quit()); } });
