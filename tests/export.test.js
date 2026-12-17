/* Export to DaVinci Resolve: each look's three-line title, the texts file for one video, the fill script run in a
   stand-in Resolve (markers first, then filling the titles dropped on them), and the Resolve pack with its installer.
   Quick by default (the first look of each category); --full checks every look. */
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const FIX = path.join(__dirname, 'fixtures', 'resolve-mock.lua');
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

/* The texts file as data, read by Lua as the fill script reads it. */
function readData(src) {
  const r = spawnSync('lua5.1', ['-e', `local f = loadstring("return " .. io.read("*a")) setfenv(f, {}) local d = f()
    local function j(v) if type(v) == "table" then local a, isArr = {}, #v > 0 for k, x in pairs(v) do a[#a + 1] = isArr and j(x) or string.format("%q:%s", k, j(x)) end return isArr and "[" .. table.concat(a, ",") .. "]" or "{" .. table.concat(a, ",") .. "}" elseif type(v) == "string" then return string.format("%q", v):gsub("\\\\\\n", "\\\\n") else return tostring(v) end end
    print(j(d))`], { input: src });
  if (r.status) throw new Error(r.stderr.toString());
  return JSON.parse(r.stdout.toString());
}

module.exports = { name: 'Export', async run(t) {
  const { openApp, openLibrary, playheadAt, download, has, TMP, fontNames, luaParses, readZip } = t.L;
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

  /* One video: a title and two on-screen texts. The texts file has each, in time order, with its lines. */
  const q = await openApp(t.browser, t.url);
  await t.L.words(q, 'Sunday reset\nroutine'); await q.evaluate(() => { __lab.st.accLine = 2; __lab.sample(__lab.st.sample) });
  await playheadAt(q, 1); await q.click('#addNote'); await t.L.words(q, 'the step most people skip');
  await playheadAt(q, 3.5); await q.click('#addNote'); await t.L.words(q, 'save this for later'); await q.waitForTimeout(300);
  const spans = (await q.evaluate(() => __lab.spans())).sort((a, b) => a.at - b.at);
  const file = await download(q);
  t.check(file.endsWith('Text style lab texts.txt'), 'the texts file has the name the script looks for');
  const src = fs.readFileSync(file, 'utf8');
  if (!has('lua5.1')) { t.log('lua5.1 missing: texts file and fill script not run'); return }
  let data = null;
  try { data = readData(src) } catch (e) { t.check(false, 'texts file reads as Lua data: ' + e.message) }
  if (data) {
    t.eq(data.texts.length, 3, 'three texts in the file');
    t.eq(data.texts.map(x => [x.at, x.dur, x.v]), spans.map(x => [x.at, x.dur, x.v]), 'each with its time, length and track');
    const words = data.texts.map(x => x.lines.map(L => L.text.replace(/\n/g, ' ').toLowerCase()).join(' / '));
    t.eq(words[0].split(' / ').slice(0, 2), ['sunday reset', 'routine'], 'the title keeps Line 1 and its accent line apart');
    t.check(data.texts[0].lines[1].font !== data.texts[0].lines[0].font || JSON.stringify(data.texts[0].lines[1].color) !== JSON.stringify(data.texts[0].lines[0].color), 'the accent line has its own style');
    t.check(data.texts.every(x => x.lines.length >= 1 && x.lines.length <= 3 && x.lines.every(L => L.size > 0 && L.x > 0 && L.x < 1 && L.y > 0 && L.y < 1)), 'every line has a size and a place on the frame');
    t.check(!/\.png/i.test(src), 'the file names no picture');
  }

  /* The fill script in a stand-in Resolve, as a creator runs it: markers, then titles dropped on them, then filled. */
  const home = path.join(TMP, 'fillhome'); fs.rmSync(home, { recursive: true, force: true }); fs.mkdirSync(path.join(home, 'Downloads'), { recursive: true });
  fs.writeFileSync(path.join(home, 'Downloads', 'Text style lab texts.txt'), '{ texts = {} }');
  fs.copyFileSync(file, path.join(home, 'Downloads', 'Text style lab texts (1).txt'));
  const later = new Date(Date.now() + 5000); fs.utimesSync(path.join(home, 'Downloads', 'Text style lab texts (1).txt'), later, later);
  const lf = path.join(TMP, 'fill.lua'); fs.writeFileSync(lf, await q.evaluate(() => __lab.lua()));
  const run = spawnSync('lua5.1', [FIX, lf, home]), o = run.stdout.toString();
  t.check(run.status === 0, `the fill script runs${run.status ? ': ' + run.stderr.toString().slice(0, 300) : ''}`);
  const marks = o.split('\n').filter(l => l.startsWith('marker|')).map(l => l.split('|')).sort((a, b) => a[1] - b[1]);
  t.eq(marks.map(m => [+m[1], +m[4]]), spans.map(x => [Math.round(x.at * 30), Math.round(x.dur * 30)]), 'run 1: a marker at each text, as long as it shows (from the newest texts file)');
  if (data) t.eq(marks.map(m => m[3]), data.texts.map(x => `${x.n} ${x.look}`), 'each marker is named for its look');
  t.eq(marks.map(m => m[2]), ['Blue', 'Green', 'Green'], 'titles and on-screen texts have their own marker colors');
  const sets = o.split('\n').filter(l => l.startsWith('set|')).map(l => l.split('|'));
  const got = (item, tool, key) => (sets.filter(s => s[1] === String(item) && s[2] === tool && s[3] === key).pop() || [])[4];
  if (data) {
    data.texts.forEach((x, i) => {
      const L = x.lines[0];
      t.eq([got(i + 1, 'Line1', 'StyledText'), got(i + 1, 'Line1', 'Font'), got(i + 1, 'Line1', 'Size')], [L.text.replace(/\n/g, '\\n'), L.font, String(L.size)], `run 2: title ${i + 1} gets its words, font and size`);
    });
    const L2 = data.texts[0].lines[1];
    t.eq([got(1, 'Line2', 'StyledText'), got(1, 'Line2', 'Red1'), got(1, 'Line2', 'BoxOn'), got(1, 'Line2', 'OutlineOn')], [L2.text.replace(/\n/g, '\\n'), String(L2.color[0]), String(L2.box.on), String(L2.outline.on)], 'the accent line gets its color and effects');
    t.eq(got(2, 'Line3', 'StyledText'), '', 'unused lines are emptied');
    t.eq(got(1, 'Turn', 'Angle'), String(data.texts[0].angle), 'the tilt is set');
  }
  t.check(/reading .*Text style lab texts \(1\)\.txt/.test(o), 'with no io library, it finds and reads the newest texts file through Resolve\'s own bmd functions');
  {const empty = path.join(TMP, 'emptyhome'); fs.mkdirSync(path.join(empty, 'Downloads'), { recursive: true });
   const e = spawnSync('lua5.1', [FIX, lf, empty]).stdout.toString();
   t.check(/marker\|60\|Red\|Text style lab: see note\|1\|Couldn't find/.test(e), 'with no texts file, it says so in a red marker at the playhead (the Console may not show it)')}
  /* Resolve 21 free on Windows has neither io nor bmd.readfile: the red marker points to the Console line, which works. */
  {const nr = spawnSync('lua5.1', [FIX, lf, home, 'mac', '', 'noread']).stdout.toString();
   t.check(/marker\|60\|Red\|Text style lab: see note\|1\|Resolve won't let this script open/.test(nr) && /Copy for the Console/.test(nr), 'with no way to open files, a red marker says to use Copy for the Console')
   const cl = path.join(TMP, 'console.txt'); fs.writeFileSync(cl, await q.evaluate(() => __lab.consoleLine()));
   const cr = spawnSync('lua5.1', [FIX, cl, path.join(TMP, 'emptyhome'), 'mac', '', 'console']), co = cr.stdout.toString();
   const cm = co.split('\n').filter(l => l.startsWith('marker|')).map(l => l.split('|')).sort((a, b) => a[1] - b[1]);
   t.check(cr.status === 0 && /Filled 3 of 3/.test(co) && cm.length === marks.length && co.split('\n').filter(l => l.startsWith('set|')).join('\n') === sets.map(s => s.join('|')).join('\n'), `the one-line Console paste (${(fs.statSync(cl).size / 1024).toFixed(0)} KB, no files) adds the same markers and fills the same as the texts file${cr.status ? ': ' + cr.stderr.toString().slice(0, 300) : ''}`)}
  t.check(/Filled 3 of 3/.test(o), 'the script reports every text filled (in the Console, with no window, which the free version refuses)');
  t.check(/Still to place: .* at 0:01\.0/.test(o), 'run 1 lists the texts to place, with times to a tenth of a second');
  t.check(/trim to/.test(o), 'and says which titles to trim to their marker');

  /* The Resolve pack: up to date with the app, every look in it, and the Mac installer puts it where Resolve looks. */
  if (!fs.existsSync(PACK)) { t.check(false, 'the Resolve pack exists (node tools/make-resolve-pack.js)'); return }
  const z = readZip(PACK), names = Object.keys(z);
  t.check(z['3 Script for Resolve/Text style lab - fill titles.lua']?.data.toString() === await q.evaluate(() => __lab.lua()), 'the pack has the current fill script (else run node tools/make-resolve-pack.js)');
  const tpls = names.filter(x => x.startsWith('2 Titles for Resolve/Text style lab/') && x.endsWith('.setting'));
  const packFonts = names.filter(x => x.startsWith('1 Fonts/') && /\.ttf$/i.test(x)).map(x => fontNames(z[x].data));
  const pf = []; for (const x of tpls) { const b = checkTemplate(z[x].data.toString(), packFonts, { luaParses, has }); if (b.length) pf.push(`${x}: ${b[0]}`) }
  t.check(!pf.length, `${tpls.length} pack titles: ${pf.length ? pf.slice(0, 4).join(' | ') : 'valid, with their fonts'}`);
  const all = new Set(tpls.map(x => path.basename(x, '.setting')));
  if (data) t.check(data.texts.every(x => all.has(x.look)), 'the pack has a title for every look the markers name');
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
    t.eq(count(path.join(R, 'Fusion/Scripts/Utility'), '.lua'), 1, 'Mac installer adds the script');
  }
  t.eq([...p.errors, ...q.errors], [], 'no page errors');
}};
