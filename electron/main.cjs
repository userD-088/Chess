const { app, BrowserWindow, Menu, ipcMain, protocol, net, shell, session } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

// file:// can't load ES-module workers, so the built game is served from app://game/
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);

const ROOT = path.join(__dirname, '..', 'dist');

// What the game may load and where it may connect: its own files, the release check, and the relays where online
// players meet (src/online.js; test/engine.test.js keeps the two lists in step). Nothing else, so even text that slipped
// past every check could neither run code nor send anything anywhere.
const RELAYS = ['wss://relay.damus.io', 'wss://nos.lol', 'wss://relay.primal.net', 'wss://nostr.mom', 'wss://offchain.pub', 'wss://nostr.bitcoiner.social', 'wss://yabu.me', 'wss://relay.snort.social',
  'wss://nostr.oxtr.dev', 'wss://relay.nostr.net', 'wss://relay.nostrcheck.me', 'wss://relay.angor.io', 'wss://nostr.data.haus', 'wss://nostr.sathoarder.com'];
const CSP = [
  "default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:", "font-src 'self' data:",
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
  Menu.setApplicationMenu(null);
  ipcMain.on('quit', () => app.quit());
  ipcMain.on('fullscreen', (_e, on) => win?.setFullScreen(!!on));
  createWindow();
});

app.on('window-all-closed', () => app.quit());
