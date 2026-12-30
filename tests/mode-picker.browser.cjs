const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "..");
const mime = {".html":"text/html",".js":"text/javascript",".css":"text/css",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".otf":"font/otf"};
const server = http.createServer((req,res)=>{
  try {
    let pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
    if (pathname.split("/").some(seg=>seg.startsWith("."))) { res.writeHead(403).end(); return; }
    let file=path.resolve(root,"."+pathname);
    if (!file.startsWith(root+path.sep)&&file!==root) { res.writeHead(403).end();return; }
    if(fs.statSync(file).isDirectory()) file=path.join(file,"index.html");
    res.writeHead(200,{"content-type":mime[path.extname(file)]||"application/octet-stream"});
    fs.createReadStream(file).pipe(res);
  } catch {res.writeHead(404).end();}
});
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const base="http://127.0.0.1:"+server.address().port;
  const browser=await chromium.launch({headless:true,channel:"chrome"});
  const errors=[];
  try {
    const ctx=await browser.newContext({viewport:{width:1920,height:960}});
    await ctx.route("**/*", route=>route.request().url().startsWith(base+"/")?route.continue():route.abort());
    const page=await ctx.newPage();page.on("pageerror",e=>errors.push(e.message));
    const order=["vanilla","remixed","perfection","expanded","expanded-hard"];
    const trigger=page.locator("#mode-trigger"), list=page.locator("#mode-options");
    const values=()=>page.locator(".mode-option").evaluateAll(rows=>rows.map(r=>r.dataset.value));
    const choose=async value=>{if(!await list.isVisible())await trigger.click();await page.locator("#mode-option-"+value).click();assert.equal(await page.locator("#checklist-mode").inputValue(),value);assert.equal(await trigger.getAttribute("aria-expanded"),"false");};
    await page.goto(base+"/Expanded-Hard-Checklist/");
    await trigger.waitFor();
    assert.equal(await page.locator("#checklist-mode").inputValue(),"expanded-hard");
    assert.match(await trigger.innerText(),/Expanded \(Hard\)/);
    await trigger.click();
    assert.deepEqual(await values(),order);
    assert.equal(await page.locator(".mode-option[aria-selected=true]").getAttribute("data-value"),"expanded-hard");
    await page.waitForFunction(()=>[...document.querySelectorAll(".mode-dropdown img")].every(img=>img.complete&&img.naturalWidth>0));
    const screenshots=process.env.MODE_PICKER_SCREENSHOTS;
    if(screenshots)await page.screenshot({path:path.join(screenshots,"mode-picker-light.png")});
    await choose("vanilla");assert.match(page.url(),/Vanilla-Checklist\/$/);
    // Create a private browser-context progress entry and verify it survives mode changes.
    const label=page.locator(".small-box-label:visible").first();
    await label.click();
    const progress=await page.evaluate(()=>localStorage.getItem("sve-checklist.items.vanilla"));
    assert.ok(progress&&JSON.parse(progress).length===1);
    await choose("perfection");assert.match(page.url(),/Vanilla-Perfection\/$/);
    assert.equal(await page.locator("#perfection-checklist").isVisible(),true);
    await page.goBack();assert.equal(await page.locator("#checklist-mode").inputValue(),"vanilla");
    assert.equal(await page.evaluate(()=>localStorage.getItem("sve-checklist.items.vanilla")),progress);
    assert.equal(await page.locator(".small-box-label[aria-pressed=true]:visible").count(),1);
    await page.goForward();assert.equal(await page.locator("#checklist-mode").inputValue(),"perfection");
    assert.match(await trigger.innerText(),/Vanilla Perfection/);
    await page.reload();assert.equal(await page.locator("#checklist-mode").inputValue(),"perfection");
    // Keyboard, focus, and cancel.
    await trigger.focus();await trigger.press("Enter");await trigger.press("Home");await trigger.press("ArrowDown");assert.equal(await trigger.getAttribute("aria-activedescendant"),"mode-option-remixed");await trigger.press("Enter");
    assert.equal(await page.locator("#checklist-mode").inputValue(),"remixed");
    await trigger.press("Space");await trigger.press("End");await trigger.press("Escape");
    assert.equal(await page.locator("#checklist-mode").inputValue(),"remixed");assert.equal(await list.isVisible(),false);
    await trigger.click();await page.locator("#checklist-title").click();assert.equal(await list.isVisible(),false);
    await page.locator("#theme").click();await page.waitForFunction(()=>document.documentElement.classList.contains("dark"));
    await choose("expanded-hard");await trigger.click();
    if(screenshots)await page.screenshot({path:path.join(screenshots,"mode-picker-dark.png")});
    for(const width of [1920,1280,390,320]){
      await page.setViewportSize({width,height:900});await trigger.scrollIntoViewIfNeeded();
      const rect=await list.boundingBox();assert.ok(rect&&rect.x>=0&&rect.x+rect.width<=width+1,"menu outside viewport "+width);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"page overflow "+width);
      if(screenshots&&width===390)await page.screenshot({path:path.join(screenshots,"mode-picker-mobile.png")});
    }
    await choose("expanded");assert.equal(await page.locator("#checklist-mode").inputValue(),"expanded");
    // Backup selectors use the same order; no actual backup operation is performed.
    assert.deepEqual(await page.locator("#transfer-checklist option").evaluateAll(v=>v.map(x=>x.value)),order);
    assert.equal(await page.locator("#transfer-checklist").inputValue(),"expanded");
    assert.deepEqual(errors,[]);
    console.log("PASS mode order, five icons, keyboard, pointer, routes/back/forward/reload, saved progress, dark/light, 1920/1280/390/320, backup mode order; no browser errors");
  } finally {await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
