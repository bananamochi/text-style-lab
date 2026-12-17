#!/usr/bin/env node
/* Runs the test suite: node tests/run.js [name ...] [--full]
   Each tests/*.test.js exports { name, needs, run(t) }. A test whose tools (ffmpeg, lua5.1, bash) are missing is skipped. */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), L = require('./lib');
(async () => {
  const args = process.argv.slice(2), full = args.includes('--full'), only = args.filter(a => !a.startsWith('--'));
  const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js')).sort().filter(f => !only.length || only.some(o => f.toLowerCase().includes(o.toLowerCase())));
  const { srv, url } = await L.serve(), browser = await chromium.launch();
  let pass = 0, fail = 0, skipped = 0; const fails = [];
  for (const f of files) {
    const T = require(path.join(__dirname, f)), miss = (T.needs || []).filter(c => !L.has(c));
    if (miss.length) { console.log(`- ${T.name}: skipped (needs ${miss.join(', ')})`); skipped++; continue }
    let n = 0, bad = 0; const t0 = Date.now();
    const t = { browser, url, full, L,
      check(ok, msg) { n++; if (!ok) { bad++; fails.push(`${T.name}: ${msg}`); console.log(`    FAIL ${msg}`) } },
      eq(a, b, msg) { this.check(JSON.stringify(a) === JSON.stringify(b), `${msg} (got ${JSON.stringify(a)}, expected ${JSON.stringify(b)})`) },
      log(...m) { if (process.env.VERBOSE) console.log('   ', ...m) } };
    try { await T.run(t) } catch (e) { bad++; fails.push(`${T.name}: crashed: ${e.message.split('\n')[0]}`); console.log(`    CRASH ${e.message.split('\n')[0]}`); const at = (e.stack || '').split('\n').find(l => /\.test\.js:/.test(l)); if (at) console.log('      ' + at.trim()) }
    console.log(`${bad ? '✗' : '✓'} ${T.name}: ${n - (bad && n ? Math.min(bad, n) : 0)}/${n} checks (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
    bad ? fail++ : pass++;
  }
  await browser.close(); srv.close();
  console.log(`\n${pass} passed, ${fail} failed, ${skipped} skipped`); if (fails.length) console.log(fails.map(x => ' - ' + x).join('\n'));
  process.exit(fail ? 1 : 0);
})();
