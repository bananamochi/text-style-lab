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
  /* Compare with Resolve: a 1080 x 1920 frame laid over the preview, with the app buttons and safe zone hidden. */
  const fs = require('fs'), path = require('path'), f = path.join(t.L.TMP, 'resolve-frame.png');
  fs.writeFileSync(f, Buffer.from(await p.evaluate(() => __lab.refPng().toDataURL('image/png').split(',')[1]), 'base64'));
  await p.locator('.itabs [role=tab]').nth(2).click(); await p.setInputFiles('#dvFile', f); await p.waitForTimeout(300);
  const st = () => p.evaluate(() => { const i = document.getElementById('dvFrame'), cs = getComputedStyle(i); return { on: !i.classList.contains('hidden') && i.naturalWidth === 1080, ui: getComputedStyle(document.getElementById('ui')).visibility, op: cs.opacity, blend: cs.mixBlendMode, clip: cs.clipPath } });
  let s0 = await st(); t.check(s0.on && s0.ui === 'hidden' && s0.op === '0.5', 'a Resolve frame lies over the preview at half strength, app buttons hidden');
  await p.click('#dvMode [data-m=diff]'); s0 = await st(); t.check(s0.blend === 'difference' && s0.op === '1', 'difference mode');
  await p.click('#dvMode [data-m=wipe]'); s0 = await st(); t.check(/inset/.test(s0.clip), 'wipe mode');
  await p.click('#dvClear'); s0 = await st(); t.check(!s0.on && s0.ui === 'visible', 'removing it brings the preview back');
  t.eq([...p.errors, ...q.errors], [], 'no page errors');
}};
