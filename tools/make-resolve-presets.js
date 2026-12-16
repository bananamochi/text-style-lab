/* Rebuilds resolve-presets/: every category's 4 recommended looks and the 3 note styles in each style's font,
   generated through the app's own "Download Resolve title (.setting)" button so they match the preview.
   Run: node tools/make-resolve-presets.js  (needs Playwright), then zip README.txt, Titles, Notes and Fonts (the files the presets use, from fonts/). */
const OUT=require('path').resolve(__dirname,'../resolve-presets');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:1000},acceptDownloads:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(require('url').pathToFileURL(require('path').resolve(__dirname,'../index.html')).href);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(2500);
const cats=await p.$$eval('#cat option',x=>x.map(o=>[o.value,o.textContent]));
const grab=async path=>{const [d]=await Promise.all([p.waitForEvent('download'),p.evaluate(()=>document.getElementById('setBtn').click())]);await d.saveAs(path)};
const styleSeen={};let n=0;
for(const [c,cn] of cats){await p.selectOption('#cat',c);await p.waitForTimeout(700);
  const names=await p.$$eval('#looks .lk b',x=>x.map(e=>e.textContent));
  for(let i=0;i<names.length;i++){await p.locator('#looks .lk').nth(i).click();await p.waitForTimeout(350);
    await grab(OUT+`/Titles/${cn.replace(/&/g,'and').replace(/[^A-Za-z ]/g,'').replace(/ +/g,' ').trim()}/${names[i]}.setting`.replace(/\+/g,'and'));n++;
    if(!styleSeen[names[i]]){styleSeen[names[i]]=1;
      await p.click('#tmode [data-t=note]');await p.waitForTimeout(600);
      const nn=await p.$$eval('#looks .lk b',x=>x.map(e=>e.textContent));
      for(let j=0;j<nn.length;j++){await p.locator('#looks .lk').nth(j).click();await p.waitForTimeout(350);await grab(OUT+`/Notes/${names[i].replace(/\+/g,'and')} font/${nn[j]}.setting`);n++}
      await p.click('#tmode [data-t=title]');await p.waitForTimeout(600);}
  }}
console.log('files',n,'styles',Object.keys(styleSeen).length,'errors',errs);await b.close()})();
