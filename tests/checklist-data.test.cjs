const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const dataset = (file, variable) => vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8') + '\n' + variable);
test('standard vanilla bundles have 30 required bundles, optional Missing Bundle and 135 slots', () => {
  const bundles=dataset('vanilla-data.js','vanillaBundles');
  assert.equal(bundles.length,31);
  assert.equal(bundles.slice(0,30).reduce((sum,b)=>sum+b.items.length,0),129);
  assert.equal(bundles.slice(0,30).reduce((sum,b)=>sum+b.required,0),110);
  assert.equal(bundles[30].items.length,6);
  assert.equal(bundles[30].required,5);
  const ids=bundles.flatMap(b=>Array.from(b.items,i=>i.id));
  assert.equal(new Set(ids).size,135);
  for(const b of bundles) for(const item of b.items) {
    assert(item.amount>0 && item.season.length>0);
    if(item.image) assert(fs.existsSync(path.join(root,item.image)),item.image);
  }
});
test('all eleven official perfection categories have exact totals and weights', () => {
  const categories=dataset('perfection-data.js','perfectionCategories');
  assert.deepEqual(Array.from(categories,c=>c.items.reduce((s,i)=>s+(Array.isArray(i)?i[1]:1),0)),[154,4,1,12,34,50,7,81,149,72,130]);
  assert.equal(categories.reduce((s,c)=>s+c.weight,0),100);
  assert.deepEqual(Array.from(categories.filter(c=>!c.partial),c=>c.id),['clock','monsters','stardrops']);
  for(const c of categories) assert.equal(new Set(c.items.map(x=>Array.isArray(x)?x[0]:x)).size,c.items.length);
});

test('perfection info covers every entry without changing keys or totals', () => {
  const categories=dataset('perfection-data.js','perfectionCategories');
  const info=dataset('perfection-info.js','perfectionInfo');
  for(const c of categories) {
    assert.equal(Object.keys(info[c.id]).length,c.items.length);
    for(const item of c.items) {
      const name=Array.isArray(item)?item[0]:item;
      const data=info[c.id][name];
      assert(data?.tip?.length>10,c.id+': '+name);
      if(data.seasons) assert(data.seasons.every(s=>['Spring','Summer','Fall','Winter','Any'].includes(s)));
    }
  }
  assert.equal(info.ship.Parsnip.seasons.join(','),'Spring');
  assert.equal(info.ship.Corn.seasons.join(','),'Summer,Fall');
  assert.equal(info.ship.Powdermelon.seasons.join(','),'Winter');
  assert.match(info.cook['Fried Egg'].tip,/Egg/);
  assert.match(info.craft.Sprinkler.tip,/Copper Bar/);
  const bundles=dataset('vanilla-data.js','vanillaBundles');
  const items=bundles.flatMap(b=>Array.from(b.items));
  assert.match(items.find(i=>i.name==='Sea Urchin').tooltipText,/bridge/);
  assert(!items.some(i=>/Forest West|Fable Reef|Shearwater|Sold from Bear/.test(i.tooltipText)));
});

test('each bundle and room has correct reward metadata and local icons', () => {
  const rewards=dataset('bundle-rewards.js','bundleRewards');
  const rooms=dataset('bundle-rewards.js','roomRewards');
  const bundles=dataset('vanilla-data.js','vanillaBundles');
  assert.equal(Object.keys(rewards).length,31);
  for(const b of bundles) {
    const [color,normal,hard,hardColor]=rewards[b.id];
    assert(normal&&hard);
    for(const c of [color,hardColor].filter(Boolean)) assert(fs.existsSync(path.join(root,'BundleIcons',c+'.png')),c);
  }
  assert.equal(rewards['box1-m1'][1],'30 Spring Seeds');
  assert.equal(rewards['box1-m1'][2],'50 Spring Seeds');
  assert.equal(rewards['box2-m5'][2],'5 Butter Churners');
  assert.equal(rewards['box5-m1'][3],'teal');
  for(const [icon,reward] of Object.values(rooms)) { assert(fs.existsSync(path.join(root,icon)),icon); assert(reward); }
});

test('wiki links use the correct game, bundle anchor, and item page', () => {
 const src=fs.readFileSync(path.join(root,'script.js'),'utf8');
 const api=vm.runInNewContext(src.slice(src.indexOf('const vanillaWiki ='),src.indexOf('function setupBundle(bundle)'))+'\n({bundleWikiUrl,itemWikiUrl,perfectionWikiUrl})');
 const {bundleWikiUrl,itemWikiUrl,perfectionWikiUrl}=api;
 assert.equal(bundleWikiUrl('vanilla','box4-m1'),'https://stardewvalleywiki.com/Bundles#Blacksmiths_Bundle');
 assert.equal(bundleWikiUrl('vanilla','box6-m4'),'https://stardewvalleywiki.com/Bundles#g25000_Bundle');
 assert.equal(bundleWikiUrl('expanded-hard','box6-m4'),'https://stardewvalleyexpanded.wiki.gg/wiki/Hard_Bundles#Bundle_4');
 assert.equal(bundleWikiUrl('expanded','box2-m6'),'https://stardewvalleyexpanded.wiki.gg/wiki/Bundles#Pantry');
 assert.equal(itemWikiUrl('expanded','box1-m6','Poison Mushroom'),'https://stardewvalleyexpanded.wiki.gg/wiki/Poison_Mushroom');
 assert.equal(itemWikiUrl('vanilla','box2-m4','Gold quality Parsnip'),'https://stardewvalleywiki.com/Parsnip');
 assert.equal(itemWikiUrl('vanilla','box2-m5','Large Egg (brown)'),'https://stardewvalleywiki.com/Large_Egg');
 assert.equal(perfectionWikiUrl({id:'friends'},'Alex (8 hearts)'),'https://stardewvalleywiki.com/Alex');
 for (const b of dataset('vanilla-data.js','vanillaBundles')) for(const mode of ['vanilla','expanded','expanded-hard']) assert.match(bundleWikiUrl(mode,b.id),/^https:\/\/.+#.+/);
});

test('remixed pools, rolled items, donation counts and local sprites match installed data', () => {
 const ctx=vm.createContext({localStorage:{getItem(){return null}}});
 for (const file of ['vanilla-data.js','perfection-info.js','remixed-data.js','remixed.js']) vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx);
 const perfection=fs.readFileSync(path.join(root,'perfection.js'),'utf8');
 vm.runInContext(perfection.slice(perfection.indexOf('const perfectionSprites ='),perfection.indexOf('let perfectionInitialized')),ctx);
 const data=vm.runInContext('remixedVariants.map(v=>({v,groups:remixedGroups(v)}))',ctx);
 assert.equal(data.length,43);
 for(const {v,groups} of data) for(const item of groups.flat()) {
   assert(item.image && fs.existsSync(path.join(root,item.image)),item.name);
   assert(!item.tooltipText.includes('See the item wiki'),item.name);
   assert(item.amount>0);
 }
 assert.equal(data.find(x=>x.v.name==='Crab Pot').v.required,5);
 assert.equal(data.find(x=>x.v.name==='Crab Pot').groups.length,10);
 const spring=data.find(x=>x.v.name==='Spring Crops');
 assert.equal(spring.v.roll,4);assert.equal(spring.groups.length,6);
 const select=vm.runInContext('remixedSelection',ctx);
 assert.equal(select(spring.v,spring.groups,[]),null);
 assert.equal(select(spring.v,spring.groups,spring.groups.slice(1,5).flat().map(i=>i.id)).length,4);
 const dye=data.find(x=>x.v.name==='Dye');
 assert.equal(dye.groups.length,6);
 assert(dye.groups.every(g=>g.length===2));
 assert.equal(select(dye.v,dye.groups,dye.groups.map(g=>g[1].id)).length,6);
 const adventurer=data.find(x=>x.v.name==="Adventurer's");
 assert.equal(adventurer.v.roll,4);assert.equal(adventurer.v.required,2);
 assert.equal(data.filter(x=>x.v.room===4).length,5);assert.equal(data.filter(x=>x.v.room===5).length,11);
});

test('backup validation refuses malformed, wrong-scope and impossible records before writes',()=>{
 const ctx=vm.createContext({localStorage:{getItem(){return null}}});
 for(const file of ['vanilla-data.js','perfection-info.js','remixed-data.js','remixed.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx);
 const p=fs.readFileSync(path.join(root,'perfection.js'),'utf8');
 vm.runInContext(p.slice(p.indexOf('const perfectionSprites ='),p.indexOf('let perfectionInitialized')),ctx);
 const backup=fs.readFileSync(path.join(root,'checklist-backup.js'),'utf8');
 vm.runInContext(backup.slice(0,backup.indexOf('const backupDialog=')),ctx);
 const validate=vm.runInContext('validateBackup',ctx), apply=vm.runInContext('applyBackup',ctx);
 const catalog={vanilla:new Map([['box1-m5-s2',{}]]),expanded:new Map([['box1-m5-s2',{}]]),'expanded-hard':new Map([['box1-m5-s2',{}]]),remixed:new Map([['remix-sticky-0-0',{}]]),perfection:new Map([['skills:Farming',{max:10}]])};
 const data={format:'Yenzo Studios Checklist Backup',version:1,checklists:{vanilla:{checked:['box1-m5-s2']},remixed:{checked:['remix-sticky-0-0'],layout:{slots:{'box1-m5':'Sticky'},items:{}}},expanded:{checked:[]},'expanded-hard':{checked:[]},perfection:{values:{'skills:Farming':4}}}};
 assert(validate(JSON.stringify(data),'all',catalog));assert.equal(validate(JSON.stringify(data),'vanilla',catalog),null);
 for(const bad of ['{broken',JSON.stringify({...data,version:2}),JSON.stringify({...data,checklists:{...data.checklists,perfection:{values:{'skills:Farming':11}}}}),JSON.stringify({...data,checklists:{...data.checklists,vanilla:{checked:['bogus']}}}),JSON.stringify({...data,checklists:{...data.checklists,remixed:{...data.checklists.remixed,layout:{slots:{'box1-m5':'Rare Crops'},items:{}}}}})])assert.equal(validate(bad,'all',catalog),null);
 const values=new Map([['sve-checklist.items.vanilla','[]'],['sve-checklist.theme','dark']]);
 const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
 apply(data,false,storage);assert.equal(values.get('sve-checklist.items.vanilla'),'["box1-m5-s2"]');assert.equal(values.get('sve-checklist.perfection'),'{"skills:Farming":4}');assert.equal(values.get('sve-checklist.theme'),'dark');
 apply({checklists:{vanilla:data.checklists.vanilla}},true,storage);assert(!values.has('sve-checklist.items.vanilla'));assert(values.has('sve-checklist.perfection'));
 const fault=new Map([['sve-checklist.items.vanilla','old']]);const faulty={getItem:k=>fault.get(k)??null,setItem:(k,v)=>{if(k==='sve-checklist.items.remixed')throw Error('quota');fault.set(k,v)},removeItem:k=>fault.delete(k)};
 assert.throws(()=>apply(data,false,faulty));assert.equal(fault.get('sve-checklist.items.vanilla'),'old');
});
