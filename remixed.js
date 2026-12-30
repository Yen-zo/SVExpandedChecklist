// Remixed configuration is independent of donation progress and all other modes.
const remixedKey = "sve-checklist.remixed-layout";
let remixedLayout = {};
try { const value=JSON.parse(localStorage.getItem(remixedKey)||"{}"); if (value && typeof value==="object" && !Array.isArray(value)) remixedLayout=value; } catch {}
function remixedSlug(name) { return name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,""); }
function saveRemixed() { try { localStorage.setItem(remixedKey,JSON.stringify(remixedLayout)); } catch {} }
const remixedAliases={"182":"Large Egg (brown)","174":"Large Egg (white)","L. Goat Milk":"Large Goat Milk",Battery:"Battery Pack",EggCategory:"Egg (any)",MilkCategory:"Milk (any)"};
const remixedExtras={
 "Acorn":["Any","Shake or chop an oak tree, or dig up its fallen seeds."],
 "Maple Seed":["Any","Shake or chop a maple tree, or dig up its fallen seeds."],
 "Amethyst":["Any","Mine amethyst or gem nodes; also fishing treasure or panning."],
 "Topaz":["Any","Mine topaz or gem nodes; also fishing treasure or panning."],
 "Emerald":["Any","Mine emerald or gem nodes; also fishing treasure or panning."],
 "Diamond":["Any","Mine diamond nodes, primarily in deeper Mines floors."],
 "Ruby":["Any","Mine ruby or gem nodes; also fishing treasure or panning."],
 "Ancient Doll":["Any","Dig artifact spots around town, the mountain, bus stop or forest; also fishing treasure."],
 "Egg (any)":["Any","Collect eggs from chickens, ducks or ostriches. Void eggs count; dinosaur eggs do not."],
 "Milk (any)":["Any","Milk adult cows or goats; either size counts."],
 "Wheat Flour":["Any","Process wheat in a mill, or buy flour at Pierre's."],
 "Prize Ticket":["Any","Earn a ticket from Help Wanted quests or other ticket rewards."],
 "Mystery Box":["Any","Find after unlocking mystery boxes through fishing, mining or chopping trees."],
 "Jack-O-Lantern":["Fall","Purchase at the Spirit's Eve festival or craft with its recipe."],
 "Maple Syrup":["Any","Place a tapper on a maple tree."],
 "Salmonberry":["Spring","Forage berry bushes on Spring 15–18; also fruit-bat cave."],
 "White Algae":["Any","Catch while fishing or obtain from certain monsters."],
 "Moss":["Any","Harvest moss growing on mature trees."],
 "Fiber":["Any","Cut weeds, or grow fiber seeds."],
 "Iridium Ore":["Any","Mine in Skull Cavern or open magma and omni geodes."],
 "Battery Pack":["Any","Use lightning rods during thunderstorms; other sources include the Traveling Cart."],
 "Refined Quartz":["Any","Smelt quartz or fire quartz with coal; or recycle broken glasses or CDs."],
 "Squid Ink":["Any","Squid or Midnight Squid fish pond, or Squid Kid drop."],
 "Roe":["Any","Produced in fish ponds; also fishing treasure chests."],
 "Aged Roe":["Any","Process roe in a preserves jar."],
 "Pale Ale":["Any","Process hops in a keg."],
 "Mead":["Any","Process honey in a keg."],
 "Juice":["Any","Process vegetables in a keg."],
 "Green Tea":["Any","Process tea leaves in a keg."],
 "Plum Pudding":["Any","Cook using wild plum, wheat flour and sugar; recipe from Queen of Sauce."],
 "Stuffing":["Any","Cook with bread, cranberries and hazelnut; recipe from Pam at seven hearts."],
 "Cookie":["Any","Cook with wheat flour, sugar and egg; can arrive in the mail."],
 "Ice Cream":["Any","Cook with milk and sugar, or buy at the summer ice cream stand."],
 "Sap":["Any","Cut trees or defeat slimes."],
 "Bone Fragment":["Any","Defeat skeletons, break bone nodes or dig certain artifact spots."]
};
const extractedRemixedSprites=new Set("Acorn|Maple Seed|Amethyst|Topaz|Emerald|Diamond|Ruby|Ancient Doll|Wheat Flour|Egg (any)|Milk (any)|Prize Ticket|Mystery Box".split("|"));
function remixedItem(variant,raw,group,index) {
 const m=raw.trim().match(/^(\d+) (GQ )?(.+)$/);
 const name=remixedAliases[m[3].trim()]||m[3].trim();
 const candidates=[name,name+" (any)"];
 const prior=vanillaBundles.flatMap(b=>b.items).find(i=>candidates.includes(i.name));
 const sprites=Object.assign({},...Object.values(perfectionSprites));
 const info=Object.values(perfectionInfo).map(c=>c[name]||c[name+" (any)"]).find(Boolean);
 const override=remixedExtras[name];
 let image=prior?.image||sprites[name]||sprites[name+" (any)"];
 if(extractedRemixedSprites.has(name)) image="Remixed-Checklist/Sprites/"+name.replace(/ \(any\)/,"").replaceAll(" ","_")+".png";
 const tip=override?.[1]||prior?.tooltipText||info?.tip?.replace(/\s*(Ship one harvest|Ship one item|Catch one|Make one)\.?$/i,"")||"See the item wiki for its sources.";
 return {id:"remix-"+remixedSlug(variant.name)+"-"+group+"-"+index,name:(m[2]?"Gold quality ":"")+name,amount:Number(m[1]),image,season:override?[override[0]]:prior?.season||info?.seasons||["Any"],tooltipText:(m[2]?"Gold quality required. ":"")+tip};
}
function remixedGroups(variant) {
 return variant.items.split(/,\s*/).map((raw,g)=>raw.replace(/^\[|\]$/g,"").split("|").map((part,i)=>remixedItem(variant,part,g,i)));
}
function remixedWikiAnchor(variant) {
 const overrides={"Blacksmith's":"Blacksmiths_Bundle","Geologist's":"Geologists_Bundle","Adventurer's":"Adventurers_Bundle","Chef's":"Chefs_Bundle","Enchanter's":"Enchanters_Bundle","Master Fisher's":"Master_Fishers_Bundle","Winter Star":"Winter_Star"};
 return vanillaWiki+"Remixed_Bundles#"+(overrides[variant.name]||variant.name.replaceAll(" ","_")+"_Bundle");
}
function remixedSlotChoices(room,index) {
 return remixedVariants.filter(v=>v.room===room && (v.slot===index || v.slot===-1));
}
function remixedSelection(variant,groups,chosen) {
 const ids=Array.isArray(chosen)?chosen:[];
 if(variant.roll>0 && variant.roll<groups.length) {
   const selected=groups.flat().filter(item=>ids.includes(item.id));
   return selected.length===variant.roll?selected:null;
 }
 if(groups.some(g=>g.length>1)) {
   if(groups.some(g=>g.length>1 && g.filter(item=>ids.includes(item.id)).length!==1)) return null;
   return groups.map(g=>g.length===1?g[0]:g.find(i=>ids.includes(i.id)));
 }
 return groups.flat();
}
function renderRemixedSlot(room,index) {
 const card=document.getElementById("box"+room+"-m"+(index+1));
 const slotId=card.id;
 const pool=remixedSlotChoices(room,index);
 const slots=remixedLayout.slots && typeof remixedLayout.slots==="object"?remixedLayout.slots:(remixedLayout.slots={});
 const itemPicks=remixedLayout.items && typeof remixedLayout.items==="object"?remixedLayout.items:(remixedLayout.items={});
 const variant=pool.length===1?pool[0]:pool.find(v=>v.name===slots[slotId]);
 card.querySelector(".remix-config")?.remove();
 card.querySelector(".small-container")?.remove();
 card.classList.remove("complete"); card.hidden=false; card.dataset.unmatched="true"; delete card.dataset.required;
 const cfg=document.createElement("div");cfg.className="remix-config";
 if(pool.length>1) {
   const label=document.createElement("label");label.textContent="Bundle in your save";
   const select=document.createElement("select");select.setAttribute("aria-label","Choose "+roomSections[room-1].replaceAll("_"," ")+" bundle "+(index+1));
   select.append(new Option("Choose a bundle…",""));
   for(const v of pool) {
     const o=new Option(v.name,v.name);o.selected=v===variant;
     o.disabled=v.slot===-1 && Object.entries(slots).some(([id,name])=>id!==slotId&&name===v.name);
     select.append(o);
   }
   select.addEventListener("change",()=>{slots[slotId]=select.value;saveRemixed();renderChecklist();});
   label.append(select);cfg.append(label);
 }
 if(!variant) {
   const title=card.querySelector(".medium-title");
   title.removeAttribute("data-bundle-color");title.textContent="Bundle "+(index+1)+" — not matched";
   card.append(cfg);return;
 }
 const groups=remixedGroups(variant);
 const key=variant.name;
 let chosen=Array.isArray(itemPicks[key])?itemPicks[key]:[];
 const roll=variant.roll>0 && variant.roll<groups.length;
 const grouped=groups.some(g=>g.length>1);
 const selected=remixedSelection(variant,groups,chosen);
 if(roll||grouped) {
   const details=document.createElement("details");details.className="remix-picks";details.open=!selected;
   const summary=document.createElement("summary");summary.textContent=selected?"Edit matched items":"Match items in your save";details.append(summary);
   const help=document.createElement("p");help.textContent=roll?"Select exactly "+variant.roll+" of "+groups.length+" items shown by your game.":"Choose the item your game rolled in each slot.";details.append(help);
   if(roll) {
     const options=groups.flat();
     const valid=chosen.filter(id=>options.some(i=>i.id===id));
     for(const item of options) {
       const row=document.createElement("label"),input=document.createElement("input");input.type="checkbox";input.checked=valid.includes(item.id);input.disabled=!input.checked&&valid.length>=variant.roll;
       input.addEventListener("change",()=>{itemPicks[key]=input.checked?[...valid,item.id]:valid.filter(id=>id!==item.id);saveRemixed();renderChecklist();});
       row.append(input,item.name);details.append(row);
     }
   } else {
     for(const [i,g] of groups.entries()) if(g.length>1) {
       const label=document.createElement("label");label.textContent="Slot "+(i+1);
       const select=document.createElement("select");select.setAttribute("aria-label",variant.name+" slot "+(i+1));select.append(new Option("Select item…",""));
       for(const item of g){const o=new Option(item.name,item.id);o.selected=chosen.includes(item.id);select.append(o);}
       select.addEventListener("change",()=>{const prev=chosen.filter(id=>!g.some(item=>item.id===id));itemPicks[key]=select.value?[...prev,select.value]:prev;saveRemixed();renderChecklist();});
       label.append(select);details.append(label);
     }
   }
   cfg.append(details);
 }
 if(!selected) {
   const title=card.querySelector(".medium-title");title.dataset.bundleColor=variant.color;
   const icon=document.createElement("img");icon.className="bundle-reward-icon";icon.loading="lazy";setSpriteImage(icon,"BundleIcons/"+variant.color+".png");icon.alt="Bundle reward";icon.dataset.tooltipTitle=variant.name+" reward";icon.dataset.wikiSource="Stardew Valley Wiki / installed Remixed data";icon.setAttribute("aria-description",variant.reward);
   title.replaceChildren(wikiIcon(icon,remixedWikiAnchor(variant),variant.name+" reward"),document.createTextNode(variant.name+" — match items"));
   card.append(cfg);return;
 }
 const required=variant.required>0?variant.required:selected.length;
 setupBundle({id:slotId,title:variant.name,items:selected,required,rewardOverride:[variant.color,variant.reward],wikiUrl:remixedWikiAnchor(variant)});
 if(cfg.childNodes.length) card.querySelector(".small-container").before(cfg);
}
function renderRemixed() {
 const counts=[6,6,6,3,5];
 counts.forEach((n,r)=>{for(let i=0;i<n;i++)renderRemixedSlot(r+1,i);});
 for(const bundle of vanillaBundles.filter(b=>/^box[67]-/.test(b.id)))setupBundle(bundle);
}
