// Keep the mobile menu state and its accessibility label in sync.
export function initializeNavbar() {
  const menuButton = document.querySelector("#mobile");
  const navLinks = document.querySelector(".nav_links");

  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    navLinks.classList.remove("show");
    menuButton.setAttribute("aria-expanded", "false");
  });
}
