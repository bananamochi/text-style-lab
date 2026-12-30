/* Builds the Resolve pack, resolve-presets/text-style-lab-resolve-pack.zip, which Export links to:
   - 1 Fonts: every bundled font and its license.
   - 2 Titles for Resolve/Design Lab: every look (titles and on-screen text styles, the library included) as a
     three-line title, written by the app's own template writer so it matches the preview.
   - Installers for Windows and Mac, and How to install.txt.
   Run: node tools/make-resolve-pack.js  (needs Playwright). */
const fs = require('fs'), path = require('path'), url = require('url');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'resolve-presets');

/* A plain stored .zip (fonts are already compressed), with Unix modes so the Mac installer stays executable. */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0 } return t })();
const crc32 = d => { let c = ~0; for (let i = 0; i < d.length; i++) c = CRC[(c ^ d[i]) & 255] ^ (c >>> 8); return (~c) >>> 0 };
function zip(files) {
  const parts = [], cen = []; let off = 0;
  for (const f of files) {
    const nm = Buffer.from(f.name, 'utf8'), d = Buffer.isBuffer(f.data) ? f.data : Buffer.from(f.data, 'utf8'), c = crc32(d);
    const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x800, 6); h.writeUInt16LE(33, 12); h.writeUInt32LE(c, 14); h.writeUInt32LE(d.length, 18); h.writeUInt32LE(d.length, 22); h.writeUInt16LE(nm.length, 26);
    const e = Buffer.alloc(46); e.writeUInt32LE(0x02014b50, 0); e.writeUInt16LE((3 << 8) | 20, 4); e.writeUInt16LE(20, 6); e.writeUInt16LE(0x800, 8); e.writeUInt16LE(33, 14); e.writeUInt32LE(c, 16); e.writeUInt32LE(d.length, 20); e.writeUInt32LE(d.length, 24); e.writeUInt16LE(nm.length, 28);
    e.writeUInt32LE(((f.mode || 0o100644) << 16) >>> 0, 38); e.writeUInt32LE(off, 42);
    parts.push(h, nm, d); cen.push(e, nm); off += 30 + nm.length + d.length;
  }
  const size = cen.reduce((a, x) => a + x.length, 0), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(size, 12); end.writeUInt32LE(off, 16);
  return Buffer.concat([...parts, ...cen, end]);
}

(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 1000 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(url.pathToFileURL(path.join(ROOT, 'index.html')).href); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(2500);
  const more = () => p.evaluate(() => { const m = document.getElementById('moreBtn'); if (m && /More/.test(m.textContent)) m.click() });
  /* Keep the sample that fills the most lines, so every title has its yellow line and its subtext styled and ready
     (some samples are the title only). The first one wins a tie. */
  const filled = s => (s.match(/StyledText = Input \{ Value = "(?!")/g) || []).length;
  const tpl = {}, take = async () => { const [n, s] = await p.evaluate(() => [__lab.tplName(), __lab.template()]); if (!tpl[n] || filled(s) > filled(tpl[n])) tpl[n] = s };
  const cats = await p.$$eval('#cat option', x => x.map(o => o.value).filter(Boolean));
  for (const c of cats) {
    await p.selectOption('#cat', c); await p.waitForTimeout(600); await more(); await p.waitForTimeout(200);
    const n = await p.locator('.lk').count();
    for (let i = 0; i < n; i++) { await p.locator('.lk').nth(i).click(); await p.waitForTimeout(250); await take() }
  }
  /* On-screen text styles are exported in Poppins Medium, the plain approved sans, whatever title came last. */
  await p.click('#addNote'); await p.waitForTimeout(600);
  await p.evaluate(() => { __lab.st.noteFont = { font: 'Poppins', w: 500, i: 0 }; __lab.sample(__lab.st.sample) }); await more(); await p.waitForTimeout(200);
  const nn = await p.locator('.lk').count();
  for (let j = 0; j < nn; j++) { await p.locator('.lk').nth(j).click(); await p.waitForTimeout(250); await take() }
  await p.click('#delItem'); await p.waitForTimeout(400);
  const { bat, cmd, readme } = await p.evaluate(() => __lab.packFiles());
  await b.close();
  if (errs.length) { console.error('page errors:', errs); process.exit(1) }

  const files = [];
  const FD = path.join(ROOT, 'fonts');
  for (const f of fs.readdirSync(FD).filter(f => /\.ttf$/i.test(f)).sort()) files.push({ name: '1 Fonts/' + f, data: fs.readFileSync(path.join(FD, f)) });
  for (const f of fs.readdirSync(path.join(FD, 'licenses')).sort()) files.push({ name: '1 Fonts/' + f, data: fs.readFileSync(path.join(FD, 'licenses', f)) });
  for (const n of Object.keys(tpl).sort()) files.push({ name: `2 Titles for Resolve/Design Lab/${n}.setting`, data: tpl[n] });
  files.push({ name: 'Install on Windows.bat', data: bat }, { name: 'Install on Mac.command', data: cmd, mode: 0o100755 }, { name: 'How to install.txt', data: readme });
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'text-style-lab-resolve-pack.zip'), zip(files));
  fs.writeFileSync(path.join(OUT, 'README.txt'), readme);
  console.log('titles', Object.keys(tpl).length, 'files', files.length);
})();
