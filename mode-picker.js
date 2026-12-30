/* Keep the native select as the source of truth and no-JS fallback. */
(() => {
  const select = document.getElementById("checklist-mode");
  const host = document.querySelector(".mode-picker");
  if (!select || !host) return;
  const options = Array.from(select.options);
  const dropdown = document.createElement("div");
  dropdown.className = "mode-dropdown";
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.id = "mode-trigger";
  trigger.className = "mode-trigger";
  trigger.setAttribute("role", "combobox");
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", "mode-options");
  trigger.setAttribute("aria-labelledby", "checklist-mode-label mode-current-label");
  const currentIcon = document.createElement("img");
  currentIcon.alt = "";
  const currentLabel = document.createElement("span");
  currentLabel.id = "mode-current-label";
  const arrow = document.createElement("span");
  arrow.className = "mode-arrow";
  arrow.setAttribute("aria-hidden", "true");
  trigger.append(currentIcon, currentLabel, arrow);
  const list = document.createElement("div");
  list.id = "mode-options";
  list.className = "mode-options";
  list.setAttribute("role", "listbox");
  list.setAttribute("aria-labelledby", "checklist-mode-label");
  list.hidden = true;
  let active = 0, typed = "", lastTyped = 0;
  const rows = options.map((option, index) => {
    const row = document.createElement("div");
    row.className = "mode-option";
    row.id = "mode-option-" + option.value;
    row.dataset.value = option.value;
    row.setAttribute("role", "option");
    const icon = document.createElement("img");
    icon.alt = "";
    icon.src = option.dataset.icon;
    const label = document.createElement("span");
    label.textContent = option.text;
    const mark = document.createElement("span");
    mark.className = "mode-selected-mark";
    mark.textContent = "\u2713";
    mark.setAttribute("aria-hidden", "true");
    row.append(icon, label, mark);
    row.addEventListener("mousedown", event => event.preventDefault());
    row.addEventListener("click", () => choose(index));
    row.addEventListener("pointermove", event => {
      if (event.pointerType === "mouse" && active !== index) setActive(index, false);
    });
    list.append(row);
    return row;
  });

  function sync() {
    const index = Math.max(0, select.selectedIndex);
    currentIcon.src = options[index].dataset.icon;
    currentLabel.textContent = options[index].text;
    rows.forEach((row, i) => row.setAttribute("aria-selected", String(i === index)));
    if (!list.hidden) setActive(index);
  }
  function setActive(index, ensureVisible = true) {
    active = Math.max(0, Math.min(rows.length - 1, index));
    rows.forEach((row, i) => row.classList.toggle("is-active", i === active));
    if (!list.hidden) {
      trigger.setAttribute("aria-activedescendant", rows[active].id);
      if (ensureVisible) {
        const row = rows[active];
        if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
        else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) {
          list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight;
        }
      }
    }
  }
  function open(index = Math.max(0, select.selectedIndex)) {
    list.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    setActive(index);
  }
  function close() {
    list.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    trigger.removeAttribute("aria-activedescendant");
    rows.forEach(row => row.classList.remove("is-active"));
    typed = "";
  }
  function choose(index) {
    const value = options[index].value;
    close();
    if (select.value !== value) {
      select.value = value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    sync();
    trigger.focus({ preventScroll: true });
  }
  trigger.addEventListener("click", () => list.hidden ? open() : close());
  trigger.addEventListener("keydown", event => {
    const { key } = event;
    if (key === "Tab") { close(); return; }
    if (key === "Escape") {
      if (!list.hidden) { event.preventDefault(); close(); }
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(key)) {
      event.preventDefault();
      if (key === "Enter" || key === " ") {
        if (list.hidden) open(); else choose(active);
      } else if (key === "Home" || key === "End") {
        const index = key === "Home" ? 0 : rows.length - 1;
        if (list.hidden) open(index); else setActive(index);
      } else if (list.hidden) {
        open();
      } else {
        setActive(active + (key === "ArrowDown" ? 1 : -1));
      }
      return;
    }
    if (event.ctrlKey || event.metaKey || event.altKey || key.length !== 1) return;
    const now = Date.now();
    typed = (now - lastTyped < 700 ? typed : "") + key.toLowerCase();
    lastTyped = now;
    const match = options.findIndex(option => option.text.toLowerCase().startsWith(typed));
    if (match >= 0) {
      event.preventDefault();
      if (list.hidden) open(match); else setActive(match);
    }
  });
  trigger.addEventListener("blur", event => {
    if (event.relatedTarget && !dropdown.contains(event.relatedTarget)) close();
  });
  document.addEventListener("pointerdown", event => {
    if (!dropdown.contains(event.target)) close();
  });
  select.addEventListener("change", sync);
  window.addEventListener("popstate", () => { close(); sync(); });
  dropdown.append(trigger, list);
  host.append(dropdown);
  sync();
  select.hidden = true;
})();
