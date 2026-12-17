/* Layout: one screen with no page scrolling, the timeline sized to its tracks, nothing moving while a clip is dragged. */
module.exports = { name: 'Layout', async run(t) {
  const { openApp } = t.L, p = await openApp(t.browser, t.url, { width: 1440, height: 900 });
  t.check(await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1), 'no page scrolling at 1440x900');
  const gap = await p.evaluate(() => { const d = document.querySelector('.dock').getBoundingClientRect(), b = document.querySelector('.tlbody').getBoundingClientRect(); return d.bottom - b.bottom });
  t.check(gap < 30, `no empty space under the timeline (${Math.round(gap)} px)`);
  const rects = () => p.evaluate(() => ['.lookcol', '.stage', '.cust', '.dock'].map(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round).join() }).join('|'));
  const r0 = await rects(), c = p.locator('#trks .clip:not(.vid)').first(), b = await c.boundingBox(); const seen = new Set([r0]);
  await p.mouse.move(b.x + b.width / 2, b.y + 10); await p.mouse.down();
  for (let i = 1; i <= 8; i++) { await p.mouse.move(b.x + b.width / 2 + i * 25, b.y + 10 + (i % 2) * 40); seen.add(await rects()) }
  await p.mouse.up(); t.check(seen.size === 1, 'panels stay put while dragging');
  const q = await openApp(t.browser, t.url, { width: 900, height: 800 });
  t.check(await q.evaluate(() => document.body.getBoundingClientRect().width >= 1024), 'narrow windows keep the 1024 px layout');
  t.eq([...p.errors, ...q.errors], [], 'no page errors');
}};
