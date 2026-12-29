/* Guidance while typing: reading time (0.5 s + 1 s per 3 words, at least 1.5 s), the split-line tip, 2-line cards. */
module.exports = { name: 'Reading and line tips', async run(t) {
  const { openApp, lab, openLibrary } = t.L, p = await openApp(t.browser, t.url);
  await t.L.words(p, 'the twenty minute sunday reset routine that changed how my whole week goes');
  await lab(p, () => { __lab.st.nDur = 1.5; __lab.sample(__lab.st.sample) }); await p.waitForTimeout(300);
  t.check(await p.locator('#readTip').isVisible(), 'too-quick tip shows for a trimmed clip');
  t.check(await p.locator('.clip.slow').count() === 1, 'the clip is marked on the timeline');
  await p.click('#readFix'); await p.waitForTimeout(200);
  t.check(!(await p.locator('#readTip').isVisible()), 'one click fixes it');
  const d = (await lab(p, () => __lab.spans()))[0].dur; t.check(d >= .5 + 13 / 3 - .05, `long enough to read (${d} s)`);
  await t.L.words(p, 'My Aldi Shopping Trip Under 100'); await p.waitForTimeout(300);
  t.check(await p.locator('#splitTip').isVisible(), 'split-line tip for a long line');
  await p.click('#splitBtn2'); t.check((await p.inputValue('#wT')).includes('\n'), 'split puts it on 2 lines');
  await t.L.words(p, 'My Aldi Shopping Trip Under 100'); await openLibrary(p); await p.waitForTimeout(300);
  const split = await p.$$eval('.lk', bs => bs.filter(b => b._split && b.getAttribute('aria-pressed') !== 'true').length);
  t.check(split > 0, 'cards show a long title on 2 lines');
  t.eq(p.errors, [], 'no page errors');
}};
