// Keep the displayed copyright year current.
export function initializeFooter() {
  const year = document.querySelector("[data-current-year]");
  year.textContent = new Date().getFullYear();
}
