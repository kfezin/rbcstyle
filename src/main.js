import { initializeFaq } from "./modules/faq.js";
import { initializeGallery } from "./modules/gallery.js";
import { initializeMotion } from "./modules/motion.js";
import { initializeNavigation } from "./modules/navigation.js";

const motion = initializeMotion();

const cleanups = [
  initializeNavigation(),
  initializeGallery({
    onModalOpen: motion.pause,
    onModalClose: motion.resume,
  }),
  initializeFaq(),
  motion.destroy,
];

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

window.addEventListener(
  "pagehide",
  () => {
    cleanups.forEach((cleanup) => cleanup());
  },
  { once: true },
);
