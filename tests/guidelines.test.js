/* Text guidelines (Creator-Quality Content 3.3) on every exported look and on-screen text style:
   only the approved fonts; one type family per look (contrast comes from weight, slant, case, yellow or a highlight);
   white, yellow and ink only, with no gray backing; script and monospace only on short lines; every approved font used;
   centered on the frame and inside the safe zone. */
const APPROVED = ['DM Sans', 'Manrope', 'Albert Sans', 'Poppins', 'Quicksand', 'Outfit', 'Oswald', 'Smooch Sans', 'Alumni Sans',
  'Crimson Text', 'Merriweather', 'Balthazar', 'Slabo 27px', 'Ultra', 'Kalam', 'Pangolin', 'Knewave', 'Pacifico', 'Parisienne', 'Lobster', 'Kode Mono', 'VT323'];
const SCRIPT = ['Pacifico', 'Parisienne', 'Lobster'], MONO = ['Kode Mono', 'VT323'];
const PALETTE = ['rgb(255, 255, 255)', 'rgb(255, 216, 77)', 'rgb(29, 25, 21)'];
module.exports = { name: 'Text guidelines', async run(t) {
  const { openApp, openLibrary } = t.L, p = await openApp(t.browser, t.url), bad = [], used = new Set(), seen = {};
  const read = () => p.evaluate(() => {
    const fam = s => s.fontFamily.replace(/"/g, '').split(',')[0].trim();
    const K = 1080 / document.getElementById('layer').getBoundingClientRect().width, L0 = document.getElementById('layer').getBoundingClientRect().left;
    return [...document.querySelectorAll('#txt span')].filter(s => s._role).map(s => { const R = s.getBoundingClientRect();
      const cs = getComputedStyle(s), a = s.querySelector('.acc'), ac = a && getComputedStyle(a), ln = s.querySelector('.ln'), lc = ln && getComputedStyle(ln);
      return { cx: ((R.left + R.right) / 2 - L0) * K, x0: (R.left - L0) * K, x1: (R.right - L0) * K, role: s._role, text: s._text || s.textContent, font: fam(cs), px: parseFloat(cs.fontSize), caps: cs.textTransform === 'uppercase' || (/[A-Z]/.test(s._text || s.textContent) && !/[a-z]/.test(s._text || s.textContent)), cap: parseFloat(cs.fontSize) * ((window.CAPS || {})[fam(cs)] || .7), box: !!s._spec.box, color: cs.color,
        bg: [cs.backgroundColor, lc && lc.backgroundColor].filter(c => c && c !== 'rgba(0, 0, 0, 0)'),
        acc: a ? { font: fam(ac), color: ac.color, bg: ac.backgroundColor } : null };
    });
  });
  const audit = (nm, L) => {
    const fams = new Set();
    for (const l of L) {
      fams.add(l.font); used.add(l.font); if (l.acc) { fams.add(l.acc.font); used.add(l.acc.font) }
      for (const f of [l.font, l.acc && l.acc.font].filter(Boolean)) if (!APPROVED.includes(f)) bad.push(`${nm}: ${f} is not an approved font`);
      for (const c of [l.color, l.acc && l.acc.color].filter(Boolean)) if (!PALETTE.includes(c)) bad.push(`${nm}: color ${c} is outside white, yellow and ink`);
      for (const c of [...l.bg, l.acc && l.acc.bg].filter(c => c && c !== 'rgba(0, 0, 0, 0)')) if (!PALETTE.includes(c)) bad.push(`${nm}: backing ${c} is not white, yellow or ink`);
      if (l.x0 < 48 || l.x1 > 893) bad.push(`${nm}: the ${l.role.toLowerCase()} leaves the safe zone (x ${Math.round(l.x0)}-${Math.round(l.x1)})`);
      const words = l.text.trim().split(/\s+/).length;
      if (SCRIPT.includes(l.font) && words > 6) bad.push(`${nm}: script on a ${words}-word line`);
      if (MONO.includes(l.font) && words > 4) bad.push(`${nm}: monospace on a ${words}-word line`);
    }
    const bx = (Math.min(...L.map(l => l.x0)) + Math.max(...L.map(l => l.x1))) / 2;
    if (Math.abs(bx - 540) > 6) bad.push(`${nm}: the text block is not centered on the frame (x ${Math.round(bx)})`);
    if (fams.size > 1) bad.push(`${nm}: ${fams.size} font families (${[...fams].join(', ')}); v4 asks for one type family`);
  };
  const cats = await p.$$eval('#cat option', os => os.map(o => o.value).filter(Boolean));
  for (const c of cats) {
    await p.selectOption('#cat', c); await p.waitForTimeout(300); await openLibrary(p);
    const n = await p.locator('.lk').count();
    for (let i = 0; i < n; i++) {
      await p.locator('.lk').nth(i).click(); await p.waitForTimeout(200);
      const nm = await p.evaluate(() => __lab.tplName()); if (seen[nm]) continue; seen[nm] = 1; audit(nm, await read());
    }
  }
  await p.click('#addNote'); await p.waitForTimeout(500);
  await p.evaluate(() => { __lab.st.noteFont = { font: 'Poppins', w: 500, i: 0 }; __lab.sample(__lab.st.sample) }); await openLibrary(p);
  const nn = await p.locator('.lk').count();
  for (let i = 0; i < nn; i++) { await p.locator('.lk').nth(i).click(); await p.waitForTimeout(200); const nm = await p.evaluate(() => __lab.tplName()); if (!seen[nm]) { seen[nm] = 1; audit(nm, await read()) } }
  t.check(Object.keys(seen).length === 28, `all 28 looks checked (${Object.keys(seen).length})`);
  t.check(!bad.length, `every look follows the text guidelines${bad.length ? ': ' + bad.join('; ') : ''}`);
  const unused = APPROVED.filter(f => !used.has(f));
  t.check(!unused.length, `every approved font is used${unused.length ? ' (unused: ' + unused.join(', ') + ')' : ''}`);
  const twice = await p.evaluate(() => Object.keys(SIMPLE).filter(c => new Set(SIMPLE[c].map(r => r.title.font)).size !== 6));
  t.check(!twice.length, `each category recommends 6 looks in 6 fonts${twice.length ? ' (not: ' + twice.join(', ') + ')' : ''}`);
  t.eq(p.errors, [], 'no page errors');
}};
