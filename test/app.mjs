// Starts the finished program once and looks whether it draws, speaks and reviews a game with Stockfish. The build runs it
// on Windows before it publishes anything: node test/app.mjs <path of the program> [switches for it]
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PORT = 9333, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// a build machine has no graphics card: Chromium's own renderer draws
const app = spawn(process.argv[2], [`--remote-debugging-port=${PORT}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'marble-'))}`, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', ...process.argv.slice(3)], { stdio: 'ignore' });
const end = (code, text) => { console.log(text); app.kill(); process.exit(code); };
const timer = setTimeout(() => end(1, 'the program did not get through in 3 minutes'), 180000);
app.on('exit', (code) => end(1, `the program ended by itself (${code})`));

let page;
for (let i = 0; !page && i < 120; i++) {
  await sleep(500);
  page = await fetch(`http://127.0.0.1:${PORT}/json`).then((r) => r.json()).then((l) => l.find((x) => x.type === 'page' && x.url.startsWith('app:'))).catch(() => null);
}
const ws = new WebSocket(page.webSocketDebuggerUrl), waiting = new Map(), errors = [];
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0;
const call = (method, params = {}) => new Promise((resolve) => { waiting.set(++id, resolve); ws.send(JSON.stringify({ id, method, params })); });
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id) { waiting.get(m.id)(m.result); waiting.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
};
const run = async (expression) => {
  const r = await call('Runtime.evaluate', { expression: `(async () => { ${expression} })()`, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? 'failed: ' + expression);
  return r.result.value;
};
const until = async (expression, what) => { while (!(await run(`return !!(${expression})`).catch(() => false))) await sleep(300); console.log('ok', what); };

await call('Runtime.enable');
await run(`localStorage.setItem('marblechess.settings.v1', JSON.stringify({ lang: 'en', quality: 'low', updates: false })); location.reload();`);
await sleep(1500);
await until('window.__mc?.stage?.table && document.querySelector(".item")', 'the menu and the table are there');
const voices = await run(`
  const index = await (await fetch('./voices/index.json')).json(), c = new OfflineAudioContext(1, 1, 48000);
  for (const [name, at] of Object.entries(index)) {
    const b = await c.decodeAudioData(await (await fetch('./voices/' + name + '.ogg')).arrayBuffer());
    if (Math.max(...at.map(([a, d]) => a + d)) > b.duration + 0.05) throw new Error('voice ' + name + ' is cut short');
  }
  return Object.keys(index).length;`);
console.log('ok', voices, 'voices can be played');
await run(`__mc.openReplay({ id: 'x', created: 1, updated: 1, mode: 'import', startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', moves: 'e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6'.split(' '), result: '1-0', reason: 'resign' });`);
await until('__mc.session?.ana?.review?.complete', 'the game is reviewed');
const by = await run(`return document.querySelector('.ana-by').textContent;`);
clearTimeout(timer);
app.removeAllListeners('exit');
if (!/Stockfish/.test(by)) end(1, `reviewed by "${by}", not by Stockfish`);
if (errors.length) end(1, errors.join('\n'));
end(0, `ok, reviewed by ${by}`);
