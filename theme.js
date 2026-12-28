const themeButton = document.getElementById("theme");
const root = document.documentElement;

function setTheme(dark) {
  root.classList.toggle("dark", dark);
  themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}

try {
  setTheme(localStorage.getItem("sve-checklist.theme") === "dark");
} catch {
  // Use the default light theme when browser storage is blocked.
}

themeButton.addEventListener("click", () => {
  const dark = !root.classList.contains("dark");
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(() => setTheme(dark));
  } else {
    setTheme(dark);
  }
  try {
    localStorage.setItem("sve-checklist.theme", dark ? "dark" : "light");
  } catch {
    // The theme still works for this visit.
  }
});
