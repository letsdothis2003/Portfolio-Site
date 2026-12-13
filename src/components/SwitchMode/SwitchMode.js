// Persist the visitor's theme preference between page visits.
const themeKey = "portfolio-theme";

export function initializeSwitchMode() {
  const appLayout = document.querySelector(".app-layout");
  const themeButton = document.querySelector(".switchmode-button");
  let theme = localStorage.getItem(themeKey) === "dark" ? "dark" : "light";

  // Update page styling and expose the toggle state to assistive technology.
  function applyTheme(nextTheme) {
    theme = nextTheme;
    document.body.className = theme;
    appLayout.classList.toggle("dark", theme === "dark");
    appLayout.classList.toggle("light", theme === "light");
    themeButton.classList.toggle("dark", theme === "dark");
    themeButton.setAttribute("aria-pressed", String(theme === "dark"));
    localStorage.setItem(themeKey, theme);
  }

  applyTheme(theme);
  themeButton.addEventListener("click", () => {
    applyTheme(theme === "light" ? "dark" : "light");
  });
}
