import { initializeFooter } from "./Footer/Footer.js";
import { initializeNavbar } from "./Navbar/Navbar.js";
import { initializeSwitchMode } from "./SwitchMode/SwitchMode.js";

// Set up the shared navigation, footer, and theme controls.
export function initializeSite() {
  initializeNavbar();
  initializeFooter();
  initializeSwitchMode();
}
