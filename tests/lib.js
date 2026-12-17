/* Shared helpers for the test suite: a static server for the app, a browser page, checks, and readers for the
   files the export makes (stored .zip, TrueType names). No dependencies beyond Playwright. */
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync, spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.ttf': 'font/ttf', '.zip': 'application/zip', '.json': 'application/json', '.png': 'image/png', '.txt': 'text/plain' };

function serve() {
  return new Promise(res => {
    const srv = http.createServer((q, r) => {
      const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return }
      r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
    });
    srv.listen(0, '127.0.0.1', () => res({ srv, url: `http://127.0.0.1:${srv.address().port}/index.html` }));
  });
}

const has = cmd => spawnSync('sh', ['-c', `command -v ${cmd}`]).status === 0;
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'tsl-tests-'));

/* Test videos made with ffmpeg: vertical at a few frame rates, and a landscape one. */
function video(name, w, h, rate, secs = 4) {
  const f = path.join(TMP, name + '.mp4');
  if (!fs.existsSync(f)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `testsrc=size=${w}x${h}:rate=${rate}`, '-t', String(secs), '-pix_fmt', 'yuv420p', f]);
  return f;
}

/* A fresh app page with empty storage. */
async function openApp(browser, url, vp = { width: 1440, height: 1000 }) {
  const ctx = await browser.newContext({ viewport: vp, acceptDownloads: true });
  const p = await ctx.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(e.message));
  await p.goto(url); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear() }); await p.reload(); await p.waitForTimeout(1200);
  await p.click('#tab-text').catch(() => {});
  return p;
}
const lab = (p, fn, arg) => p.evaluate(fn, arg);
async function openLibrary(p) { await p.evaluate(() => { const b = document.getElementById('moreBtn'); if (b && /More/.test(b.textContent)) b.click() }); await p.waitForTimeout(200) }
async function pickLook(p, name) {
  /* Switch to a category that has this look if the current one doesn't. */
  const cat = await p.evaluate(n => { const has = c => [...(LOOKS[c] || []), ...((window.MORE || {})[c] || [])].some(l => l.name === n), cur = document.getElementById('cat').value; return has(cur) ? null : Object.keys(LOOKS).find(has) }, name);
  if (cat) { await p.selectOption('#cat', cat); await p.waitForTimeout(300) }
  await openLibrary(p); await p.locator('.lk').filter({ hasText: name }).first().click(); await p.waitForTimeout(250) }
/* Types a title the way a creator does: the first line in Line 1, the rest in Line 2. */
async function words(p, text) {
  const [a, ...b] = text.split('\n'); await p.fill('#wL1', a); await p.fill('#wL2', b.join(' ')); await p.waitForTimeout(50);
}
async function playheadAt(p, secs) {
  const R = await p.locator('#ruler').boundingBox(), L = await p.evaluate(() => { const t = document.getElementById('pLen').textContent.replace(/[^\d.:]/g, ''); return t.split(':').reduce((a, b) => a * 60 + +b, 0) });
  await p.mouse.click(R.x + R.width * secs / L, R.y + 8); await p.waitForTimeout(100);
}
async function download(p) {
  await p.click('#stages [data-s="1"]'); await p.waitForTimeout(200);
  const [d] = await Promise.all([p.waitForEvent('download', { timeout: 20000 }), p.click('#setBtn')]);
  const f = path.join(TMP, `dl-${Date.now()}-${Math.random().toString(36).slice(2)}-${d.suggestedFilename()}`); await d.saveAs(f);
  await p.click('#back').catch(() => {}); return f;
}

/* Reads the app's zips (stored entries only, which is all the app writes). */
function readZip(file) {
  const b = fs.readFileSync(file), out = {};
  let e = b.length - 22; while (e >= 0 && b.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw new Error('no end of central directory');
  let o = b.readUInt32LE(e + 16); const n = b.readUInt16LE(e + 10);
  for (let i = 0; i < n; i++) {
    if (b.readUInt32LE(o) !== 0x02014b50) throw new Error('bad central directory');
    const method = b.readUInt16LE(o + 10), crc = b.readUInt32LE(o + 16), size = b.readUInt32LE(o + 20), nl = b.readUInt16LE(o + 28), xl = b.readUInt16LE(o + 30), cl = b.readUInt16LE(o + 32);
    const made = b.readUInt16LE(o + 4), attr = b.readUInt32LE(o + 38), lo = b.readUInt32LE(o + 42), name = b.toString('utf8', o + 46, o + 46 + nl);
    const lnl = b.readUInt16LE(lo + 26), lxl = b.readUInt16LE(lo + 28), data = b.subarray(lo + 30 + lnl + lxl, lo + 30 + lnl + lxl + size);
    if (method !== 0) throw new Error(name + ': compressed entry');
    if (crc32(data) !== crc) throw new Error(name + ': CRC mismatch');
    out[name] = { data, mode: (made >> 8) === 3 ? attr >>> 16 : 0 };
    o += 46 + nl + xl + cl;
  }
  return out;
}
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0 } return t })();
const crc32 = d => { let c = ~0; for (let i = 0; i < d.length; i++) c = CRC[(c ^ d[i]) & 255] ^ (c >>> 8); return (~c) >>> 0 };

/* Family and style names of a TrueType font: the typographic ones (16/17) when present, else 1/2. */
function fontNames(buf) {
  const nt = buf.readUInt16BE(4); let name = null;
  for (let i = 0; i < nt; i++) { const r = 12 + i * 16; if (buf.toString('ascii', r, r + 4) === 'name') name = buf.readUInt32BE(r + 8) }
  const cnt = buf.readUInt16BE(name + 2), so = name + buf.readUInt16BE(name + 4), ids = {};
  for (let i = 0; i < cnt; i++) {
    const r = name + 6 + i * 12, pid = buf.readUInt16BE(r), id = buf.readUInt16BE(r + 6), len = buf.readUInt16BE(r + 8), off = buf.readUInt16BE(r + 10);
    if (pid !== 3 || ids[id]) continue; const s = buf.subarray(so + off, so + off + len); let t = ''; for (let k = 0; k + 1 < s.length; k += 2) t += String.fromCharCode(s.readUInt16BE(k)); ids[id] = t;
  }
  return { family: ids[16] || ids[1], style: ids[17] || ids[2], legacy: [ids[1], ids[2]] };
}

/* Checks a .setting file is valid Lua by evaluating it with lua5.1 (every constructor returns its table). */
function luaParses(src) {
  const r = spawnSync('lua5.1', ['-e', 'setmetatable(_G,{__index=function(_,k) return function(t) return t end end}) ordered=function() return function(t) return t end end local f,e=loadstring("return "..io.read("*a")) if not f then print(e) os.exit(1) end local ok,e2=pcall(f) if not ok then print(e2) os.exit(1) end'], { input: src });
  return r.status === 0 ? true : r.stdout.toString().trim();
}

module.exports = { ROOT, TMP, serve, has, video, openApp, lab, openLibrary, pickLook, words, playheadAt, download, readZip, fontNames, luaParses };
