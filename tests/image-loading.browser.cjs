
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.otf':'font/otf'};
const server=http.createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost');let file=path.resolve(root,'.'+decodeURIComponent(url.pathname));if(file!==root&&!file.startsWith(root+path.sep))return res.writeHead(403).end();if(fs.statSync(file).isDirectory())file=path.join(file,'index.html');res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res)}catch{res.writeHead(404).end()}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;const browser=await chromium.launch({headless:true,channel:'chrome'});try{
 const errors=[];
 for(const route of ['Vanilla-Checklist/','Expanded-Checklist/','Expanded-Hard-Checklist/','Remixed-Checklist/','Vanilla-Perfection/']){
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  await ctx.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));
  try{
   await p.goto(base+'/'+route,{waitUntil:'load'});assert.equal(await p.locator('.journal-art').getAttribute('fetchpriority'),'high');
   const imgs=p.locator(route.includes('Perfection')?'img.perfection-sprite':'img.small-box-img');assert.ok(await imgs.count()>0);
   assert.ok(await imgs.evaluateAll(rows=>rows.every(im=>im.loading==='lazy')));
   if(route.includes('Perfection')){const cat=p.locator('details.perfection-category').first();if(!(await cat.getAttribute('open')!==null))await cat.locator('summary').click();}
   const last=imgs.filter({visible:true}).last();
   await last.scrollIntoViewIfNeeded({timeout:10000});
   await p.waitForFunction(im=>im.complete&&im.naturalWidth>0&&(!im.dataset.spriteSource||(im.style.backgroundImage&&[...spriteAtlasLoads.values()].every(x=>x.status!=='loading'))),await last.elementHandle(),{timeout:10000});
   assert.ok(await last.evaluate(im=>im.closest('a')?.href.includes('wiki')));
   await p.evaluate(()=>scrollTo(0,0));
   await p.waitForFunction(()=>[...document.images].filter(im=>{const r=im.getBoundingClientRect();return r.width&&r.height&&r.top<innerHeight&&r.bottom>0&&r.left<innerWidth&&r.right>0}).every(im=>im.complete&&im.naturalWidth>0&&(!im.dataset.spriteSource||(im.style.backgroundImage&&[...spriteAtlasLoads.values()].every(x=>x.status!=='loading')))),null,{timeout:10000});
   assert.ok(await imgs.evaluateAll(rows=>rows.some(im=>!!im.dataset.spriteSource)));
   const next=p.locator('.next-up-entry img');assert.ok(await next.count()>0);assert.ok(await next.evaluateAll(rows=>rows.every(im=>im.dataset.spriteSource ? !!im.style.backgroundImage : !im.src.startsWith('data:'))));
   assert.ok(await p.evaluate(()=>performance.getEntriesByType('resource').some(e=>e.name.includes('/SpriteAtlas/'))));
   console.log('PASS '+route+' sprite sheets, lazy icons, wiki links and visible images intact.');
  }finally{await ctx.close()}
 }
 const fallback=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await fallback.route('**/*',r=>r.request().url().includes('/SpriteAtlas/')?r.abort():r.request().url().startsWith(base+'/')?r.continue():r.abort());
 const page=await fallback.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'/Expanded-Checklist/',{waitUntil:'load'});
 const first=page.locator('img.small-box-img').first();await first.scrollIntoViewIfNeeded();
 await page.waitForFunction(im=>!im.dataset.spriteSource&&im.complete&&im.naturalWidth>1,await first.elementHandle(),{timeout:10000});
 assert.ok((await first.getAttribute('src')).includes('.png'));await fallback.close();console.log('PASS original PNG fallback when sprite sheet fails.');
 assert.deepEqual(errors,[]);
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
