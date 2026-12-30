const preferences = document.getElementById("preferences");
const compressed = document.getElementById("compressed");
const layoutKey = "sve-checklist.compressed";

const settingsButton = document.getElementById("settings");
function setSettingsOpen(open) {
  hideSources();
  preferences.hidden = !open;
  settingsButton.setAttribute("aria-expanded", String(open));
}
settingsButton.addEventListener("click", () => setSettingsOpen(preferences.hidden));
document.getElementById("close-settings").addEventListener("click", () => {
  setSettingsOpen(false);
  settingsButton.focus();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !preferences.hidden) setSettingsOpen(false);
});
try {
  compressed.checked = localStorage.getItem(layoutKey) === "true";
} catch {
  // The layout can still be changed for this visit.
}
document.body.classList.toggle("compressed", compressed.checked);
compressed.addEventListener("change", () => {
  document.body.classList.toggle("compressed", compressed.checked);
  try {
    localStorage.setItem(layoutKey, compressed.checked);
  } catch {
    // Keep the selected layout even if storage is unavailable.
  }
});

const SEASONS = {
  SPRING: "Spring",
  SUMMER: "Summer",
  FALL: "Fall",
  WINTER: "Winter",
  ANY: "Any"
};

const checklistMode = document.getElementById("checklist-mode");
const modePaths = {
  vanilla: "Vanilla-Checklist",
  remixed: "Remixed-Checklist",
  expanded: "Expanded-Checklist",
  "expanded-hard": "Expanded-Hard-Checklist",
  perfection: "Vanilla-Perfection"
};
const appRoot = new URL(".", document.currentScript.src);
// Keep every image, stylesheet and link rooted at the same directory after navigation.
const assetBase = document.createElement("base");
assetBase.href = appRoot.href;
document.head.prepend(assetBase);
function modeFromUrl() {
  const url = new URL(location.href);
  const queryMode = url.searchParams.get("mode");
  if (Object.hasOwn(modePaths, queryMode)) return queryMode;
  const segment = url.pathname.split("/").filter(Boolean).at(-1);
  return Object.keys(modePaths).find(mode => modePaths[mode] === segment);
}
function syncModeUrl(replace = false) {
  const url = new URL(location.href);
  if (location.protocol === "file:") {
    url.searchParams.set("mode", checklistMode.value);
  } else {
    url.pathname = new URL(modePaths[checklistMode.value] + "/", appRoot).pathname;
    url.searchParams.delete("mode");
  }
  if (url.href !== location.href) {
    try { history[replace ? "replaceState" : "pushState"](null, "", url); }
    catch { /* File previews can restrict history changes. */ }
  }
}
const jojaToggle = document.getElementById("show-joja");
const jojaRoom = document.getElementById("box7");
const progressByMode = new Map();
let storageKey = "sve-checklist.items";
const progress = document.getElementById("progress");
let saved = [];
let canSave = true;
try {
  const mode = localStorage.getItem("sve-checklist.mode");
  if ([...checklistMode.options].some(option => option.value === mode)) {
    checklistMode.value = mode;
  } else if (localStorage.getItem("sve-checklist.hard-mode") === "true") {
    checklistMode.value = "expanded-hard";
  }
  jojaToggle.checked = localStorage.getItem("sve-checklist.show-joja") === "true";
} catch {}
function savePreference(key, value) {
  try { localStorage.setItem(key, String(value)); } catch {}
}
const linkedMode = modeFromUrl();
if (linkedMode) checklistMode.value = linkedMode;
function loadProgress() {
  storageKey = checklistMode.value === "remixed" ? "sve-checklist.items.remixed" : checklistMode.value === "vanilla" ? "sve-checklist.items.vanilla" : checklistMode.value === "expanded-hard" ? "sve-checklist.items.hard" : "sve-checklist.items";
  saved = progressByMode.get(storageKey) || [];
  if (progressByMode.has(storageKey)) return;
  canSave = true;
  try {
  const ids = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(ids)) saved = ids;
  } catch { canSave = false; }
}

function updateProgress() {
  document.querySelectorAll(".big-box").forEach(room => {
    const done = room.querySelectorAll(".medium-box.complete").length;
    const total = room.querySelectorAll(".medium-box").length;
    const complete = done === total;
    room.classList.toggle("room-complete", complete);
    const count = room.querySelector(".box-title span");
    count.innerHTML = `<b class="room-count">${done}<i class="count-slash">/</i>${total}</b>`;
    count.setAttribute("aria-label", complete ? "Room complete" : `${done} of ${total} bundles complete`);
  });
  const counted = [...document.querySelectorAll(".medium-box")].filter(card => !card.closest(".big-box").hidden);
  const completed = counted.filter(card => card.classList.contains("complete")).length;
  const total = counted.length;
  const meter = document.getElementById("bundle-progress");
  meter.max = total || 1;
  meter.value = completed;
  const unmatched = checklistMode.value==="remixed" ? counted.filter(card=>card.dataset.unmatched==="true").length : 0;
  progress.textContent = `${completed} of ${total} bundles complete` + (unmatched ? " · "+unmatched+" to match" : "") +
    (canSave ? "" : " · Progress won’t be saved");
  updateNextUp();
}

const vanillaWiki = "https://stardewvalleywiki.com/";
const expandedWiki = "https://stardewvalleyexpanded.wiki.gg/wiki/";
const roomSections = ["Crafts_Room","Pantry","Fish_Tank","Boiler_Room","Bulletin_Board","Vault","Abandoned_JojaMart"];
const bundleSections = [
 ["Spring_Foraging","Summer_Foraging","Fall_Foraging","Winter_Foraging","Construction","Exotic_Foraging"],
 ["Spring_Crops","Summer_Crops","Fall_Crops","Quality_Crops","Animal","Artisan"],
 ["River_Fish","Lake_Fish","Ocean_Fish","Night_Fishing","Crab_Pot","Specialty_Fish"],
 ["Blacksmith's","Geologist's","Adventurer's"],
 ["Chef's","Fodder","Enchanter's","Field_Research","Dye"]
];
const expandedItems = new Set("Red Baneberry|Mushroom Colony|Bearberry|Fir Wax|Birch Water|Poison Mushroom|Cucumber|Butternut Squash|Sweet Potato|Butter|Nectarine|Pear|Minnow|Goldfish|Starfish|Frog|Tadpole|King Salmon|Butterfish|Candy|Four Leaf Clover|Amber|Persimmon|Shark|Shiny Lunaloo|Mixed Berry Pie|Big Bark Burger|Glazed Butterfish".split("|"));
function wikiSlug(name) { return encodeURIComponent(name.replaceAll(" ", "_")); }
function bundleWikiUrl(mode,id) {
 const [,r,b] = id.match(/^box(\d+)-m(\d+)$/).map(Number);
 const vanilla = mode === "vanilla" || mode === "remixed";
 // Expanded normal wiki omits individual Animal and Artisan headings.
 if (mode==="expanded" && r===2 && b>=5) return expandedWiki+"Bundles#Pantry";
 let section = r === 6 ? (vanilla ? "g"+[2500,5000,10000,25000][b-1]+"_Bundle" : "Bundle_"+b)
  : r === 7 ? (vanilla ? "The_Missing_Bundle" : "Missing_Bundle")
  : bundleSections[r-1][b-1]+"_Bundle";
 if(vanilla) section=section.replaceAll("'","");
 return (vanilla ? vanillaWiki+(mode==="remixed" && r!==7 ? "Remixed_Bundles" : "Bundles") : expandedWiki+(mode==="expanded-hard"?"Hard_Bundles":"Bundles"))+"#"+wikiSlug(section);
}
function cleanWikiName(name) {
 name=name.replace(/^(Gold|Silver) quality /i,"").replace(/ \((white|brown|any)\)$/i,"");
 const aliases={"Bat Wings":"Bat Wing","Jelly":"Jellies and Pickles","Pickles":"Jellies and Pickles",
  "Wild Seeds (Sp)":"Spring Seeds","Wild Seeds (Su)":"Summer Seeds","Wild Seeds (Fa)":"Fall Seeds","Wild Seeds (Wi)":"Winter Seeds"};
 return aliases[name] || name;
}
function itemWikiUrl(mode,bundle,name) {
 const clean=cleanWikiName(name);
 if(clean==="G") return bundleWikiUrl(mode,bundle);
 return (mode!=="vanilla" && mode!=="remixed" && expandedItems.has(clean) ? expandedWiki : vanillaWiki)+wikiSlug(clean);
}
function perfectionWikiUrl(category,name) {
 if(category.id==="stardrops") return vanillaWiki+"Stardrop#Locations";
 if(["monsters","walnuts"].includes(category.id)) return vanillaWiki+category.source;
 if(category.id==="friends") name=name.replace(/ \(.*? hearts?\)$/i,"");
 if(category.id==="craft" && /^Transmute/.test(name)) return vanillaWiki+category.source;
 return vanillaWiki+wikiSlug(cleanWikiName(name));
}
function wikiIcon(node,url,title) {
 const link=document.createElement("a");
 link.className="wiki-icon-link";
 link.href=url; link.target="_blank"; link.rel="noopener noreferrer";
 link.setAttribute("aria-label","Open "+title+" on wiki (new tab)");
 if(node.dataset.tooltipTitle) link.dataset.tooltipTitle=node.dataset.tooltipTitle;
 if(node.dataset.wikiSource) link.dataset.wikiSource=node.dataset.wikiSource;
 if(node.hasAttribute("aria-description")) link.setAttribute("aria-description",node.getAttribute("aria-description"));
 node.removeAttribute("tabindex");
 link.append(node);
 link.addEventListener("click",event=>{event.stopPropagation();hideSources();});
 return link;
}
function setupBundle(bundle) {
  const card = document.getElementById(bundle.id);
  delete card.dataset.unmatched;
  card.dataset.required = bundle.required;
  card.dataset.bundleName = bundle.title;
  card.querySelector(".small-container")?.remove();
  card.hidden = false;
  const title = card.querySelector(".medium-title");
  const count = document.createElement("span");
  const [color, reward, hardReward, hardColor] = bundle.rewardOverride || bundleRewards[bundle.id];
  const hard = checklistMode.value === "expanded-hard";
  const variant = hard && hardColor ? hardColor : color;
  title.dataset.bundleColor = variant;
  const emblem = document.createElement("img");
  emblem.className = "bundle-reward-icon";
  emblem.loading = "lazy";
  setSpriteImage(emblem, new URL("BundleIcons/" + variant + ".png", appRoot).href);
  emblem.alt = "Bundle reward";
  emblem.tabIndex = 0;
  emblem.dataset.tooltipTitle = bundle.title + " reward";
  emblem.setAttribute("aria-description", hard ? hardReward : reward);
  emblem.dataset.wikiSource = checklistMode.value === "remixed" ? "Stardew Valley Wiki / installed Remixed data" : checklistMode.value === "vanilla" ? "Stardew Valley Wiki: Bundles" : (bundle.id === "box3-m3" && !hard ? "Installed SVE bundle data (wiki differs)" : !hard && ["box2-m5","box2-m6"].includes(bundle.id) ? "Installed SVE bundle data (wiki: Pantry)" : "Stardew Valley Expanded Wiki / mod data");
  count.className = "bundle-count";
  title.replaceChildren(wikiIcon(emblem, bundle.wikiUrl || bundleWikiUrl(checklistMode.value,bundle.id),bundle.title+" reward"), document.createTextNode(bundle.title), count);
  const items = document.createElement("div");
  items.className = "small-container";
  card.append(items);

  function updateCount() {
    const checked = items.querySelectorAll(".completed").length;
    count.textContent = `${Math.min(checked, bundle.required)}/${bundle.required}`;
    card.classList.toggle("complete", checked >= bundle.required);
  }

  for (const item of bundle.items) {
    const button = document.createElement("div");
    button.className = "small-box";
    button.id = item.id;
    button.dataset.seasons = item.season.join(" ");
    button.style.setProperty("--item-color", item.color || "#aab0ba");
    button.classList.toggle("completed", saved.includes(item.id));
    const itemUrl = itemWikiUrl(checklistMode.value,bundle.id,item.name);
    button.dataset.tooltipTitle = item.name === "G" ? item.amount.toLocaleString("en-US")+"g" : item.name;

    const img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    if (item.image) setSpriteImage(img, item.image);
    img.alt = "";
    img.className = "small-box-img";
    const label = document.createElement("button");
    label.type = "button";
    label.setAttribute("aria-pressed", saved.includes(item.id));
    label.className = "small-box-label";
    label.textContent = item.name === "G" ? item.amount.toLocaleString("en-US") + "g"
      : item.amount > 1 ? `${item.amount} × ${item.name}` : item.name;
    const qualityMatch = item.name.match(/^(Gold|Silver) quality /);
    if (qualityMatch) {
      const crop = document.createElement("span");
      crop.className = qualityMatch[1] === "Silver" ? "gold-crop silver-crop" : "gold-crop";
      if (item.image) { crop.append(img); button.append(wikiIcon(crop,itemUrl,item.name)); }
      const quality = document.createElement("span");
      quality.className = "quality";
      quality.textContent = qualityMatch[0];
      label.replaceChildren(item.amount > 1 ? item.amount + " × " : "", quality, item.name.slice(quality.textContent.length));
      label.setAttribute("aria-label", label.textContent);
    } else {
      if (item.image) button.append(wikiIcon(img,itemUrl,item.name));
    }
    button.append(label);
    items.append(button);

    if (item.tooltipText || item.name === "G") {
      button.setAttribute("aria-description", item.tooltipText || "Donate the listed amount of gold to finish this bundle.");
      label.setAttribute("aria-description",button.getAttribute("aria-description"));
      button.dataset.wikiSource = ["vanilla","remixed"].includes(checklistMode.value) ? "Stardew Valley Wiki" : itemUrl.startsWith(expandedWiki) ? "Stardew Valley Expanded Wiki" : "Stardew Valley Wiki / Expanded bundle data";
    }
    let lastPointerClick = -Infinity;
    button.addEventListener("click", event => {
      // Ignore rapid duplicate pointer clicks on this item, keeping keyboard activation immediate.
      if (event.detail > 0) {
        if (event.timeStamp - lastPointerClick < 150) return;
        lastPointerClick = event.timeStamp;
      }
      label.setAttribute("aria-pressed", button.classList.toggle("completed"));
      updateCount();
      if (checklistMode.value==="remixed") {
        const next=new Set(saved);
        if (button.classList.contains("completed")) next.add(item.id); else next.delete(item.id);
        saved=[...next];
      } else saved = Array.from(document.querySelectorAll(".small-box.completed"), el => el.id);
      progressByMode.set(storageKey, saved);
      try {
        localStorage.setItem(storageKey, JSON.stringify(saved));
        canSave = true;
      } catch {
        canSave = false;
      }
      updateProgress();
    });
  }
  updateCount();
}

// --- Start of Crafts Room (BB1) Code ---
  

const craftsRoomData = [
  {
    id: "box1",
    title: "Crafts Room",
    bundles: [
      {
        id: "box1-m1",
        title: "Spring Foraging",
        required: 4,
        items: [
          { id: "box1-m1-s1", name: "Wild Horseradish", season: [SEASONS.SPRING], amount: 1, image: "Spring_Foraging/Wild_Horseradish.png", color: "#ede0bd", tooltipText: "Foraging in Spring OR Spring Seeds (25%)", completed: false},
          { id: "box1-m1-s2", name: "Daffodil", season: [SEASONS.SPRING], amount: 1, image: "Spring_Foraging/Daffodil.png", color: "#eac45a", tooltipText: "Foraging in Spring OR Spring Seeds (25%) OR Pierre's shop during Flower Dance", completed: false},
          { id: "box1-m1-s3", name: "Leek", season: [SEASONS.SPRING], amount: 1, image: "Spring_Foraging/Leek.png", color: "#ede0bd", tooltipText: "Foraging in Spring OR Spring Seeds (25%)", completed: false},
          { id: "box1-m1-s4", name: "Dandelion", season: [SEASONS.SPRING], amount: 1, image: "Spring_Foraging/Dandelion.png", color: "#eac45a", tooltipText: "Foraging in Spring OR Spring Seeds (25%) OR Pierre's shop during Flower Dance", completed: false},
        ],
      },

      {
        id: "box1-m2",
        title: "Summer Foraging",
        required: 4,
        items: [
          { id: "box1-m2-s1", name: "Grape", season: [SEASONS.SUMMER, SEASONS.FALL], amount: 1, image: "Summer_Foraging/Grape.png", color: "#ac86d4", tooltipText: "Foraging in Summer OR Summer Seeds (33%) OR Grape Starter (Fall Crop)", completed: false},
          { id: "box1-m2-s2", name: "Spice Berry", season: [SEASONS.SUMMER], amount: 1, image: "Summer_Foraging/Spice_Berry.png", color: "#ee984c", tooltipText: "Foraging in Summer OR Summer Seeds (33%) OR Fruit Bat Cave", completed: false},
          { id: "box1-m2-s3", name: "Sweet Pea", season: [SEASONS.SUMMER], amount: 1, image: "Summer_Foraging/Sweet_Pea.png", color: "#e087b0", tooltipText: "Foraging in Summer OR Summer Seeds (33%)", completed: false},
          { id: "box1-m2-s4", name: "Red Baneberry", season: [SEASONS.SUMMER], amount: 1, image: "Summer_Foraging/Red_Baneberry.png", color: "#d85d55", tooltipText: "Foraging in Secret Woods during Summer", completed: false},
        ],
      },

      {
        id: "box1-m3",
        title: "Fall Foraging",
        required: 5,
        items: [
          { id: "box1-m3-s1", name: "Common Mushroom", season: [SEASONS.FALL], amount: 1, image: "Fall_Foraging/Common_Mushroom.png", color: "#bd9169", tooltipText: "Foraging in Fall OR Fall Seeds (25%)", completed: false},
          { id: "box1-m3-s2", name: "Wild Plum", season: [SEASONS.FALL], amount: 1, image: "Fall_Foraging/Wild_Plum.png", color: "#e087b0", tooltipText: "Foraging in Fall OR Fall Seeds (25%)", completed: false},
          { id: "box1-m3-s3", name: "Hazelnut", season: [SEASONS.FALL], amount: 1, image: "Fall_Foraging/Hazelnut.png", color: "#bd9169", tooltipText: "Foraging in Fall OR Fall Seeds (25%)", completed: false},
          { id: "box1-m3-s4", name: "Blackberry", season: [SEASONS.FALL], amount: 1, image: "Fall_Foraging/Blackberry.png", color: "#ac86d4", tooltipText: "Foraging in Fall OR Fall Seeds (25%)", completed: false},
          { id: "box1-m3-s5", name: "Mushroom Colony", season: [SEASONS.FALL], amount: 1, image: "Fall_Foraging/Mushroom_Colony.png", color: "#ee984c", tooltipText: "Foraging in Fall (Secret Woods / West Cindersap / Jumino Woods)", completed: false},
        ],
      },

      {
        id: "box1-m4",
        title: "Winter Foraging",
        required: 5,
        items: [
          { id: "box1-m4-s1", name: "Winter Root", season: [SEASONS.WINTER], amount: 1, image: "Winter_Foraging/Winter_Root.png", color: "#ee984c", tooltipText: "Foraging in Winter OR Winter Seeds (25%) OR Winter Tilling", completed: false},
          { id: "box1-m4-s2", name: "Crystal Fruit", season: [SEASONS.WINTER], amount: 1, image: "Winter_Foraging/Crystal_Fruit.png", color: "#7aa7dc", tooltipText: "Foraging in Winter OR Winter Seeds (25%)", completed: false},
          { id: "box1-m4-s3", name: "Snow Yam", season: [SEASONS.WINTER], amount: 1, image: "Winter_Foraging/Snow_Yam.png", color: "#ede0bd", tooltipText: "Foraging in Winter OR Winter Seeds (25%) OR Winter Tilling", completed: false},
          { id: "box1-m4-s4", name: "Crocus", season: [SEASONS.WINTER], amount: 1, image: "Winter_Foraging/Crocus.png", color: "#ac86d4", tooltipText: "Foraging in Winter OR Winter Seeds (25%)", completed: false},
          { id: "box1-m4-s5", name: "Bearberry", season: [SEASONS.WINTER], amount: 1, image: "Winter_Foraging/Bearberry.png", color: "#d85d55", tooltipText: "Foraging in Secret Woods during Winter", completed: false},
        ],
      },

      {
        id: "box1-m5",
        title: "Construction",
        required: 4,
        items: [
          { id: "box1-m5-s1", name: "Wood", season: [SEASONS.ANY], amount: 499, image: "Construction/Wood.png", color: "#bd9169", tooltipText: "Chopping trees OR Crates in mines", completed: false},
          { id: "box1-m5-s2", name: "Clay", season: [SEASONS.ANY], amount: 10, image: "Construction/Clay.png", color: "#bd9169", tooltipText: "Tilling ground", completed: false},
          { id: "box1-m5-s3", name: "Stone", season: [SEASONS.ANY], amount: 199, image: "Construction/Stone.png", color: "#aab0ba", tooltipText: "Mining rocks", completed: false},
          { id: "box1-m5-s4", name: "Hardwood", season: [SEASONS.ANY], amount: 30, image: "Construction/Hardwood.png", color: "#d85d55", tooltipText: "Mahogany Trees OR Large Stumps/Logs OR Crates in mines", completed: false},
        ],
      },

      {
        id: "box1-m6",
        title: "Exotic Foraging",
        required: 8,
        items: [
          { id: "box1-m6-s1", name: "Coconut", season: [SEASONS.ANY], amount: 1, image: "Exotic_Foraging/Coconut.png", color: "#bd9169", tooltipText: "Foraging in Calico Desert", completed: false},
          { id: "box1-m6-s2", name: "Cactus Fruit", season: [SEASONS.ANY], amount: 1, image: "Exotic_Foraging/Cactus_Fruit.png", color: "#85c47a", tooltipText: "Foraging in Calico Desert", completed: false},
          { id: "box1-m6-s3", name: "Cave Carrot", season: [SEASONS.ANY], amount: 1, image: "Exotic_Foraging/Cave_Carrot.png", color: "#ee984c", tooltipText: "Tilling in mines", completed: false},
          { id: "box1-m6-s4", name: "Red Mushroom", season: [SEASONS.ANY], amount: 1, image: "Exotic_Foraging/Red_Mushroom.png", color: "#d85d55", tooltipText: "Foraging in caves OR Secret Woods OR Mushroom Cave on Farm", completed: false},
          { id: "box1-m6-s5", name: "Purple Mushroom", season: [SEASONS.ANY], amount: 1, image: "Exotic_Foraging/Purple_Mushroom.png", color: "#ac86d4", tooltipText: "Foraging in caves OR Mushroom Cave on Farm (rare)", completed: false},
          { id: "box1-m6-s6", name: "Fir Wax", season: [SEASONS.ANY], amount: 1, image: "Exotic_Foraging/Fir_Wax.png", color: "#eac45a", tooltipText: "Placing Tapper on Fir Tree OR Sold from Bear", completed: false},
          { id: "box1-m6-s7", name: "Birch Water", season: [SEASONS.ANY], amount: 1, image: "Exotic_Foraging/Birch_Water.png", color: "#6fc8c3", tooltipText: "Placing Tapper on Birch Tree OR Sold from Bear", completed: false},
          { id: "box1-m6-s8", name: "Pine Tar", season: [SEASONS.ANY], amount: 1, image: "Exotic_Foraging/Pine_Tar.png", color: "#ee984c", tooltipText: "Placing Tapper on Pine Tree OR Sold from Bear", completed: false},
          { id: "box1-m6-s9", name: "Poison Mushroom", season: [SEASONS.SUMMER, SEASONS.FALL], amount: 1, image: "Exotic_Foraging/Poison_Mushroom.png", color: "#ac86d4", tooltipText: "Foraging in Secret Woods in Summer/Fall", completed: false},
        ],
      },
    ],
  },
];

// --- End of Crafts Room (BB1) Code ---

  
// --- Start of Pantry (BB2) Code ---
const pantryData = [
  {
    id: "box2",
    title: "Pantry",
    bundles: [
      {
        id: "box2-m1",
        title: "Spring Crops",
        required: 5,
        items: [
          { id: "box2-m1-s1", name: "Parsnip", amount: 1, image: "Spring_Crops/Parsnip.png", color: "#ede0bd", tooltipText: "Spring Crop", season: [SEASONS.SPRING], completed: false},
          { id: "box2-m1-s2", name: "Green Bean", amount: 1, image: "Spring_Crops/Green_Bean.png", color: "#85c47a", tooltipText: "Spring Crop", season: [SEASONS.SPRING], completed: false},
          { id: "box2-m1-s3", name: "Cauliflower", amount: 1, image: "Spring_Crops/Cauliflower.png", color: "#ede0bd", tooltipText: "Spring Crop", season: [SEASONS.SPRING], completed: false},
          { id: "box2-m1-s4", name: "Potato", amount: 1, image: "Spring_Crops/Potato.png", color: "#bd9169", tooltipText: "Spring Crop", season: [SEASONS.SPRING], completed: false},
          { id: "box2-m1-s5", name: "Cucumber", amount: 1, image: "Spring_Crops/Cucumber.png", color: "#85c47a", tooltipText: "Spring Crop", season: [SEASONS.SPRING], completed: false}
        ]
      },
      {
        id: "box2-m2",
        title: "Summer Crops",
        required: 5,
        items: [
          { id: "box2-m2-s1", name: "Tomato", amount: 1, image: "Summer_Crops/Tomato.png", color: "#d85d55", tooltipText: "Summer Crop", season: [SEASONS.SUMMER], completed: false},
          { id: "box2-m2-s2", name: "Hot Pepper", amount: 1, image: "Summer_Crops/Hot_Pepper.png", color: "#d85d55", tooltipText: "Summer Crop", season: [SEASONS.SUMMER], completed: false},
          { id: "box2-m2-s3", name: "Blueberry", amount: 1, image: "Summer_Crops/Blueberry.png", color: "#7aa7dc", tooltipText: "Summer Crop", season: [SEASONS.SUMMER], completed: false},
          { id: "box2-m2-s4", name: "Melon", amount: 1, image: "Summer_Crops/Melon.png", color: "#e087b0", tooltipText: "Summer Crop", season: [SEASONS.SUMMER], completed: false},
          { id: "box2-m2-s5", name: "Butternut Squash", amount: 1, image: "Summer_Crops/Butternut_Squash.png", color: "#ee984c", tooltipText: "Summer Crop", season: [SEASONS.SUMMER], completed: false}
        ]
      },
      {
        id: "box2-m3",
        title: "Fall Crops",
        required: 5,
        items: [
          { id: "box2-m3-s1", name: "Corn", amount: 1, image: "Fall_Crops/Corn.png", color: "#eac45a", tooltipText: "Summer Crop OR Fall Crop", season: [SEASONS.SUMMER, SEASONS.FALL], completed: false},
          { id: "box2-m3-s2", name: "Eggplant", amount: 1, image: "Fall_Crops/Eggplant.png", color: "#ac86d4", tooltipText: "Fall Crop", season: [SEASONS.FALL], completed: false},
          { id: "box2-m3-s3", name: "Pumpkin", amount: 1, image: "Fall_Crops/Pumpkin.png", color: "#ee984c", tooltipText: "Fall Crop", season: [SEASONS.FALL], completed: false},
          { id: "box2-m3-s4", name: "Yam", amount: 1, image: "Fall_Crops/Yam.png", color: "#bd9169", tooltipText: "Fall Crop", season: [SEASONS.FALL], completed: false},
          { id: "box2-m3-s5", name: "Sweet Potato", amount: 1, image: "Fall_Crops/Sweet_Potato.png", color: "#d85d55", tooltipText: "Fall Crop", season: [SEASONS.FALL], completed: false}
        ]
      },
      {
        id: "box2-m4",
        title: "Quality Crops",
        required: 5,
        items: [
          { id: "box2-m4-s1", name: "Gold quality Parsnip", amount: 5, image: "Quality_Crops/Parsnip(1).png", color: "#ede0bd", tooltipText: "Spring Crop", season: [SEASONS.SPRING], completed: false},
          { id: "box2-m4-s2", name: "Gold quality Melon", amount: 5, image: "Quality_Crops/Melon(1).png", color: "#e087b0", tooltipText: "Summer Crop", season: [SEASONS.SUMMER], completed: false},
          { id: "box2-m4-s3", name: "Gold quality Pumpkin", amount: 5, image: "Quality_Crops/Pumpkin(1).png", color: "#ee984c", tooltipText: "Fall Crop", season: [SEASONS.FALL], completed: false},
          { id: "box2-m4-s4", name: "Gold quality Corn", amount: 5, image: "Quality_Crops/Corn(1).png", color: "#eac45a", tooltipText: "Summer Crop OR Fall Crop", season: [SEASONS.SUMMER, SEASONS.FALL], completed: false},
          { id: "box2-m4-s5", name: "Gold quality Cucumber", amount: 5, image: "Quality_Crops/Cucumber(1).png", color: "#85c47a", tooltipText: "Spring Crop", season: [SEASONS.SPRING], completed: false},
          { id: "box2-m4-s6", name: "Gold quality Butternut Squash", amount: 5, image: "Quality_Crops/Butternut_Squash(1).png", color: "#ee984c", tooltipText: "Summer Crop", season: [SEASONS.SUMMER], completed: false},
          { id: "box2-m4-s7", name: "Gold quality Sweet Potato", amount: 5, image: "Quality_Crops/Sweet_Potato(1).png", color: "#d85d55", tooltipText: "Fall Crop", season: [SEASONS.FALL], completed: false}
        ]
      },
      {
        id: "box2-m5",
        title: "Animal",
        required: 5,
        items: [
          { id: "box2-m5-s1", name: "Large Milk", amount: 1, image: "Animal/Large_Milk.png", color: "#ede0bd", tooltipText: "Happy Cows", season: [SEASONS.ANY], completed: false},
          { id: "box2-m5-s2", name: "Large Goat Milk", amount: 1, image: "Animal/Large_Goat_Milk.png", color: "#ede0bd", tooltipText: "Happy Goats", season: [SEASONS.ANY], completed: false},
          { id: "box2-m5-s3", name: "Wool", amount: 1, image: "Animal/Wool.png", color: "#ede0bd", tooltipText: "Rabbits OR Sheep", season: [SEASONS.ANY], completed: false},
          { id: "box2-m5-s4", name: "Duck Egg", amount: 1, image: "Animal/Duck_Egg.png", color: "#ede0bd", tooltipText: "Ducks", season: [SEASONS.ANY], completed: false},
          { id: "box2-m5-s5", name: "Large Egg (white)", amount: 1, image: "Animal/Large_Egg.png", color: "#ede0bd", tooltipText: "Happy White Chickens", season: [SEASONS.ANY], completed: false},
          { id: "box2-m5-s6", name: "Large Egg (brown)", amount: 1, image: "Animal/Large_Brown_Egg.png", color: "#bd9169", tooltipText: "Happy Brown Chickens", season: [SEASONS.ANY], completed: false}
        ]
      },
      {
        id: "box2-m6",
        title: "Artisan",
        required: 8,
        items: [
          { id: "box2-m6-s1", name: "Truffle Oil", amount: 1, image: "Artisan/Truffle_Oil.png", color: "#ee984c", tooltipText: "Truffle (from pigs) in Oil Maker", season: [SEASONS.ANY], completed: false},
          { id: "box2-m6-s2", name: "Cloth", amount: 1, image: "Artisan/Cloth.png", color: "#ede0bd", tooltipText: "Wool in Loom", season: [SEASONS.ANY], completed: false},
          { id: "box2-m6-s3", name: "Goat Cheese", amount: 1, image: "Artisan/Goat_Cheese.png", color: "#ede0bd", tooltipText: "Goat Milk in Cheese Press", season: [SEASONS.ANY], completed: false},
          { id: "box2-m6-s4", name: "Cheese", amount: 1, image: "Artisan/Cheese.png", color: "#eac45a", tooltipText: "Milk in Cheese Press", season: [SEASONS.ANY], completed: false},
          { id: "box2-m6-s5", name: "Honey", amount: 1, image: "Artisan/Honey.png", color: "#eac45a", tooltipText: "Bee House (Except in Winter)", season: [SEASONS.SPRING, SEASONS.SUMMER, SEASONS.FALL], completed: false},
          { id: "box2-m6-s6", name: "Jelly", amount: 1, image: "Artisan/Jelly.png", color: "#d85d55", tooltipText: "Putting any fruit into a Preserves Jar", season: [SEASONS.ANY], completed: false},
          { id: "box2-m6-s7", name: "Apricot", amount: 1, image: "Artisan/Apricot.png", color: "#ee984c", tooltipText: "Apricot Tree (During Spring) OR Fruit Bat Farm Cave", season: [SEASONS.SPRING], completed: false},
          { id: "box2-m6-s8", name: "Orange", amount: 1, image: "Artisan/Orange.png", color: "#ee984c", tooltipText: "Orange Tree (During Summer) OR Fruit Bat Farm Cave", season: [SEASONS.SUMMER], completed: false},
          { id: "box2-m6-s9", name: "Pear", amount: 1, image: "Artisan/Pear.png", color: "#85c47a", tooltipText: "Pear Tree (During Spring)", season: [SEASONS.SPRING], completed: false},
          { id: "box2-m6-s10", name: "Nectarine", amount: 1, image: "Artisan/Nectarine.png", color: "#d85d55", tooltipText: "Nectarine Tree (During Summer)", season: [SEASONS.SUMMER], completed: false},
          { id: "box2-m6-s11", name: "Butter", amount: 1, image: "Artisan/Butter.png", color: "#eac45a", tooltipText: "Any Milk into Butter Churner", season: [SEASONS.ANY], completed: false}
        ]
      }
    ]
  }
];

// --- End of Pantry (BB2) Code ---

  
  
  
// --- Start of Fish Tank (BB3) Code ---
const fishTankData = [
  {
    id: "box3",
    title: "Fish Tank",
    bundles: [
      {
        id: "box3-m1",
        title: "River Fish",
        required: 6,
        items: [
          { id: "box3-m1-s1", name: "Sunfish", season: [SEASONS.SPRING, SEASONS.SUMMER], amount: 1, image: "River_Fish/Sunfish.png", color: "#bd9169", tooltipText: "Spring / Summer | Rivers | Not Raining | Before 7pm", completed: false},
          { id: "box3-m1-s2", name: "Catfish", season: [SEASONS.SPRING, SEASONS.FALL, SEASONS.ANY], amount: 1, image: "River_Fish/Catfish.png", color: "#e087b0", tooltipText: "Spring/Fall | Rivers | Rain | 6am-midnight OR Summer | Secret Woods/Witch's Swamp | Rain OR Winter with Rain Totem", completed: false},
          { id: "box3-m1-s3", name: "Shad", season: [SEASONS.SPRING, SEASONS.SUMMER, SEASONS.FALL], amount: 1, image: "River_Fish/Shad.png", color: "#85c47a", tooltipText: "Not Winter | Rivers | Raining | 9am - 2am", completed: false},
          { id: "box3-m1-s4", name: "Tiger Trout", season: [SEASONS.FALL, SEASONS.WINTER], amount: 1, image: "River_Fish/Tiger_Trout.png", color: "#bd9169", tooltipText: "Fall / Winter | Rivers | Any Weather | Before 7pm", completed: false},
          { id: "box3-m1-s5", name: "Minnow", season: [SEASONS.ANY], amount: 1, image: "River_Fish/Minnow.png", color: "#bd9169", tooltipText: "Any Season | Any Freshwater (except Adventurer's Summit & Farm) | Any Weather| Before 6pm OR Not Winter | Any Freshwater | Any Weather | Before 6pm", completed: false},
          { id: "box3-m1-s6", name: "Goldfish", season: [SEASONS.SPRING], amount: 1, image: "River_Fish/Goldfish.png", color: "#ee984c", tooltipText: "Spring | Bluemoon Vineyard River / Pelican Town | Sunny Weather | 10am - 5pm", completed: false},
        ],
      },
      {
        id: "box3-m2",
        title: "Lake Fish",
        required: 5,
        items: [
          { id: "box3-m2-s1", name: "Largemouth Bass", season: [SEASONS.ANY], amount: 1, image: "Lake_Fish/Largemouth_Bass.png", color: "#85c47a", tooltipText: "Any Season | Mountain Lake | Any Weather | Before 7pm", completed: false},
          { id: "box3-m2-s2", name: "Carp", season: [SEASONS.ANY, SEASONS.SPRING, SEASONS.SUMMER, SEASONS.FALL], amount: 1, image: "Lake_Fish/Carp.png", color: "#ee984c", tooltipText: "Any Season | Secret Woods / Sewers | Any Weather | All Day OR Not Winter | Mountain Lake | Any Weather | All Day", completed: false},
          { id: "box3-m2-s3", name: "Bullhead", season: [SEASONS.ANY], amount: 1, image: "Lake_Fish/Bullhead.png", color: "#bd9169", tooltipText: "Any Season | Mountain Lake | Any Weather | All Day", completed: false},
          { id: "box3-m2-s4", name: "Sturgeon", season: [SEASONS.SUMMER, SEASONS.WINTER], amount: 1, image: "Lake_Fish/Sturgeon.png", color: "#6fc8c3", tooltipText: "Summer / Winter | Mountain Lake | Any Weather | Before 7pm", completed: false},
          { id: "box3-m2-s5", name: "Tadpole", season: [SEASONS.SPRING], amount: 1, image: "Lake_Fish/Tadpole.png", color: "#aab0ba", tooltipText: "Spring | Mountain Lake | Any Weather | All Day", completed: false},
        ],
      },
      {
        id: "box3-m3",
        title: "Ocean Fish",
        required: 5,
        items: [
          { id: "box3-m3-s1", name: "Sardine", season: [SEASONS.SPRING, SEASONS.FALL, SEASONS.WINTER], amount: 1, image: "Ocean_Fish/Sardine.png", color: "#7aa7dc", tooltipText: "Not Summer | Ocean | Any Weather | Before 7pm", completed: false},
          { id: "box3-m3-s2", name: "Tuna", season: [SEASONS.SUMMER, SEASONS.WINTER], amount: 1, image: "Ocean_Fish/Tuna.png", color: "#7aa7dc", tooltipText: "Summer / Winter | Ocean | Any Weather | Before 7pm", completed: false},
          { id: "box3-m3-s3", name: "Red Snapper", season: [SEASONS.SUMMER, SEASONS.FALL, SEASONS.WINTER], amount: 1, image: "Ocean_Fish/Red_Snapper.png", color: "#d85d55", tooltipText: "Summer/Fall or Winter with Rain Totem | Ocean | Rain | 6am-7pm", completed: false},
          { id: "box3-m3-s4", name: "Tilapia", season: [SEASONS.SUMMER, SEASONS.FALL], amount: 1, image: "Ocean_Fish/Tilapia.png", color: "#d85d55", tooltipText: "Summer / Fall | Ocean | Any Weather | Before 2pm", completed: false},
          { id: "box3-m3-s5", name: "Starfish", season: [SEASONS.SPRING, SEASONS.SUMMER, SEASONS.WINTER], amount: 1, image: "Ocean_Fish/Starfish.png", color: "#e087b0", tooltipText: "Not Fall | Beach (Ocean) | Any Weather | Before 10pm", completed: false},
        ],
      },
      {
        id: "box3-m4",
        title: "Night Fishing",
        required: 4,
        items: [
          { id: "box3-m4-s1", name: "Walleye", season: [SEASONS.FALL, SEASONS.WINTER], amount: 1, image: "Night_Fishing/Walleye.png", color: "#eac45a", tooltipText: "Fall or Winter with Rain Totem | Rivers / Mountain Lake / Cindersap Forest Pond | Rain | 12pm-2am", completed: false},
          { id: "box3-m4-s2", name: "Bream", season: [SEASONS.ANY], amount: 1, image: "Night_Fishing/Bream.png", color: "#7aa7dc", tooltipText: "Any Season | Rivers | Any Weather | 6pm-2am", completed: false},
          { id: "box3-m4-s3", name: "Eel", season: [SEASONS.SPRING, SEASONS.FALL], amount: 1, image: "Night_Fishing/Eel.png", color: "#bd9169", tooltipText: "Spring / Fall | Ocean | Rain | 4pm-2am", completed: false},
          { id: "box3-m4-s4", name: "Frog", season: [SEASONS.SPRING, SEASONS.SUMMER], amount: 1, image: "Night_Fishing/Frog.png", color: "#85c47a", tooltipText: "Spring / Summer | Mountain Lake | Rain | 6pm-2am", completed: false},
        ],
      },
      {
        id: "box3-m5",
        title: "Crab Pot",
        required: 5,
        items: [
          { id: "box3-m5-s1", name: "Lobster", season: [SEASONS.ANY], amount: 1, image: "Crab_Pot/Lobster.png", color: "#d85d55", tooltipText: "Any Season | Crab Pots: Saltwater", completed: false},
          { id: "box3-m5-s2", name: "Crayfish", season: [SEASONS.ANY], amount: 1, image: "Crab_Pot/Crayfish.png", color: "#aab0ba", tooltipText: "Any Season | Crab Pots: Freshwater", completed: false},
          { id: "box3-m5-s3", name: "Crab", season: [SEASONS.ANY], amount: 1, image: "Crab_Pot/Crab.png", color: "#d85d55", tooltipText: "Any Season | Crab Pots: Saltwater OR Occasionally dropped by (Rock/Lava) Crabs in Mines", completed: false},
          { id: "box3-m5-s4", name: "Cockle", season: [SEASONS.ANY], amount: 1, image: "Crab_Pot/Cockle.png", color: "#aab0ba", tooltipText: "Any Season | Crab Pots: Saltwater OR Beach Foraging", completed: false},
          { id: "box3-m5-s5", name: "Mussel", season: [SEASONS.ANY], amount: 1, image: "Crab_Pot/Mussel.png", color: "#7aa7dc", tooltipText: "Any Season | Crab Pots: Saltwater OR Beach Foraging", completed: false},
          { id: "box3-m5-s6", name: "Shrimp", season: [SEASONS.ANY], amount: 1, image: "Crab_Pot/Shrimp.png", color: "#d85d55", tooltipText: "Any Season | Crab Pots: Saltwater", completed: false},
          { id: "box3-m5-s7", name: "Snail", season: [SEASONS.ANY], amount: 1, image: "Crab_Pot/Snail.png", color: "#85c47a", tooltipText: "Any Season | Crab Pots: Freshwater", completed: false},
          { id: "box3-m5-s8", name: "Periwinkle", season: [SEASONS.ANY], amount: 1, image: "Crab_Pot/Periwinkle.png", color: "#6fc8c3", tooltipText: "Any Season | Crab Pots: Freshwater", completed: false},
          { id: "box3-m5-s9", name: "Oyster", season: [SEASONS.ANY], amount: 1, image: "Crab_Pot/Oyster.png", color: "#aab0ba", tooltipText: "Any Season | Crab Pots: Saltwater OR Beach Foraging", completed: false},
          { id: "box3-m5-s10", name: "Clam", season: [SEASONS.ANY], amount: 1, image: "Crab_Pot/Clam.png", color: "#6fc8c3", tooltipText: "Any Season | Crab Pots: Saltwater OR Beach Foraging", completed: false},
        ],
      },
      {
        id: "box3-m6",
        title: "Specialty Fish",
        required: 6,
        items: [
          { id: "box3-m6-s1", name: "Pufferfish", season: [SEASONS.SUMMER], amount: 1, image: "Specialty_Fish/Pufferfish.png", color: "#eac45a", tooltipText: "Summer | Ocean | Sunny | 12pm-4pm OR Traveling Cart", completed: false},
          { id: "box3-m6-s2", name: "Ghostfish", season: [SEASONS.ANY], amount: 1, image: "Specialty_Fish/Ghostfish.png", color: "#ee984c", tooltipText: "Any Season | Floor (20/60) in Mines | All Day OR Traveling Cart", completed: false},
          { id: "box3-m6-s3", name: "Sandfish", season: [SEASONS.ANY], amount: 1, image: "Specialty_Fish/Sandfish.png", color: "#ee984c", tooltipText: "Any Season | The Desert | Before 8pm OR Traveling Cart", completed: false},
          { id: "box3-m6-s4", name: "Woodskip", season: [SEASONS.ANY], amount: 1, image: "Specialty_Fish/Woodskip.png", color: "#d85d55", tooltipText: "Any Season | Secret Woods | Any Weather | All Day OR Traveling Cart", completed: false},
          { id: "box3-m6-s5", name: "King Salmon", season: [SEASONS.SPRING, SEASONS.SUMMER], amount: 1, image: "Specialty_Fish/King_Salmon.png", color: "#d85d55", tooltipText: "Spring / Summer | Bottom of Forest West | Any Weather | Before 8pm", completed: false},
          { id: "box3-m6-s6", name: "Butterfish", season: [SEASONS.SPRING, SEASONS.SUMMER, SEASONS.FALL], amount: 1, image: "Specialty_Fish/Butterfish.png", color: "#eac45a", tooltipText: "Not Winter | Shearwater Bridge | Sunny | All Day OR Summer | Forest West | Sunny | All Day", completed: false},
        ],
      },
    ],
  },
];

// --- End of Fish Tank (BB3) Code ---

  
  
  
// --- Boiler Room (BB4) small boxes generation ---
const boilerRoomData = [
  {
    id: "box4",
    title: "Boiler Room",
    bundles: [
      {
        id: "box4-m1",
        title: "Blacksmith's",
        required: 3,
        items: [
          { id: "box4-m1-s1", name: "Copper Bar", season: [SEASONS.ANY], amount: 1, image: "Blacksmith/Copper_Bar.png", color: "#ee984c", tooltipText: "5 Copper into Furnace", completed: false},
          { id: "box4-m1-s2", name: "Iron Bar", season: [SEASONS.ANY], amount: 1, image: "Blacksmith/Iron_Bar.png", color: "#aab0ba", tooltipText: "5 Iron into Furnace", completed: false},
          { id: "box4-m1-s3", name: "Gold Bar", season: [SEASONS.ANY], amount: 1, image: "Blacksmith/Gold_Bar.png", color: "#eac45a", tooltipText: "5 Gold into Furnace", completed: false},
        ],
      },
      {
        id: "box4-m2",
        title: "Geologist's",
        required: 4,
        items: [
          { id: "box4-m2-s1", name: "Quartz", season: [SEASONS.ANY], amount: 1, image: "Gelogist/Quartz.png", color: "#ede0bd", tooltipText: "Foraging in Mines OR Stone Golems (floors 31–39, 10% Chance)", completed: false},
          { id: "box4-m2-s2", name: "Earth Crystal", season: [SEASONS.ANY], amount: 1, image: "Gelogist/Earth_Crystal.png", color: "#ee984c", tooltipText: "Foraging in Mines (floors 1–39) OR Geodes / Omni-Geodes OR Duggies (10% Chance)", completed: false},
          { id: "box4-m2-s3", name: "Frozen Tear", season: [SEASONS.ANY], amount: 1, image: "Gelogist/Frozen_Tear.png", color: "#7aa7dc", tooltipText: "Foraging in Mines (floors 41–79) OR Frozen Geodes / Omni-Geodes OR Dust Mites (2% Chance)", completed: false},
          { id: "box4-m2-s4", name: "Fire Quartz", season: [SEASONS.ANY], amount: 1, image: "Gelogist/Fire_Quartz.png", color: "#d85d55", tooltipText: "Foraging in Mines (floors 80+) OR Magma Geodes / Omni-Geodes", completed: false},
        ],
      },
      {
        id: "box4-m3",
        title: "Adventurer's",
        required: 2,
        items: [
          { id: "box4-m3-s1", name: "Slime", season: [SEASONS.ANY], amount: 99, image: "Adventurer/Slime.png", color: "#85c47a", tooltipText: "Killing Slimes in Mines (Any Floor)", completed: false},
          { id: "box4-m3-s2", name: "Bat Wings", season: [SEASONS.ANY], amount: 10, image: "Adventurer/Bat_Wing.png", color: "#ac86d4", tooltipText: "Killing Bats in Mines (Any Floor past 30)", completed: false},
          { id: "box4-m3-s3", name: "Solar Essence", season: [SEASONS.ANY], amount: 1, image: "Adventurer/Solar_Essence.png", color: "#eac45a", tooltipText: "Ghosts (51–79) OR Metal Heads (81–119) OR Squid Kids (91–119)", completed: false},
          { id: "box4-m3-s4", name: "Void Essence", season: [SEASONS.ANY], amount: 1, image: "Adventurer/Void_Essence.png", color: "#e087b0", tooltipText: "Shadow Brutes / Shamans (Floors 80+)", completed: false},
        ],
      },
    ],
  },
];

// --- Bulletin Board (BB5) small boxes generation ---
const bulletinBoardData = [
  {
    id: "box5",
    title: "Bulletin Board",
    bundles: [
      {
        id: "box5-m1",
        title: "Chef's",
        required: 7,
        items: [
          { id: "box5-m1-s1", name: "Maple Syrup", season: [SEASONS.ANY], amount: 1, image: "Chef/Maple_Syrup.png", color: "#ee984c", tooltipText: "Placing Tapper on Maple Tree OR Sold from Bear", completed: false},
          { id: "box5-m1-s2", name: "Fiddlehead Fern", season: [SEASONS.SUMMER], amount: 1, image: "Chef/Fiddlehead_Fern.png", color: "#85c47a", tooltipText: "Summer | Foraging in Secret Woods", completed: false},
          { id: "box5-m1-s3", name: "Truffle", season: [SEASONS.SPRING, SEASONS.SUMMER, SEASONS.FALL], amount: 1, image: "Chef/Truffle.png", color: "#bd9169", tooltipText: "Not Winter | Happy Pigs outside", completed: false},
          { id: "box5-m1-s4", name: "Poppy", season: [SEASONS.SUMMER], amount: 1, image: "Chef/Poppy.png", color: "#d85d55", tooltipText: "Summer Crop", completed: false},
          { id: "box5-m1-s5", name: "Maki Roll", season: [SEASONS.ANY], amount: 1, image: "Chef/Maki_Roll.png", color: "#85c47a", tooltipText: "Cooking (need recipe from TV Show) OR Occasionally sold by Gus OR Occasionally sold by Krobus on Saturdays", completed: false},
          { id: "box5-m1-s6", name: "Fried Egg", season: [SEASONS.ANY], amount: 1, image: "Chef/Fried_Egg.png", color: "#eac45a", tooltipText: "Cooking OR Occasionally sold by Gus OR Occasionally sold by Krobus on Saturdays", completed: false},
          { id: "box5-m1-s7", name: "Candy", season: [SEASONS.ANY], amount: 1, image: "Chef/Candy.png", color: "#7aa7dc", tooltipText: "Cooking (need recipe sold by Gus)", completed: false},
        ],
      },
      {
        id: "box5-m2",
        title: "Fodder",
        required: 3,
        items: [
          { id: "box5-m2-s1", name: "Wheat", season: [SEASONS.SUMMER, SEASONS.FALL], amount: 10, image: "Fodder/Wheat.png", color: "#eac45a", tooltipText: "Summer and Fall Crop", completed: false},
          { id: "box5-m2-s2", name: "Hay", season: [SEASONS.SPRING, SEASONS.SUMMER, SEASONS.FALL], amount: 10, image: "Fodder/Hay.png", color: "#eac45a", tooltipText: "Not Winter | Scything grass when Silo is on the Farm", completed: false},
          { id: "box5-m2-s3", name: "Apple", season: [SEASONS.FALL], amount: 3, image: "Fodder/Apple.png", color: "#d85d55", tooltipText: "Apple trees during Fall OR Fruit Bat Cave on Farm", completed: false},
        ],
      },
      {
        id: "box5-m3",
        title: "Enchanter's",
        required: 5,
        items: [
          { id: "box5-m3-s1", name: "Oak Resin", season: [SEASONS.ANY], amount: 1, image: "Enchanter/Oak_Resin.png", color: "#85c47a", tooltipText: "Placing Tapper on Oak Tree OR Sold from Bear", completed: false},
          { id: "box5-m3-s2", name: "Wine", season: [SEASONS.ANY], amount: 1, image: "Enchanter/Wine.png", color: "#ac86d4", tooltipText: "Placing Fruit inside a Keg", completed: false},
          { id: "box5-m3-s3", name: "Rabbit's Foot", season: [SEASONS.ANY], amount: 1, image: "Enchanter/Rabbit's_Foot.png", color: "#ede0bd", tooltipText: "Happy Rabbits OR Traveling Cart", completed: false},
          { id: "box5-m3-s4", name: "Pomegranate", season: [SEASONS.FALL, SEASONS.ANY], amount: 1, image: "Enchanter/Pomegranate.png", color: "#d85d55", tooltipText: "Pomegranate trees during Fall OR Fruit Bat Cave on Farm", completed: false},
          { id: "box5-m3-s5", name: "Four Leaf Clover", season: [SEASONS.SPRING, SEASONS.SUMMER], amount: 1, image: "Enchanter/Four_Leaf_Clover.png", color: "#85c47a", tooltipText: "Spring / Summer | Secret Woods", completed: false},
        ],
      },
      {
        id: "box5-m4",
        title: "Field Research",
        required: 5,
        items: [
          { id: "box5-m4-s1", name: "Purple Mushroom", season: [SEASONS.ANY], amount: 1, image: "Field_Research/Purple_Mushroom (1).png", color: "#ac86d4", tooltipText: "Foraging in caves starting floor 81 OR Mushroom Cave on Farm (rare)", completed: false},
          { id: "box5-m4-s2", name: "Nautilus Shell", season: [SEASONS.WINTER], amount: 1, image: "Field_Research/Nautilus_Shell.png", color: "#ee984c", tooltipText: "Winter | Foraging at the Beach", completed: false},
          { id: "box5-m4-s3", name: "Chub", season: [SEASONS.ANY], amount: 1, image: "Field_Research/Chub.png", color: "#aab0ba", tooltipText: "Any Season | Moutain Lake / Forest River | Any Weather | All Day", completed: false},
          { id: "box5-m4-s4", name: "Frozen Geode", season: [SEASONS.ANY], amount: 1, image: "Field_Research/Frozen_Geode.png", color: "#7aa7dc", tooltipText: "Mining in floors 41-79 OR Treasure from fishing", completed: false},
          { id: "box5-m4-s5", name: "Amber", season: [SEASONS.ANY], amount: 1, image: "Field_Research/Amber.png", color: "#ee984c", tooltipText: "Artifact Spots in The Adventures Summit (most common here) / The Mountain / The Railroad / The Mines", completed: false},
        ],
      },
      {
        id: "box5-m5",
        title: "Dye",
        required: 7,
        items: [
          { id: "box5-m5-s1", name: "Red Mushroom", season: [SEASONS.SUMMER, SEASONS.FALL, SEASONS.ANY], amount: 1, image: "Dye/Red_Mushroom (1).png", color: "#d85d55", tooltipText: "Foraging in caves on mushroom floors (chance to spawn starting floor 81) OR Secret Woods Foragable (Summer/Fall) OR Mushroom Cave on Farm", completed: false},
          { id: "box5-m5-s2", name: "Sea Urchin", season: [SEASONS.ANY, SEASONS.SUMMER], amount: 1, image: "Dye/Sea_Urchin.png", color: "#ac86d4", tooltipText: "Any Season | Right of the bridge on the Beach OR Summer | Anywhere on the Beach", completed: false},
          { id: "box5-m5-s3", name: "Sunflower", season: [SEASONS.SUMMER, SEASONS.FALL], amount: 1, image: "Dye/Sunflower.png", color: "#eac45a", tooltipText: "Summer / Fall crop", completed: false},
          { id: "box5-m5-s4", name: "Duck Feather", season: [SEASONS.ANY], amount: 1, image: "Dye/Duck_Feather.png", color: "#85c47a", tooltipText: "Happy Ducks", completed: false},
          { id: "box5-m5-s5", name: "Aquamarine", season: [SEASONS.ANY], amount: 1, image: "Dye/Aquamarine.png", color: "#6fc8c3", tooltipText: "(Gem Nodes / Aquamarine Nodes) after floor 40" },
          { id: "box5-m5-s6", name: "Red Cabbage", season: [SEASONS.SUMMER], amount: 1, image: "Dye/Red_Cabbage.png", color: "#ac86d4", tooltipText: "Summer Crop (sold by Pierre starting year 2) OR seeds sold at Traveling Cart", completed: false},
          { id: "box5-m5-s7", name: "Persimmon", season: [SEASONS.FALL], amount: 1, image: "Dye/Persimmon.png", color: "#ee984c", tooltipText: "Persimmon Trees during Fall", completed: false},
        ],
      },
    ],
  },
];

  //  ‎ 
// --- Start of Vault (BB6) Code ---
const vaultData = [
  {
    id: "box6",
    title: "Vault",
    bundles: [
      {
        id: "box6-m1",
        title: "G #1",
        required: 1,
        items: [
          { id: "box6-m1-s1", name: "G", season: [SEASONS.ANY], amount: 2500, image: "Vault/2500_Bundle.png", color: "#ee984c", tooltipText: " ‎ ", completed: false},
        ],
      },
      {
        id: "box6-m2",
        title: "G #2",
        required: 1,
        items: [
          { id: "box6-m2-s1", name: "G", season: [SEASONS.ANY], amount: 5000, image: "Vault/5000_Bundle.png", color: "#ee984c", tooltipText: " ‎ ", completed: false},
        ],
      },
      {
        id: "box6-m3",
        title: "G #3",
        required: 1,
        items: [
          { id: "box6-m3-s1", name: "G", season: [SEASONS.ANY], amount: 10000, image: "Vault/10000_Bundle.png", color: "#ee984c", tooltipText: " ‎ ", completed: false},
        ],
      },
      {
        id: "box6-m4",
        title: "G #4",
        required: 1,
        items: [
          { id: "box6-m4-s1", name: "G", season: [SEASONS.ANY], amount: 25000, image: "Vault/25000_Bundle.png", color: "#d85d55", tooltipText: " ‎ ", completed: false},
        ],
      },
    ],
  },
];

// SVE official hard-bundle requirements (normal data stays unchanged).
const hardAmounts = {
 "box1-m1":3, "box1-m2":[3,3,3,10], "box1-m3":[3,3,3,3,5], "box1-m4":3, "box1-m5":[999,20,499,99], "box1-m6":3,
 "box2-m1":5, "box2-m2":5, "box2-m3":5, "box2-m4":10, "box2-m5":5, "box2-m6":5,
 "box3-m1":3, "box3-m2":3, "box3-m3":3, "box3-m4":3, "box3-m5":5, "box3-m6":3,
 "box4-m1":5, "box4-m2":5, "box4-m3":[199,30,50,50],
 "box5-m1":[3,10,5,1,1,1,1], "box5-m2":[50,99,5], "box5-m3":[3,10,1,5,3], "box5-m4":1, "box5-m5":3,
 "box6-m1":5000, "box6-m2":10000, "box6-m3":20000, "box6-m4":50000
};
function makeHardBundle(bundle) {
 const amounts = hardAmounts[bundle.id];
 const items = bundle.items.map((item,i) => ({...item,amount:Array.isArray(amounts)?amounts[i]:amounts}));
 let required=bundle.required;
 switch(bundle.id) {
 case "box1-m1":
   items.push({id:"box1-m1-s5",name:"Four Leaf Clover",amount:1,image:"Enchanter/Four_Leaf_Clover.png",color:"#85c47a",season:[SEASONS.SPRING,SEASONS.SUMMER],tooltipText:"Foraging in Forest West OR Secret Woods in Spring/Summer"});
   required=5; break;
 case "box2-m5": required=6; break;
 case "box5-m1":
   items.splice(3,3,
   {id:"box5-m1-s4",name:"Mixed Berry Pie",amount:1,image:"Chef/Mixed_Berry_Pie.png",color:"#bd9169",season:[SEASONS.ANY],tooltipText:"Cooking"},
   {id:"box5-m1-s5",name:"Big Bark Burger",amount:1,image:"Chef/Big_Bark_Burger.png",color:"#ee984c",season:[SEASONS.ANY],tooltipText:"Cooking"},
   {id:"box5-m1-s6",name:"Glazed Butterfish",amount:1,image:"Chef/Glazed_Butterfish.png",color:"#eac45a",season:[SEASONS.ANY],tooltipText:"Cooking"});
   break;
 case "box5-m2":
   items.push({id:"box5-m2-s4",name:"Grass Starter",amount:30,image:"Fodder/Grass_Starter.png",color:"#85c47a",season:[SEASONS.ANY],tooltipText:"Crafting OR Pierre's General Store"});
   required=4; break;
 }
 return {...bundle,items,required};
}
function makeMissingBundle(hard) {
 return {id:"box7-m1",title:"Missing Bundle",required:6,items:[
  {id:"box7-m1-s1",name:"Silver quality Wine",amount:hard?2:1,image:"Enchanter/Wine.png",color:"#ac86d4",season:[SEASONS.ANY],tooltipText:"Age Wine in a Cask to silver quality or better"},
  {id:"box7-m1-s2",name:"Dinosaur Mayonnaise",amount:hard?2:1,image:"JojaMart/Dinosaur_Mayonnaise.png",color:"#85c47a",season:[SEASONS.ANY],tooltipText:"Dinosaur Egg in Mayonnaise Machine"},
  {id:"box7-m1-s3",name:"Prismatic Shard",amount:hard?2:1,image:"JojaMart/Prismatic_Shard.png",color:"#e087b0",season:[SEASONS.ANY],tooltipText:"Mining OR Omni Geodes"},
  {id:"box7-m1-s4",name:"Gold quality Ancient Fruit",amount:hard?10:5,image:"JojaMart/Ancient_Fruit.png",color:"#7aa7dc",season:[SEASONS.SPRING,SEASONS.SUMMER,SEASONS.FALL],tooltipText:"Grow Ancient Seeds in Spring, Summer or Fall; gold quality or better"},
  {id:"box7-m1-s5",name:"Gold quality Void Salmon",amount:hard?2:1,image:"JojaMart/Void_Salmon.png",color:"#ac86d4",season:[SEASONS.ANY],tooltipText:"Fishing in Witch's Swamp; gold quality or better"},
  {id:"box7-m1-s6",name:"Caviar",amount:hard?2:1,image:"JojaMart/Caviar.png",color:"#bd9169",season:[SEASONS.ANY],tooltipText:"Sturgeon Roe in Preserves Jar"},
  hard?{id:"box7-m1-s7",name:"Shiny Lunaloo",amount:1,image:"JojaMart/Shiny_Lunaloo.png",color:"#7aa7dc",season:[SEASONS.ANY],tooltipText:"Fishing at Ginger Island OR Fable Reef (5 PM to 2 AM; at least level 8)"}
  :{id:"box7-m1-s7",name:"Shark",amount:1,image:"JojaMart/Shark.png",color:"#7aa7dc",season:[SEASONS.ANY],tooltipText:"Fishing at Ginger Island OR Fable Reef (any time, any weather)"}
 ]};
}

document.querySelectorAll(".big-box").forEach(room => {
  const toggle = document.createElement("button");
  toggle.className = "minimize-button";
  const key = `sve-checklist.minimized.${room.id}`;
  toggle.setAttribute("aria-label", room.querySelector(".box-title").textContent);
  const header = room.querySelector(".box-title");
  const [iconPath, reward] = roomRewards[room.id];
  const icon = document.createElement("img");
  icon.className = "room-reward-icon";
  icon.loading = "lazy";
  setSpriteImage(icon, new URL(iconPath, appRoot).href);
  icon.alt = "Room reward";
  icon.tabIndex = 0;
  icon.dataset.tooltipTitle = header.textContent + " reward";
  icon.setAttribute("aria-description", reward);
  icon.dataset.wikiSource = "Stardew Valley Wiki: room rewards";
  header.prepend(wikiIcon(icon,vanillaWiki+"Bundles#"+roomSections[Number(room.id.slice(3))-1],header.textContent+" reward"));
  header.append(document.createElement("span"));
  room.append(toggle);

  function setMinimized(closed) {
    room.classList.toggle("minimized", closed);
    toggle.textContent = closed ? "+" : "−";
    toggle.setAttribute("aria-expanded", !closed);
  }

  try {
    setMinimized(localStorage.getItem(key) === "true");
  } catch {
    setMinimized(false);
  }
  function toggleRoom() {
    const closed = !room.classList.contains("minimized");
    setMinimized(closed);
    try {
      localStorage.setItem(key, closed);
    } catch {
      // Room controls still work when browser storage is disabled.
    }
  }
  toggle.addEventListener("click", toggleRoom);
  header.addEventListener("click", toggleRoom);
});

const tooltip = document.createElement("div");
tooltip.className = "tooltip";
tooltip.setAttribute("aria-hidden", "true");
document.body.append(tooltip);


const infoIcons = ".wiki-icon-link";
let activeInfoIcon = null;

function iconTarget(target) {
  return target?.closest?.(infoIcons) || null;
}

function placeTooltip(anchor, event) {
  const rect = anchor.getBoundingClientRect();
  const mouseX = event ? Math.max(0, Math.min(rect.width, event.clientX - rect.left)) : 0;
  const mouseY = event ? Math.max(0, Math.min(rect.height, event.clientY - rect.top)) : 0;
  const x = rect.left + mouseX * .65;
  const below = rect.bottom + 7 + mouseY * .3;
  const y = below + tooltip.offsetHeight < innerHeight - 8
    ? below : rect.top - tooltip.offsetHeight - 7 - (rect.height - mouseY) * .3;
  tooltip.style.left = Math.max(8, Math.min(x, innerWidth - tooltip.offsetWidth - 8)) + "px";
  tooltip.style.top = Math.max(8, Math.min(y, innerHeight - tooltip.offsetHeight - 8)) + "px";
}

function showSources(event, keyboard = false) {
  const anchor = keyboard
    ? event.target.closest(".wiki-icon-link, .small-box, .perfection-entry")
    : iconTarget(event.target);
  if (!anchor) return;
  const item = anchor.closest(".small-box, .perfection-entry") || anchor;
  const sources = item.getAttribute("aria-description");
  if (!sources) return;
  activeInfoIcon = anchor;
  const colors = getComputedStyle(item);
  const accent = ["--item-color", "--bundle-accent", "--accent"].map(name => colors.getPropertyValue(name).trim()).find(Boolean);
  tooltip.style.setProperty("--tooltip-accent", accent || "#809857");
  const heading = document.createElement("div");
  heading.className = "tooltip-header";
  heading.textContent = item.dataset.tooltipTitle || item.textContent;
  const list = document.createElement("ul");
  list.className = "tooltip-list";
  for (const source of sources.split(" OR ")) {
    const li = document.createElement("li");
    li.textContent = source;
    list.append(li);
  }
  tooltip.replaceChildren(heading, list);
  if (item.dataset.wikiSource) {
    const citation = document.createElement("div");
    citation.className = "tooltip-source";
    citation.textContent = "Source: " + item.dataset.wikiSource;
    tooltip.append(citation);
  }
  tooltip.style.display = "block";
  placeTooltip(anchor, keyboard ? null : event);
}

function hideSources() {
  activeInfoIcon = null;
  tooltip.style.display = "none";
}

document.addEventListener("pointerover", e => {
  if (e.pointerType !== "mouse") return;
  const icon = iconTarget(e.target);
  if (icon && icon !== activeInfoIcon) showSources(e);
});
document.addEventListener("pointermove", e => {
  if (e.pointerType === "mouse" && activeInfoIcon && iconTarget(e.target) === activeInfoIcon) placeTooltip(activeInfoIcon, e);
});
document.addEventListener("pointerout", e => {
  if (iconTarget(e.target) && iconTarget(e.target) !== iconTarget(e.relatedTarget)) hideSources();
});
document.addEventListener("focusin", e => {
  if (e.target.matches(":focus-visible")) showSources(e, true);
});
document.addEventListener("focusout", hideSources);
document.addEventListener("scroll", hideSources);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") hideSources();
});
document.addEventListener("click", e => {
  if (e.pointerType !== "touch") return;
  hideSources();
}, true);

const seasons = document.querySelectorAll(".season-btn");
function applySeasonFilter() {
  hideSources();
  if (checklistMode.value === "perfection") { filterPerfection(); return; }
  const selected = [...seasons].filter(btn => btn.classList.contains("active"));
  document.querySelectorAll(".small-box").forEach(item => {
    const available = item.dataset.seasons.split(" ");
    item.hidden = selected.length > 0 && !available.includes("Any") && !selected.some(btn => available.includes(btn.dataset.season));
  });
  document.querySelectorAll(".medium-box").forEach(card => {
    card.hidden = card.dataset.unmatched !== "true" && !card.querySelector(".small-box:not([hidden])");
  });
  updateNextUp();
}
seasons.forEach(button => {
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    button.setAttribute("aria-pressed", button.classList.toggle("active"));
    applySeasonFilter();
  });
});

let nextUpHighlight;
function updateNextUp() {
  const list = document.getElementById("next-up-list");
  if (!list) return;
  const perfection = checklistMode.value === "perfection";
  let candidates = [];
  if (perfection) {
    // Each category's full count, rather than only its visible results.
    candidates = perfectionRows.flatMap(({category,details,entries}) => {
      const missing = entries.reduce((sum,e)=>sum+Math.max(0,e.max-entryProgress(e)),0);
      const todo = entries.filter(e=>!e.row.hidden && entryProgress(e)<e.max);
      if (!missing || !todo.length || details.hidden) return [];
      const emblem = details.querySelector("summary img");
      return [{title:category.title, missing, item:todo[0].name, target:details, icon:emblem?.dataset.spriteSource || emblem?.src, done:entries.reduce((sum,e)=>sum+entryProgress(e),0)}];
    });
  } else {
    candidates = [...document.querySelectorAll(".medium-box[data-required]")].flatMap(card=>{
      const room=card.closest(".big-box");
      if(room.hidden || card.hidden || card.dataset.unmatched==="true") return [];
      const done=card.querySelectorAll(".small-box.completed").length;
      const missing=Math.max(0,Number(card.dataset.required)-done);
      const todo=[...card.querySelectorAll(".small-box:not(.completed):not([hidden])")];
      if(!missing || !todo.length) return [];
      const emblem = card.querySelector(".bundle-reward-icon");
      return [{title:card.dataset.bundleName,missing,done,isGold:card.closest(".big-box").id==="box6",item:todo[0].querySelector(".small-box-label")?.textContent, target:card,icon:emblem?.dataset.spriteSource || emblem?.src}];
    });
  }
  // Gold bundles require money, not a collectible; recommend item goals first.
  candidates.sort((a,b)=>Number(Boolean(a.isGold))-Number(Boolean(b.isGold)) || a.missing-b.missing || b.done-a.done);
  list.replaceChildren();
  if(!candidates.length) { const p=document.createElement("p");p.className="next-up-empty";p.textContent="No unfinished goals in this view.";list.append(p);return; }
  candidates.slice(0,3).forEach(candidate=>{
    const button=document.createElement("button");button.type="button";button.className="next-up-entry";
    if(candidate.icon){const img=document.createElement("img");setSpriteImage(img,candidate.icon);img.alt="";button.append(img);}
    const copy=document.createElement("span");const title=document.createElement("strong");title.textContent=candidate.title;
    const remaining=document.createElement("small");remaining.textContent=candidate.missing+" remaining";
    const hint=document.createElement("span");hint.className="next-up-hint";hint.textContent=candidate.item ? (candidate.isGold?"Save: ":"Try: ")+candidate.item : "";
    copy.append(title,remaining,hint);button.append(copy);
    button.addEventListener("click",()=>{
      if(perfection) candidate.target.open=true;
      else {const room=candidate.target.closest(".big-box");if(room.classList.contains("minimized")) room.querySelector(".minimize-button").click();}
      candidate.target.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
      nextUpHighlight?.cancel();
      nextUpHighlight = candidate.target.animate([
        {outline:"3px solid #e7b75d",outlineOffset:"-3px",offset:0},
        {outline:"3px solid #e7b75d",outlineOffset:"-3px",offset:.16},
        {outline:"3px solid #e7b75d00",outlineOffset:"-3px",offset:1}
      ],{duration:1800,easing:"ease-out"});
    });
    list.append(button);
  });
}

function renderChecklist() {
  hideSources();
  const mode = checklistMode.value;
  const hard = mode === "expanded-hard";
  const perfection = mode === "perfection";
  const remixed = mode === "remixed";
  document.querySelectorAll(".remix-config").forEach(node=>node.remove());
  document.querySelectorAll(".guide-bundle-only").forEach(el => { el.hidden = perfection; });
  document.querySelector("header").classList.remove("preview-mode");
  const title = perfection ? "Perfection Checklist" : "Bundle Checklist";
  document.getElementById("checklist-title").textContent = title;
  document.title = title + " · " + checklistMode.selectedOptions[0].text;
  document.getElementById("bundle-checklist").hidden = perfection;
  document.getElementById("perfection-checklist").hidden = !perfection;
  document.getElementById("bundle-settings").hidden = perfection;
  document.querySelector(".season-filter").hidden = false;
  document.getElementById("mode-status").hidden = !hard && !remixed;
  document.getElementById("mode-status").textContent = remixed ? "Match the bundles and items shown in your save" : "Viewing hard mode";
  if (perfection) { renderPerfection(); return; }
  document.getElementById("bundle-progress").setAttribute("aria-label", "Bundles completed");
  loadProgress();
  jojaRoom.hidden = !jojaToggle.checked;
  const bundles = [craftsRoomData, pantryData, fishTankData, boilerRoomData, bulletinBoardData, vaultData].flatMap(room => room[0].bundles);
  if (remixed) { renderRemixed(); }
  else if (mode === "vanilla") {
    const colors = new Map(bundles.flatMap(bundle => bundle.items.map(item => [item.image, item.color])));
    vanillaBundles.forEach(bundle => setupBundle({...bundle, items: bundle.items.map(item => ({...item, color: colors.get(item.image)}))}));
  } else {
    bundles.forEach(bundle => setupBundle(hard ? makeHardBundle(bundle) : bundle));
    setupBundle(makeMissingBundle(hard));
  }
  applySeasonFilter();
  updateProgress();
}
function rememberMode() {
  savePreference("sve-checklist.mode", checklistMode.value);
  if (checklistMode.value.startsWith("expanded")) {
    savePreference("sve-checklist.hard-mode", checklistMode.value === "expanded-hard");
  }
}
checklistMode.addEventListener("change", () => {
  rememberMode();
  syncModeUrl();
  renderChecklist();
});
window.addEventListener("popstate", () => {
  const mode = modeFromUrl();
  if (mode) {
    checklistMode.value = mode;
    rememberMode();
    renderChecklist();
  }
});
jojaToggle.addEventListener("change", () => {
  hideSources();
  jojaRoom.hidden = !jojaToggle.checked;
  savePreference("sve-checklist.show-joja", jojaToggle.checked);
  updateProgress();
});
rememberMode();
syncModeUrl(true);
renderChecklist();

// Presentation only: fit each bundle to its natural height without reordering it.
if (typeof ResizeObserver !== "undefined") {
  const cards = document.querySelectorAll(".medium-box");
  const fit = card => {
    const height = card.getBoundingClientRect().height;
    if (height) card.style.setProperty("--bundle-height", Math.ceil(height) + 12);
  };
  const observer = new ResizeObserver(entries => entries.forEach(({ target }) => fit(target)));
  cards.forEach(card => { fit(card); observer.observe(card); });
  document.documentElement.classList.add("packed");
}

function updateJunimoSecret() {
  document.getElementById("junimo-secret").hidden =
    innerWidth < 2400 || outerWidth / innerWidth > 0.35;
}
window.addEventListener("resize", updateJunimoSecret);
updateJunimoSecret();
