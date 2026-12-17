/* Export to DaVinci Resolve: the zip, the titles, the fonts they name, the installers and the placement script.
   Quick by default (the first look of each category); --full exports every look. */
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const FIX = path.join(__dirname, 'fixtures', 'resolve-mock.lua');

function checkZip(t, file, label, { multi = false } = {}) {
  const { readZip, fontNames, luaParses, has } = t.L; let z;
  try { z = readZip(file) } catch (e) { t.check(false, `${label}: zip opens (${e.message})`); return null }
  const names = Object.keys(z), bad = [];
  for (const need of ['Install on Windows.bat', 'Install on Mac.command', 'How to install.txt']) if (!z[need]) bad.push('missing ' + need);
  const bat = z['Install on Windows.bat']?.data.toString('latin1') || '';
  if (!bat.includes('\r\n') || /[^\r]\n/.test(bat)) bad.push('Windows installer is not CRLF');
  if (!((z['Install on Mac.command']?.mode || 0) & 0o111)) bad.push('Mac installer is not executable');
  const lua = names.find(n => n.startsWith('3 Script for Resolve/') && n.endsWith('.lua'));
  if (!lua) bad.push('no placement script');
  const fonts = names.filter(n => n.startsWith('1 Fonts/') && /\.(ttf|otf)$/i.test(n)).map(n => ({ n, ...fontNames(z[n].data) }));
  const sets = names.filter(n => n.startsWith('2 Titles for Resolve/') && n.endsWith('.setting'));
  if (!sets.length) bad.push('no titles');
  for (const s of sets) {
    const src = z[s].data.toString('utf8');
    if (has('lua5.1')) { const ok = luaParses(src); if (ok !== true) bad.push(`${s} is not valid: ${ok}`) }
    const used = [...src.matchAll(/Font = Input \{ Value = "([^"]+)", \},\s*Style = Input \{ Value = "([^"]+)", \}/g)].map(m => [m[1], m[2]])
      /* Accent fonts set by character styling: { 100, first, last, String = font } then { 109, ..., String = style }. */
      .concat([...src.matchAll(/\{ 100, \d+, \d+, String = "([^"]+)" \},\s*\{ 109, \d+, \d+, String = "([^"]+)" \}/g)].map(m => [m[1], m[2]]));
    if (!used.length) bad.push(`${s} names no font`);
    const fams = new Set(used.map(u => u[0])); if (fams.size > 2) bad.push(`${s} uses ${fams.size} fonts`);
    for (const [f, st] of used) if (!fonts.some(x => (x.family === f && x.style === st) || (x.legacy[0] === f && x.legacy[1] === st))) bad.push(`${s}: no bundled font for "${f}" ${st}`);
    if (/\.png/i.test(src)) bad.push(`${s} refers to an image`);
    /* Inspector controls and the links between texts point at nodes that exist. */
    const nodes = new Set([...src.matchAll(/^\t+(\w+) = (?:TextPlus|Merge|Transform|StyledTextCLS) \{/gm)].map(m => m[1]));
    const own = new Set([...src.matchAll(/^\t+(\w+) = \{ (?:LINKS_Name|LINKID_DataType)/gm)].map(m => m[1]));
    for (const m of src.matchAll(/SourceOp = "(\w+)"/g)) if (!nodes.has(m[1])) bad.push(`${s}: control on missing node ${m[1]}`);
    for (const m of src.matchAll(/Expression = "([^"]+)"/g)) for (const r of m[1].replace(/Point\(/g, '(').matchAll(/\b([A-Za-z]\w*)\b/g)) if (!own.has(r[1])) bad.push(`${s}: link to missing control ${r[1]}`);
    /* One editable text: the words sit in a character-styling node, so they can be retyped and keep their accent. */
    if (!/TitleWords = StyledTextCLS/.test(src)) bad.push(`${s}: words not editable as one text`);
    for (const need of ['"Size"', '"Color"', '"Font"', '"Outline"', '"Shadow"', '"Position"', '"Tilt"']) if (!src.includes(`Name = ${need}`)) bad.push(`${s}: no ${need} control`);
  }
  if (multi) {
    const e = z['4 Timeline markers.edl']?.data.toString() || '';
    if (!e.startsWith('TITLE:')) bad.push('markers file missing or has no header');
    if (!/^\d{3}\s+\S+\s+V\s+C\s+\d\d:\d\d:\d\d:\d\d \d\d:\d\d:\d\d:\d\d \d\d:\d\d:\d\d:\d\d \d\d:\d\d:\d\d:\d\d/m.test(e)) bad.push('markers file has no events');
    if (/\.png/i.test(e)) bad.push('markers file lists an image');
  }
  t.check(!bad.length, `${label}: ${bad.length ? [...new Set(bad)].slice(0, 6).join('; ') : 'zip, titles, fonts and installers are right'}`);
  return { z, lua, sets };
}

module.exports = { name: 'Export', async run(t) {
  const { openApp, openLibrary, playheadAt, download, has, TMP } = t.L;
  const p = await openApp(t.browser, t.url);
  const cats = await p.$$eval('#cat option', os => os.map(o => o.value).filter(Boolean));
  let n = 0;
  for (const c of cats) {
    await p.selectOption('#cat', c); await p.waitForTimeout(300); await openLibrary(p);
    const looks = await p.$$eval('.lk b', bs => bs.map(x => x.textContent));
    for (const name of t.full ? looks : looks.slice(0, 1)) {
      await openLibrary(p); await p.locator('.lk').filter({ hasText: name }).first().click(); await p.waitForTimeout(150);
      await p.click('#tab-text').catch(() => {}); await p.fill('#wT', 'Sunday reset\nroutine'); await p.fill('#wS', 'my 20 minute plan');
      await p.evaluate(a => { const S = __lab.st; S.acc = 'reset'; S.accS = a; S.mode = 'two'; __lab.sample(S.sample) }, ['script', 'color', 'hl'][n++ % 3]);
      await p.waitForTimeout(150);
      checkZip(t, await download(p), `${c} / ${name}`);
    }
  }
  t.log(`${n} single-title exports checked`);

  /* A title and two on-screen texts: three titles, markers, and the script places each on its track and time. */
  const q = await openApp(t.browser, t.url);
  await q.fill('#wT', 'Sunday reset\nroutine');
  await playheadAt(q, 1); await q.click('#addNote'); await q.fill('#wT', 'the step most people skip');
  await playheadAt(q, 3.5); await q.click('#addNote'); await q.fill('#wT', 'save this for later'); await q.waitForTimeout(300);
  const spans = await q.evaluate(() => __lab.spans());
  const r = checkZip(t, await download(q), 'Title and two on-screen texts', { multi: true });
  if (r) {
    t.eq(r.sets.length, 3, 'three titles in the zip');
    if (has('lua5.1')) {
      const lf = path.join(TMP, 'place.lua'); fs.writeFileSync(lf, r.z[r.lua].data);
      const o = spawnSync('lua5.1', [FIX, lf]).stdout.toString();
      const items = o.split('\n').filter(l => l.startsWith('item|')).map(l => { const [, nm, s, e, v] = l.split('|'); return { nm, s: +s, e: +e, v } });
      t.eq(items.length, 3, 'the script places three titles');
      const want = spans.map(x => `${Math.round(x.at * 30)}-${Math.round((x.at + x.dur) * 30)} V${x.v}`).sort();
      t.eq(items.map(i => `${i.s - 108000}-${i.e - 108000} ${i.v}`).sort(), want, 'each at its time, length and track');
      t.check(!/lock after V\d=true/.test(o), 'track locks are put back');
    }
  }

  /* The Mac installer, run with a stand-in home folder, puts everything where Resolve looks. */
  if (r && process.platform !== 'win32') {
    const dir = path.join(TMP, 'unzip'), home = path.join(TMP, 'home'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(home, { recursive: true });
    for (const [nm, e] of Object.entries(r.z)) { const f = path.join(dir, nm); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, e.data) }
    const run = spawnSync('bash', [path.join(dir, 'Install on Mac.command')], { env: { ...process.env, HOME: home }, input: '\n', cwd: dir, timeout: 20000 });
    const R = path.join(home, 'Library/Application Support/Blackmagic Design/DaVinci Resolve');
    const count = (d, ext) => fs.existsSync(d) ? fs.readdirSync(d, { recursive: true }).filter(f => String(f).endsWith(ext)).length : 0;
    t.check(count(path.join(home, 'Library/Fonts'), 'f') > 0, `Mac installer adds the fonts${run.status ? ' (exit ' + run.status + ')' : ''}`);
    t.eq(count(path.join(R, 'Fusion/Templates/Edit/Titles'), '.setting'), 3, 'Mac installer adds the three titles');
    t.eq(count(path.join(R, 'Fusion/Scripts/Utility'), '.lua'), 1, 'Mac installer adds the script');
  }
  t.eq([...p.errors, ...q.errors], [], 'no page errors');
}};
