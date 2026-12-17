/* Loading videos: frame rate read from the video, clearing it, and the notice for videos that aren't 9:16. */
module.exports = { name: 'Video', needs: ['ffmpeg'], async run(t) {
  const { openApp, video } = t.L, p = await openApp(t.browser, t.url);
  for (const [r, want] of [[24, '24'], ['30000/1001', '29.97'], [25, '25'], [60, '60']]) {
    await p.setInputFiles('#file2', video('v' + String(r).replace('/', '-'), 540, 960, r)); await p.waitForTimeout(4500);
    t.eq(await p.evaluate(() => __lab.st.fps), want, `frame rate read as ${want}`);
    t.check(await p.evaluate(() => document.getElementById('vid').paused), 'video is paused again after reading the rate');
  }
  /* The progress bar keeps moving during playback, also after it was clicked (it keeps focus then). */
  const sk = await p.locator('#seek').boundingBox(); await p.mouse.click(sk.x + sk.width * .1, sk.y + sk.height / 2);
  const v0 = +(await p.inputValue('#seek')); await p.evaluate(() => { document.getElementById('play').click(); document.getElementById('seek').focus() });
  await p.waitForTimeout(1500); const v1 = +(await p.inputValue('#seek'));
  t.check(v1 > v0 + 50, `progress bar moves during playback after being clicked (${v0} to ${v1})`);
  await p.click('#play');
  t.check(await p.locator('#clearVid').isVisible(), 'Clear video shows with a video');
  await p.click('#clearVid'); await p.waitForTimeout(300);
  t.check(!(await p.locator('#clearVid').isVisible()) && (await p.locator('.clip.vid').textContent()) === 'Sample footage', 'Clear video goes back to sample footage');
  t.check((await p.evaluate(() => __lab.spans())).length >= 1, 'texts are kept');
  await p.setInputFiles('#file2', video('land', 1280, 720, 30)); await p.waitForTimeout(4500);
  t.check((await p.locator('#vidName').textContent()).includes('landscape'), 'a landscape video is labelled');
  t.eq(p.errors, [], 'no page errors');
}};
