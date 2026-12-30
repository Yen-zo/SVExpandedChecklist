// Versioned, local-only checklist backups. Import never evaluates pasted code.
const backupModes = ["vanilla","remixed","perfection","expanded","expanded-hard"];
const backupLabels = {
  vanilla:"Vanilla", remixed:"Vanilla (Remixed)", expanded:"Expanded",
  "expanded-hard":"Expanded (Hard)", perfection:"Vanilla Perfection"
};
const backupKeys = {
  vanilla:"sve-checklist.items.vanilla", remixed:"sve-checklist.items.remixed",
  expanded:"sve-checklist.items", "expanded-hard":"sve-checklist.items.hard",
  perfection:"sve-checklist.perfection"
};
const backupFormat = "Yenzo Studios Checklist Backup";
const backupInvalid = "Invalid information, please make sure you are pasting in exactly what you got from importing";
const plainRecord = v => v !== null && typeof v === "object" && !Array.isArray(v);
const exactKeys = (value,keys) => plainRecord(value) && Object.keys(value).length === keys.length && keys.every(k=>Object.hasOwn(value,k));
function backupCatalogs() {
  const expanded=[craftsRoomData,pantryData,fishTankData,boilerRoomData,bulletinBoardData,vaultData].flatMap(room=>room[0].bundles);
  const mapBundles = bundles => new Map(bundles.flatMap(b=>b.items.map(i=>[i.id,{name:i.name==="G"?i.amount+"g":i.name,bundle:b.title,amount:i.amount}])));
  return {
    vanilla:mapBundles(vanillaBundles),
    expanded:mapBundles([...expanded,makeMissingBundle(false)]),
    "expanded-hard":mapBundles([...expanded.map(makeHardBundle),makeMissingBundle(true)]),
    remixed: new Map([...mapBundles(vanillaBundles.filter(b=>/^box[67]-/.test(b.id))),...remixedVariants.flatMap(v=>remixedGroups(v).flat().map(i=>[i.id,{name:i.name,amount:i.amount,bundle:v.name}]))]),
    perfection:new Map(perfectionCategories.flatMap(c=>c.items.map(data=>{
      const [name,max]=Array.isArray(data)?data:[data,1];
      return [c.id+":"+name,{name,bundle:c.title,max}];
    })))
  };
}
function validateRemixedLayout(layout) {
  if (!exactKeys(layout,["slots","items"]) || !plainRecord(layout.slots) || !plainRecord(layout.items)) return false;
  const picked=new Set();
  for(const [id,name] of Object.entries(layout.slots)) {
    const match=/^box([1-5])-m([1-6])$/.exec(id);
    if (!match || Number(match[2])>[6,6,6,3,5][Number(match[1])-1] || typeof name!=="string") return false;
    if (!name) continue;
    const choices=remixedSlotChoices(Number(match[1]),Number(match[2])-1);
    if (!choices.some(v=>v.name===name) || picked.has(name)) return false;
    picked.add(name);
  }
  for(const [name,selected] of Object.entries(layout.items)) {
    const v=remixedVariants.find(v=>v.name===name);
    if (!v || !Array.isArray(selected) || new Set(selected).size!==selected.length) return false;
    const groups=remixedGroups(v);
    if (!selected.every(id=>typeof id==="string" && groups.flat().some(i=>i.id===id))) return false;
    if (v.roll>0 && v.roll<groups.length) {
      if(selected.length>v.roll) return false;
    } else if(groups.some(g=>g.length>1)) {
      if(groups.some(g=>g.filter(i=>selected.includes(i.id)).length>1) || groups.filter(g=>g.length===1).some(g=>selected.includes(g[0].id))) return false;
    } else if(selected.length) return false;
  }
  return true;
}
function validateBackup(raw,scope,catalogs) {
  if (typeof raw!=="string" || !raw.trim() || raw.length>2_000_000) return null;
  let value;
  try { value=JSON.parse(raw); } catch { return null; }
  const modes=scope==="all"?backupModes:[scope];
  if (!modes.every(m=>backupModes.includes(m)) || !exactKeys(value,["format","version","checklists"]) || value.format!==backupFormat || value.version!==1 || !exactKeys(value.checklists,modes)) return null;
  for(const mode of modes) {
    const d=value.checklists[mode], catalog=catalogs[mode];
    if(mode==="perfection") {
      if (!exactKeys(d,["values"]) || !plainRecord(d.values) || !Object.entries(d.values).every(([id,n])=>catalog.has(id)&&Number.isInteger(n)&&n>=0&&n<=catalog.get(id).max)) return null;
    } else {
      if(!exactKeys(d,mode==="remixed"?["checked","layout"]:["checked"]) || !Array.isArray(d.checked) || new Set(d.checked).size!==d.checked.length || !d.checked.every(id=>typeof id==="string" && catalog.has(id))) return null;
      if(mode==="remixed"&&!validateRemixedLayout(d.layout))return null;
    }
  }
  return value;
}
function snapshotBackup(scope) {
  const checklists={};
  for(const mode of scope==="all"?backupModes:[scope]) {
    if(mode==="perfection") checklists[mode]={values:{...perfectionState}};
    else {
      const key=backupKeys[mode];
      const checked=progressByMode.has(key)?[...progressByMode.get(key)]:JSON.parse(localStorage.getItem(key)||"[]");
      checklists[mode]={checked};
      if(mode==="remixed") checklists[mode].layout=JSON.parse(JSON.stringify({slots:remixedLayout.slots||{},items:remixedLayout.items||{}}));
    }
  }
  return {format:backupFormat,version:1,checklists};
}
function backupRecords(data,remove=false) {
  const records=new Map();
  for(const [mode,d] of Object.entries(data.checklists)) {
    records.set(backupKeys[mode],remove?null:JSON.stringify(mode==="perfection"?d.values:d.checked));
    if(mode==="remixed")records.set(remixedKey,remove?null:JSON.stringify(d.layout));
  }
  return records;
}
function applyBackup(data,remove=false,storage=localStorage) {
  const records=backupRecords(data,remove);
  const previous=new Map();
  for(const key of records.keys()) previous.set(key,storage.getItem(key));
  let applied=[];
  try {
    for(const [key,value] of records) {
      if(value===null)storage.removeItem(key);else storage.setItem(key,value);
      applied.push(key);
    }
  } catch(error) {
    for(const key of applied.reverse()) {
      try {const old=previous.get(key);if(old===null)storage.removeItem(key);else storage.setItem(key,old);} catch {}
    }
    throw error;
  }
}
function refreshBackupView(data,remove) {
  for(const [mode,value] of Object.entries(data.checklists)) {
    if(mode==="perfection") {
      perfectionState=remove?{}:{...value.values};
      for(const {category,entries} of perfectionRows) for(const entry of entries) {
        const n=perfectionState[category.id+":"+entry.name]||0;
        if(entry.max===1)entry.input.checked=n===1;else entry.input.value=String(n);
      }
    } else {
      progressByMode.delete(backupKeys[mode]);
      if(mode==="remixed")remixedLayout=remove?{}:JSON.parse(JSON.stringify(value.layout));
    }
  }
  renderChecklist();
}

const backupDialog=document.getElementById("backup-dialog");
const backupInput=document.getElementById("backup-input");
const backupInputLabel=document.getElementById("backup-input-label");
const backupPreview=document.getElementById("backup-preview");
const backupMessage=document.getElementById("backup-message");
const backupConfirm=document.getElementById("backup-confirm");
const backupCancel=document.getElementById("backup-cancel");
let backupAction,backupScope,backupPayload,backupCatalog,deleteTimer,deleteDeadline;
const backupSelects=[document.getElementById("transfer-checklist"),document.getElementById("delete-checklist")];
for(const select of backupSelects) {
  for(const mode of backupModes)select.append(new Option(backupLabels[mode],mode));
  select.value=checklistMode.value;
}
checklistMode.addEventListener("change",()=>{for(const select of backupSelects)select.value=checklistMode.value;});
window.addEventListener("popstate",()=>{for(const select of backupSelects)select.value=checklistMode.value;});
function backupStatus(text,error=false) {
  backupMessage.textContent=text;
  backupMessage.classList.toggle("error",error);
}
function renderBackupPreview(payload) {
  backupPreview.replaceChildren();
  if(!payload)return;
  for(const [mode,data] of Object.entries(payload.checklists)) {
    const entries=[];
    if(mode==="perfection") {
      for(const [id,value] of Object.entries(data.values)) {
        const item=backupCatalog[mode].get(id);
        if(item&&value>0)entries.push(item.name+" — "+value+"/"+item.max);
      }
    } else for(const id of data.checked) {
      const item=backupCatalog[mode].get(id);
      if(item)entries.push(item.bundle+" — "+(item.amount>1&&item.name.slice(-1)!=="g"?item.amount+" × ":"")+item.name);
    }
    const details=document.createElement("details"),summary=document.createElement("summary");
    summary.textContent=backupLabels[mode]+" · "+entries.length+(mode==="perfection"?" tracked entries":" checked items");
    if(mode==="remixed") {
      const bundles=Object.values(data.layout.slots).filter(Boolean);
      const picks=Object.values(data.layout.items).reduce((sum,a)=>sum+a.length,0);
      summary.textContent+=" · "+bundles.length+" bundle choices, "+picks+" item choices";
      for(const name of bundles)entries.push("Bundle choice: "+name);
      for(const [name,ids] of Object.entries(data.layout.items)){
        const names=ids.map(id=>backupCatalog.remixed.get(id)?.name).filter(Boolean);
        if(names.length)entries.push(name+" choices: "+names.join(", "));
      }
    }
    const list=document.createElement("ul");
    if(!entries.length) {const li=document.createElement("li");li.textContent="No progress saved";list.append(li);}
    else for(const entry of entries){const li=document.createElement("li");li.textContent=entry;list.append(li);}
    details.append(summary,list);backupPreview.append(details);
  }
}
function stopDeleteTimer() { if(deleteTimer)clearInterval(deleteTimer);deleteTimer=null;deleteDeadline=0; }
function checkDeleteTimer() {
  const remaining=Math.max(0,Math.ceil((deleteDeadline-Date.now())/1000));
  backupConfirm.disabled=remaining>0;
  backupConfirm.textContent=remaining ? "Wait "+remaining+" seconds…" : "Are you sure? This action is permanent!";
  if(!remaining&&deleteTimer){clearInterval(deleteTimer);deleteTimer=null;}
}
function openBackupDialog(action,scope) {
  stopDeleteTimer();backupAction=action;backupScope=scope;backupPayload=null;backupCatalog=backupCatalogs();
  const selected=scope==="all"?"Every Checklist":backupLabels[scope];
  document.getElementById("backup-title").textContent=action.charAt(0).toUpperCase()+action.slice(1)+" "+selected;
  document.getElementById("backup-description").textContent=action==="export"?"Copy this backup and paste it into Import Data on another device.":action==="import"?"Paste a backup and review the preview before replacing the selected checklist progress.":"Review exactly what will be deleted from this browser. Export a backup first if you want to keep it.";
  backupInput.hidden=backupInputLabel.hidden=action==="delete";
  backupInput.readOnly=action==="export";
  backupInput.value="";backupPreview.replaceChildren();backupStatus("");
  backupInputLabel.textContent=action==="export"?"Backup code":"Paste backup code";
  backupConfirm.classList.toggle("danger",action==="delete");
  backupConfirm.textContent=action==="export"?"Copy to clipboard":action==="import"?"Import Data":"Wait 5 seconds…";
  backupConfirm.disabled=true;backupCancel.textContent="Cancel";
  if(action!=="import") {
    try {
      backupPayload=snapshotBackup(scope);
      const serialized=JSON.stringify(backupPayload,null,2);
      if(!validateBackup(serialized,scope,backupCatalog))throw Error("Incompatible saved data");
      renderBackupPreview(backupPayload);
      if(action==="export"){backupInput.value=serialized;backupConfirm.disabled=false;}
      else {deleteDeadline=Date.now()+5000;checkDeleteTimer();deleteTimer=setInterval(checkDeleteTimer,150);}
    } catch {backupPayload=null;backupStatus("Could not read saved data. Nothing was changed.",true);}
  }
  backupDialog.showModal();
  if(action==="import")backupInput.focus();
  else backupCancel.focus();
}
function previewImport() {
  if(backupAction!=="import")return;
  backupPayload=validateBackup(backupInput.value,backupScope,backupCatalog);
  renderBackupPreview(backupPayload);
  backupConfirm.disabled=!backupPayload;
  if(backupInput.value.trim()&&!backupPayload)backupStatus(backupInvalid,true);
  else if(backupPayload)backupStatus("Valid backup. Import replaces the selected checklist data currently on this device.");
  else backupStatus("");
}
backupInput.addEventListener("input",previewImport);
document.querySelectorAll("[data-backup-action]").forEach(button=>{
  button.addEventListener("click",()=>{
    const action=button.dataset.backupAction;
    const scope=button.dataset.scope||document.getElementById(action==="delete"?"delete-checklist":"transfer-checklist").value;
    openBackupDialog(action,scope);
  });
});
function closeBackupDialog(){stopDeleteTimer();backupDialog.close();}
document.getElementById("backup-close").addEventListener("click",closeBackupDialog);
backupCancel.addEventListener("click",closeBackupDialog);
backupDialog.addEventListener("close",stopDeleteTimer);
backupConfirm.addEventListener("click",async()=>{
  if(backupConfirm.disabled||!backupPayload)return;
  if(backupAction==="export"){
    try{await navigator.clipboard.writeText(backupInput.value);backupStatus("Copied to clipboard.");}
    catch{backupInput.focus();backupInput.select();backupStatus("Copy the highlighted code using Ctrl+C (or your device’s Copy menu).");}
    return;
  }
  if(backupAction==="import"){
    // Revalidate the actual text at the moment of confirmation, not merely the preview.
    backupPayload=validateBackup(backupInput.value,backupScope,backupCatalog);
    if(!backupPayload){previewImport();return;}
  }
  if(backupAction==="delete" && (!deleteDeadline||Date.now()<deleteDeadline))return;
  const remove=backupAction==="delete";
  try {
    applyBackup(backupPayload,remove);
    refreshBackupView(backupPayload,remove);
    backupStatus(remove?"Selected checklist data deleted.":"Data imported successfully.");
    backupConfirm.disabled=true;backupCancel.textContent="Done";
    if(remove)backupPreview.replaceChildren();
    stopDeleteTimer();
  } catch {
    backupStatus("Could not save changes in this browser. Export your current data before retrying.",true);
  }
});
