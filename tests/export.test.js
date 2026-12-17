/* Export: each look's three-line title, the list of one video's texts with their settings (DaVinci and Premiere),
   and the pack (fonts and titles) with its installer.
   Quick by default (the first look of each category); --full checks every look. */
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const PACK = path.join(__dirname, '..', 'resolve-presets', 'text-style-lab-resolve-pack.zip');
const FONTDIR = path.join(__dirname, '..', 'fonts');

/* Problems with one title file: it must be valid, name only fonts the pack has (at most 2 families), have Line1 to
   Line3 and Turn, link only to controls that exist, show the Inspector controls, and never use a picture. */
function checkTemplate(src, fonts, { luaParses, has }) {
  const bad = [];
  if (has('lua5.1')) { const ok = luaParses(src); if (ok !== true) return [`not valid: ${ok}`] }
  const used = [...src.matchAll(/Font = Input \{ Value = "([^"]+)", \},\s*Style = Input \{ Value = "([^"]+)", \}/g)].map(m => [m[1], m[2]]);
  if (!used.length) bad.push('names no font');
  for (const [f, s] of used) if (!fonts.some(x => (x.family === f && x.style === s) || (x.legacy[0] === f && x.legacy[1] === s))) bad.push(`no bundled font for "${f}" ${s}`);
  const words = [...src.matchAll(/StyledText = Input \{ Value = "((?:[^"\\]|\\.)*)", \},\s*Font = Input \{ Value = "([^"]+)"/g)].filter(m => m[1].trim());
  if (new Set(words.map(m => m[2])).size > 2) bad.push('uses more than 2 fonts');
  if (/\.png/i.test(src)) bad.push('refers to an image');
  const nodes = new Set([...src.matchAll(/^\t+(\w+) = (?:TextPlus|Merge|Transform) \{/gm)].map(m => m[1]));
  for (const n of ['Line1', 'Line2', 'Line3', 'Turn']) if (!nodes.has(n)) bad.push(`no ${n}`);
  for (const m of src.matchAll(/SourceOp = "(\w+)"/g)) if (!nodes.has(m[1])) bad.push(`control on missing node ${m[1]}`);
  /* Each Text+ links its outline, shadow and box to controls of its own. */
  for (const m of src.matchAll(/^\t{4}(Line\d) = TextPlus \{([\s\S]*?)^\t{4}\},/gm)) {
    const own = new Set([...m[2].matchAll(/^\t+(\w+) = \{ (?:LINKS_Name|LINKID_DataType)/gm)].map(x => x[1]));
    for (const e of m[2].matchAll(/Expression = "([^"]+)"/g)) for (const r of e[1].replace(/Point\(/g, '(').matchAll(/\b([A-Za-z]\w*)\b/g)) if (!own.has(r[1])) bad.push(`${m[1]} links to missing control ${r[1]}`);
  }
  for (const need of ['Line 1', 'Line 2', 'Line 3', 'Line 1 Font', 'Line 1 Color', 'Line 1 Size', 'Line 1 Outline', 'Line 1 Shadow', 'Line 1 Box', 'Line 1 Position', 'Size', 'Position', 'Tilt'])
    if (!src.includes(`Name = "${need}"`)) bad.push(`no "${need}" control`);
  return bad;
}

module.exports = { name: 'Export', async run(t) {
  const { openApp, openLibrary, playheadAt, has, TMP, fontNames, luaParses, readZip } = t.L;
  const fonts = fs.readdirSync(FONTDIR).filter(f => /\.ttf$/i.test(f)).map(f => fontNames(fs.readFileSync(path.join(FONTDIR, f))));
  const p = await openApp(t.browser, t.url);

  /* Every look (or the first of each category) as a title, with an accent line, a subtitle and each accent style. */
  const cats = await p.$$eval('#cat option', os => os.map(o => o.value).filter(Boolean));
  let n = 0; const fails = [];
  for (const c of cats) {
    await p.selectOption('#cat', c); await p.waitForTimeout(300); await openLibrary(p);
    const looks = await p.$$eval('.lk b', bs => bs.map(x => x.textContent));
    for (const name of t.full ? looks : looks.slice(0, 1)) {
      await openLibrary(p); await p.locator('.lk').filter({ hasText: name }).first().click(); await p.waitForTimeout(150);
      await t.L.words(p, 'Sunday reset\nroutine'); await p.fill('#wS', 'my 20 minute plan');
      await p.evaluate(a => { const S = __lab.st; S.accLine = 2; S.accS = a; S.mode = 'two'; __lab.sample(S.sample) }, ['script', 'color', 'hl'][n++ % 3]);
      await p.waitForTimeout(150);
      const src = await p.evaluate(() => __lab.template());
      const bad = checkTemplate(src, fonts, { luaParses, has });
      if (bad.length) fails.push(`${c} / ${name}: ${[...new Set(bad)].slice(0, 4).join('; ')}`);
      const lines = [...src.matchAll(/StyledText = Input \{ Value = "((?:[^"\\]|\\.)*)", \}/g)].map(m => m[1]);
      if (lines.filter(Boolean).length !== 3) fails.push(`${c} / ${name}: words not on three lines (${JSON.stringify(lines)})`);
    }
  }
  t.check(!fails.length, `${n} titles: ${fails.length ? fails.slice(0, 5).join(' | ') : 'valid, with their fonts, lines and controls'}`);

  /* One video: a title and two on-screen texts. Export lists each, in time order, with its time, words and settings:
     the pack title's own Inspector controls for DaVinci, text layer settings for Premiere. No file per video. */
  const q = await openApp(t.browser, t.url);
  await t.L.words(q, 'Sunday reset\nroutine'); await q.evaluate(() => { __lab.st.accLine = 2; __lab.sample(__lab.st.sample) });
  await playheadAt(q, 1); await q.click('#addNote'); await t.L.words(q, 'the step most people skip');
  await playheadAt(q, 3.5); await q.click('#addNote'); await t.L.words(q, 'save this for later'); await q.waitForTimeout(300);
  const spans = (await q.evaluate(() => __lab.spans())).sort((a, b) => a.at - b.at);
  await q.click('#edPick [data-ed="dv"]').catch(() => {}); await q.click('#stages [data-s="1"]'); await q.waitForTimeout(1500);
  let rec = await q.evaluate(() => __lab.recipe());
  t.eq(rec.length, 3, 'three texts in the list');
  t.eq(rec.map(x => [x.at, x.dur]), spans.map(x => [x.at, x.dur]), 'each with its time and length, in time order');
  t.eq(rec[0].words.slice(0, 2).map(w => w.toLowerCase()), ['sunday reset', 'routine'], 'the title keeps Line 1 and its accent line apart');
  t.check(rec.every(x => /^\d\d:\d\d:\d\d:\d\d$/.test(x.start) && /^\d\d:\d\d:\d\d:\d\d$/.test(x.end)), 'times are timecodes');
  const dvNames = rec[0].rows.map(r => r[0]);
  t.check(['Line 1 Font', 'Line 1 Color', 'Line 1 Size', 'Line 1 Position', 'Line 2 Font'].every(n => dvNames.includes(n)), 'DaVinci: settings named as the title\'s Inspector controls');
  const shown = await q.$$eval('#recipe .rc', x => x.length);
  t.eq(shown, 3, 'each text shows on the page');
  await q.click('#edPick [data-ed="pr"]'); await q.waitForTimeout(1500);
  rec = await q.evaluate(() => __lab.recipe());
  const prNames = rec[0].rows.map(r => r[0]);
  t.check(['Font', 'Font size', 'Fill', 'Position'].every(n => prNames.includes(n)) && !prNames.some(n => /^Line \d/.test(n)), 'Premiere: text layer settings instead');
  t.check(await q.$eval('.edR', e => e.classList.contains('hidden')), 'Premiere hides the DaVinci-only steps');
  t.check(!(await q.$('#setBtn')) && !(await q.$('#conBtn')), 'no texts file and no script to run');
  await q.click('#edPick [data-ed="dv"]'); await q.waitForTimeout(300);

  /* The Resolve pack: up to date with the app, every look in it, and the Mac installer puts it where Resolve looks. */
  if (!fs.existsSync(PACK)) { t.check(false, 'the Resolve pack exists (node tools/make-resolve-pack.js)'); return }
  const z = readZip(PACK), names = Object.keys(z);
  t.check(!names.some(x => x.startsWith('3 Script')), 'the pack has no script');
  const tpls = names.filter(x => x.startsWith('2 Titles for Resolve/Text style lab/') && x.endsWith('.setting'));
  const packFonts = names.filter(x => x.startsWith('1 Fonts/') && /\.ttf$/i.test(x)).map(x => fontNames(z[x].data));
  const pf = []; for (const x of tpls) { const b = checkTemplate(z[x].data.toString(), packFonts, { luaParses, has }); if (b.length) pf.push(`${x}: ${b[0]}`) }
  t.check(!pf.length, `${tpls.length} pack titles: ${pf.length ? pf.slice(0, 4).join(' | ') : 'valid, with their fonts'}`);
  const all = new Set(tpls.map(x => path.basename(x, '.setting')));
  t.check(rec.every(x => all.has(x.look)), 'the pack has a title for every look the list names');
  const lookNames = await p.evaluate(() => [...new Set(Object.keys(LOOKS).flatMap(c => [...LOOKS[c], ...((window.MORE || {})[c] || [])].map(l => l.name.replace(/\+/g, 'and'))))]);
  const miss = lookNames.filter(x => !all.has(x));
  t.check(!miss.length, `every look is in the pack${miss.length ? ' (missing ' + miss.slice(0, 5).join(', ') + ')' : ''}`);
  for (const need of ['Install on Windows.bat', 'Install on Mac.command', 'How to install.txt']) t.check(!!z[need], `the pack has ${need}`);
  const bat = z['Install on Windows.bat']?.data.toString('latin1') || '';
  t.check(bat.includes('\r\n') && !/[^\r]\n/.test(bat), 'the Windows installer has Windows line endings');
  t.check(!!((z['Install on Mac.command']?.mode || 0) & 0o111), 'the Mac installer is executable');
  if (process.platform !== 'win32') {
    const dir = path.join(TMP, 'unzip'), h = path.join(TMP, 'home'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(h, { recursive: true });
    for (const [nm, e] of Object.entries(z)) { const f = path.join(dir, nm); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, e.data) }
    const r = spawnSync('bash', [path.join(dir, 'Install on Mac.command')], { env: { ...process.env, HOME: h }, input: '\n', cwd: dir, timeout: 20000 });
    const R = path.join(h, 'Library/Application Support/Blackmagic Design/DaVinci Resolve');
    const count = (d, ext) => fs.existsSync(d) ? fs.readdirSync(d, { recursive: true }).filter(f => String(f).endsWith(ext)).length : 0;
    t.check(count(path.join(h, 'Library/Fonts'), '.ttf') > 0, `Mac installer adds the fonts${r.status ? ' (exit ' + r.status + ')' : ''}`);
    t.eq(count(path.join(R, 'Fusion/Templates/Edit/Titles/Text style lab'), '.setting'), tpls.length, 'Mac installer adds every title');
  }
  t.eq([...p.errors, ...q.errors], [], 'no page errors');
}};
