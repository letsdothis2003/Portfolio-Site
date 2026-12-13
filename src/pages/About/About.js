import { initializeSite } from "../../components/Site.js";

initializeSite();

// Open the resume in a separate tab without giving it access to this page.
document.querySelector(".resume-link-btn").addEventListener("click", () => {
  window.open(
    "https://docs.google.com/document/d/1Z8mAWcqACDeUCHOTyKHlUAf_2SeyeLqN/edit?usp=sharing&ouid=111692039254444137806&rtpof=true&sd=true",
    "_blank",
    "noopener,noreferrer",
  );
});
