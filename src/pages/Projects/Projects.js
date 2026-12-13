import { initializeSite } from "../../components/Site.js";

initializeSite();

// Let visitors expand project details with either a click or keyboard input.
document.querySelectorAll(".project-card").forEach((card) => {
  const title = card.querySelector(".project-title");

  function toggleCard() {
    const isExpanded = card.classList.toggle("expanded");
    title.setAttribute("aria-expanded", String(isExpanded));
  }

  card.addEventListener("click", (event) => {
    if (event.target.closest(".project-link")) return;
    toggleCard();
  });

  card.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    toggleCard();
  });
});
