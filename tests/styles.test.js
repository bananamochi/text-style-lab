/* The style cards: 4 drawn per video, stable on reload, distinct fonts, each card keeps its own accent, recent styles less often,
   script accents matched to the title font, the accent never matching the title color, on-screen text font. */
module.exports = { name: 'Style cards and accents', async run(t) {
  const { openApp, lab, pickLook, playheadAt } = t.L, p = await openApp(t.browser, t.url);
  const cards = () => p.$$eval('#looks .lk b', b => b.map(x => x.textContent));
  const a = await cards(); t.check(a.length === 4, '4 cards');
  await p.reload(); await p.waitForTimeout(1000); t.eq(await cards(), a, 'same cards after reload');
  const firsts = new Set(); for (let i = 0; i < 12; i++) { await lab(p, () => sessionStorage.clear()); await p.reload(); await p.waitForTimeout(500); firsts.add((await cards())[0]) }
  t.check(firsts.size >= 3, `first card varies (${firsts.size} different in 12 sessions)`);
  const fonts = await lab(p, () => { const o = [], c0 = __lab.st.cat; for (const c of Object.keys(window.LOOKS)) { __lab.st.cat = c; o.push(__lab.picks().length) } __lab.st.cat = c0; return o });
  t.check(fonts.every(n => n === 4), 'every category draws 4');
  await p.click('#tab-text').catch(() => {}); await t.L.words(p, 'My day at\ndisney world');
  await lab(p, () => { const S = __lab.st; S.accLine = 1; S.accS = 'script'; __lab.sample(S.sample) });
  for (const [look, font] of [['Comic outline', 'Caveat Brush'], ['Heavy rounded', 'Yellowtail'], ['Menu serif', 'Great Vibes']]) {
    await pickLook(p, look); await lab(p, () => { const S = __lab.st; S.accLine = 1; S.accS = 'script'; __lab.sample(S.sample) }); await p.waitForTimeout(200);
    const f = await p.evaluate(() => { const a = document.querySelector('#txt .acc'); return a && a.style.fontFamily.replace(/"/g, '') });
    t.check(f === font, `${look}: script accent in ${font} (got ${f})`);
  }
  for (const look of ['Highlighter', 'Playful pet', 'Comic outline']) {
    await pickLook(p, look); await lab(p, () => { const S = __lab.st; S.accLine = 1; S.accS = 'script'; __lab.sample(S.sample) }); await p.waitForTimeout(200);
    const [ac, tc] = await p.evaluate(() => [getComputedStyle(document.querySelector('#txt .acc')).color, getComputedStyle(document.querySelector('#txt span')).color]);
    const rgb = s => s.match(/\d+/g).map(Number), d = Math.hypot(...rgb(ac).map((v, i) => v - rgb(tc)[i]));
    t.check(d >= 100, `${look}: accent color stands apart from the title (${Math.round(d)})`);
  }
  const accs = await p.$$eval('.lk', bs => bs.map(b => { const a = b.querySelector('.acc'); return a ? a.style.fontFamily + a.style.background : 'none' }));
  t.check(new Set(accs).size >= 3, 'cards show different accent treatments');
  await pickLook(p, 'Serif + script word'); await lab(p, () => { __lab.st.accLine = 0; __lab.sample(__lab.st.sample) });
  await p.locator('.ltabs [role=tab]').nth(1).click(); await playheadAt(p, 8); await p.click('#addHere'); await p.waitForTimeout(300);
  t.check(await p.evaluate(() => document.querySelector('#txt span').style.fontFamily) === 'Inter', 'on-screen text avoids a thin display serif');
  // recent styles come up less often
  let moved = 0; for (let i = 0; i < 16; i++) {
    const q = await openApp(t.browser, t.url), before = await lab(q, () => __lab.picks());
    await q.click('#stages [data-s="1"]'); await Promise.all([q.waitForEvent('download'), q.click('#setBtn')]);
    await q.reload(); await q.waitForTimeout(500); if ((await lab(q, () => __lab.picks()))[0] !== before[0]) moved++; await q.context().close();
  }
  t.check(moved >= 10, `a just-downloaded style rarely stays first (${moved}/16 moved; about 9 in 10 do)`);
  /* Design audit rules, on every look (the library too), on its own words and on long ones:
     lines never touch, the subtext sits apart from the title, an accent reads on light footage, and a look's own
     words never show a warning. */
  const r = await openApp(t.browser, t.url), bad = { touch: [], gap: [], light: [], warn: [] }, seen = {};
  const ratio = (a, b) => { const L = c => { const v = c.match(/\d+/g).slice(0, 3).map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4 }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2] }; const x = L(a), y = L(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) };
  const audit = async (nm, tag) => {
    const ink = await r.evaluate(() => __lab.ink());
    for (const sp of ink) if (!sp.box) for (let i = 1; i < sp.lines.length; i++) if (sp.lines[i][0] - sp.lines[i - 1][1] < sp.px * .04) bad.touch.push(`${nm} ${tag}`);
    for (let i = 1; i < ink.length; i++) { if (ink[i].box || ink[i - 1].box) continue; const sub = ink.find(x => x.role === 'Subtext'); const g = ink[i].lines[0][0] - ink[i - 1].lines.at(-1)[1]; if (sub && g < sub.px * .26) bad.gap.push(`${nm} ${tag} (${Math.round(g)})`) }
  };
  const cats = await r.$$eval('#cat option', os => os.map(o => o.value).filter(Boolean));
  for (const c of cats) {
    await r.selectOption('#cat', c); await r.waitForTimeout(300); await t.L.openLibrary(r);
    const n = await r.locator('.lk').count();
    for (let i = 0; i < n; i++) {
      const nm = await r.locator('.lk b').nth(i).textContent(); if (seen[nm]) continue; seen[nm] = 1;
      await r.locator('.lk').nth(i).click(); await r.waitForTimeout(200);
      await audit(nm, 'own words');
      const w = await r.evaluate(() => __lab.checks().filter(x => x.trim())); if (w.length) bad.warn.push(`${nm}: ${w[0].slice(0, 40)}`);
      const lt = await r.evaluate(() => { const S = __lab.st; S.sample = 'light'; S.kind = 'light'; __lab.sample('light'); const a = document.querySelector('#txt .acc'); if (!a || getComputedStyle(a).backgroundImage !== 'none') return null; const bg = (window.SCENES[S.cat] || window.SCENES.food).light.bg; return [getComputedStyle(a).color, bg.map(h => 'rgb(' + [1, 3, 5].map(j => parseInt(h.slice(j, j + 2), 16)).join(',') + ')')] });
      if (lt && lt[1].some(b => ratio(lt[0], b) < 3)) bad.light.push(`${nm} (${lt[0]})`);
      await r.evaluate(() => { const S = __lab.st; S.sample = 'dark'; S.kind = 'auto'; __lab.sample('dark') });
      await t.L.words(r, 'My honest review of\nthe viral pasta bake'); if (await r.locator('#wS').isVisible()) await r.fill('#wS', 'after cooking it every night for a week');
      await r.evaluate(() => { __lab.st.accLine = 2; __lab.sample(__lab.st.sample) }); await r.waitForTimeout(150);
      await audit(nm, 'long words');
      await t.L.words(r, ''); if (await r.locator('#wS').isVisible()) await r.fill('#wS', ''); await r.evaluate(() => { __lab.st.accLine = undefined; __lab.sample(__lab.st.sample) });
    }
  }
  t.check(!bad.touch.length, `lines of a text never touch (${Object.keys(seen).length} looks)${bad.touch.length ? ': ' + bad.touch.slice(0, 4).join(', ') : ''}`);
  t.check(!bad.gap.length, `the subtext sits apart from the title${bad.gap.length ? ': ' + bad.gap.slice(0, 4).join(', ') : ''}`);
  t.check(!bad.light.length, `accents read on light footage${bad.light.length ? ': ' + bad.light.slice(0, 4).join(', ') : ''}`);
  t.check(!bad.warn.length, `a look's own words show no warning${bad.warn.length ? ': ' + bad.warn.slice(0, 4).join(', ') : ''}`);
  t.eq([...p.errors, ...r.errors], [], 'no page errors');
}};
