/* The timeline: two text tracks over the video, texts never overlap, adding finds free space, lengths stop at the next text. */
module.exports = { name: 'Timeline', async run(t) {
  const { openApp, playheadAt, lab } = t.L, p = await openApp(t.browser, t.url);
  const spans = () => lab(p, () => __lab.spans());
  const overlap = async () => { const a = await spans(); return a.some(x => a.some(y => x !== y && x.v === y.v && x.at < y.at && y.at < x.at + x.dur - .01)) };
  t.eq(await p.$$eval('#heads span', s => s.map(x => x.textContent)), ['V3', 'V2', 'V1'], 'track heads');
  await playheadAt(p, 1); await p.click('#addNote'); let s = await spans();
  t.check(s[1] && s[1].v === 3, 'adding inside the title goes to V3');
  await playheadAt(p, 1.5); await p.click('#addNote'); s = await spans();
  t.check(s[2] && s[2].v === 2 && s[2].at >= 3 - .01, 'with V2 and V3 busy, it goes right after the clip');
  t.check(!(await overlap()), 'no overlap after adding');
  const id = await p.locator('#trks .trk[data-v="3"] .clip').first().getAttribute('data-id'), c = p.locator(`#trks .clip[data-id="${id}"]`), bb = await c.boundingBox();
  await p.mouse.move(bb.x + bb.width / 2, bb.y + 10); await p.mouse.down(); await p.mouse.move(bb.x + bb.width / 2 + 40, bb.y + 60, { steps: 10 }); await p.mouse.up();
  t.check(!(await overlap()), 'no overlap after dragging onto V2');
  const b2 = await c.boundingBox(); await p.mouse.move(b2.x + b2.width / 2, b2.y + 10); await p.mouse.down(); await p.mouse.move(b2.x + b2.width / 2, b2.y - 200, { steps: 10 }); await p.mouse.up();
  t.check((await spans()).every(x => x.v <= 3), 'dragging above V3 stays on V3');
  // a text with no set length stops at the next text on its track
  const q = await openApp(t.browser, t.url), sq = () => lab(q, () => __lab.spans());
  await q.fill('#wT', 'Sunday soup'); await playheadAt(q, 3.2); await q.click('#addNote'); await q.fill('#wT', 'the step');
  await q.locator('.clip.title').click(); await q.fill('#wT', 'the twenty minute sunday reset routine that changed how my whole week goes every single time'); await q.waitForTimeout(300);
  let a = await sq(); t.check(a[0].at + a[0].dur <= a[1].at + .01, 'a growing title stops at the next text');
  await q.locator('.clip.note').click(); a = await sq(); t.check(a[0].at + a[0].dur <= a[1].at + .01, '... also when not selected');
  t.eq([...p.errors, ...q.errors], [], 'no page errors');
}};
