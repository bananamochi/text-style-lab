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
  await p.click('#tab-text').catch(() => {}); await p.fill('#wT', 'My day at\ndisney world');
  await lab(p, () => { const S = __lab.st; S.acc = 'My day at'; S.accS = 'script'; __lab.sample(S.sample) });
  for (const [look, font] of [['Comic outline', 'Caveat Brush'], ['Heavy rounded', 'Yellowtail'], ['Menu serif', 'Great Vibes']]) {
    await pickLook(p, look); await lab(p, () => { const S = __lab.st; S.acc = 'My day at'; S.accS = 'script'; __lab.sample(S.sample) }); await p.waitForTimeout(200);
    const f = await p.evaluate(() => { const a = document.querySelector('#txt .acc'); return a && a.style.fontFamily.replace(/"/g, '') });
    t.check(f === font, `${look}: script accent in ${font} (got ${f})`);
  }
  for (const look of ['Highlighter', 'Playful pet', 'Comic outline']) {
    await pickLook(p, look); await lab(p, () => { const S = __lab.st; S.acc = 'My day at'; S.accS = 'script'; __lab.sample(S.sample) }); await p.waitForTimeout(200);
    const [ac, tc] = await p.evaluate(() => [getComputedStyle(document.querySelector('#txt .acc')).color, getComputedStyle(document.querySelector('#txt span')).color]);
    const rgb = s => s.match(/\d+/g).map(Number), d = Math.hypot(...rgb(ac).map((v, i) => v - rgb(tc)[i]));
    t.check(d >= 100, `${look}: accent color stands apart from the title (${Math.round(d)})`);
  }
  const accs = await p.$$eval('.lk', bs => bs.map(b => { const a = b.querySelector('.acc'); return a ? a.style.fontFamily + a.style.background : 'none' }));
  t.check(new Set(accs).size >= 3, 'cards show different accent treatments');
  await pickLook(p, 'Serif + script word'); await lab(p, () => { __lab.st.acc = ''; __lab.sample(__lab.st.sample) });
  await p.locator('.ltabs [role=tab]').nth(1).click(); await playheadAt(p, 8); await p.click('#addHere'); await p.waitForTimeout(300);
  t.check(await p.evaluate(() => document.querySelector('#txt span').style.fontFamily) === 'Inter', 'on-screen text avoids a thin display serif');
  // recent styles come up less often
  let moved = 0; for (let i = 0; i < 8; i++) {
    const q = await openApp(t.browser, t.url), before = await lab(q, () => __lab.picks());
    await q.click('#stages [data-s="1"]'); await Promise.all([q.waitForEvent('download'), q.click('#setBtn')]);
    await q.reload(); await q.waitForTimeout(500); if ((await lab(q, () => __lab.picks()))[0] !== before[0]) moved++; await q.context().close();
  }
  t.check(moved >= 6, `a just-downloaded style rarely stays first (${moved}/8 moved)`);
  t.eq(p.errors, [], 'no page errors');
}};
