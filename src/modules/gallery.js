import { galleryItems } from "../data/gallery.js";
import { createGalleryWhatsAppUrl } from "../data/site.js";

// Margem em pixels para evitar desativar setas por arredondamento de subpixel.
const SCROLL_EDGE_TOLERANCE_PX = 4;
// Avança 76% da largura visível do trilho para manter contexto do cartão anterior.
const SCROLL_STEP_RATIO = 0.76;

function formatWorkCount(total) {
  return `${total} ${total === 1 ? "trabalho" : "trabalhos"}`;
}

export function initializeGallery({ onModalOpen, onModalClose } = {}) {
  const track = document.querySelector("[data-gallery-grid]");
  const filters = [...document.querySelectorAll("[data-gallery-filter]")];
  const count = document.querySelector("[data-gallery-count]");
  const scrollButtons = [...document.querySelectorAll("[data-gallery-scroll]")];
  const dialog = document.querySelector("[data-lightbox]");
  const image = document.querySelector("[data-lightbox-image]");
  const title = document.querySelector("[data-lightbox-title]");
  const description = document.querySelector("[data-lightbox-description]");
  const contact = document.querySelector("[data-lightbox-contact]");
  const closeButton = document.querySelector("[data-lightbox-close]");
  const prevButton = document.querySelector("[data-lightbox-prev]");
  const nextButton = document.querySelector("[data-lightbox-next]");

  if (!track || !dialog || !image || !title || !description) return () => {};

  const cards = [...track.querySelectorAll(".work-card")];
  let activeCategory = "all";
  let activeIndex = 0;
  let opener = null;

  function visibleIndexes() {
    return galleryItems.reduce((acc, item, index) => {
      if (activeCategory === "all" || item.category === activeCategory) {
        acc.push(index);
      }
      return acc;
    }, []);
  }

  function syncScrollButtons() {
    const canScrollBack = track.scrollLeft > SCROLL_EDGE_TOLERANCE_PX;
    const canScrollForward =
      track.scrollLeft + track.clientWidth < track.scrollWidth - SCROLL_EDGE_TOLERANCE_PX;

    scrollButtons.forEach((button) => {
      const direction = Number(button.dataset.galleryScroll);
      button.disabled = direction < 0 ? !canScrollBack : !canScrollForward;
    });
  }

  function applyFilter(category) {
    activeCategory = category;

    filters.forEach((button) => {
      const selected = button.dataset.galleryFilter === category;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    cards.forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });

    if (count) {
      count.textContent = formatWorkCount(visibleIndexes().length);
    }

    track.scrollTo({ left: 0, behavior: "auto" });
    requestAnimationFrame(syncScrollButtons);
  }

  function renderLightboxItem(index) {
    const item = galleryItems[index];
    if (!item) return;

    activeIndex = index;
    image.src = item.src;
    image.alt = item.alt;
    title.textContent = item.title;
    description.textContent = item.description;

    if (contact) {
      contact.href = createGalleryWhatsAppUrl(item);
    }
  }

  function stepLightbox(step) {
    const indexes = visibleIndexes();
    if (indexes.length < 2) return;

    const current = indexes.indexOf(activeIndex);
    const nextPosition = (current + step + indexes.length) % indexes.length;
    renderLightboxItem(indexes[nextPosition]);
  }

  function openLightbox(index, trigger) {
    if (typeof dialog.showModal !== "function") return;
    opener = trigger;
    renderLightboxItem(index);
    onModalOpen?.();
    dialog.showModal();
  }

  function onFilterClick(event) {
    applyFilter(event.currentTarget.dataset.galleryFilter ?? "all");
  }

  function onScrollButtonClick(event) {
    const direction = Number(event.currentTarget.dataset.galleryScroll);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * track.clientWidth * SCROLL_STEP_RATIO,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  function onTrackClick(event) {
    const trigger = event.target.closest("[data-gallery-open]");
    if (!trigger) return;

    const index = Number(trigger.dataset.galleryOpen);
    if (!Number.isInteger(index) || !galleryItems[index]) return;
    openLightbox(index, trigger);
  }

  function onDialogClick(event) {
    if (event.target === dialog) {
      dialog.close();
    }
  }

  function onDialogClose() {
    onModalClose?.();
    const restoreTarget = opener;
    opener = null;
    requestAnimationFrame(() => restoreTarget?.focus({ preventScroll: true }));
  }

  function onDocumentKeyDown(event) {
    if (!dialog.open) return;
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  }

  function onCloseClick() {
    dialog.close();
  }

  function onPrevClick() {
    stepLightbox(-1);
  }

  function onNextClick() {
    stepLightbox(1);
  }

  filters.forEach((button) => button.addEventListener("click", onFilterClick));
  scrollButtons.forEach((button) => button.addEventListener("click", onScrollButtonClick));
  track.addEventListener("scroll", syncScrollButtons, { passive: true });
  track.addEventListener("click", onTrackClick);
  window.addEventListener("resize", syncScrollButtons, { passive: true });

  closeButton?.addEventListener("click", onCloseClick);
  prevButton?.addEventListener("click", onPrevClick);
  nextButton?.addEventListener("click", onNextClick);
  dialog.addEventListener("click", onDialogClick);
  dialog.addEventListener("close", onDialogClose);
  document.addEventListener("keydown", onDocumentKeyDown);

  applyFilter("all");

  return function destroyGallery() {
    filters.forEach((button) => button.removeEventListener("click", onFilterClick));
    scrollButtons.forEach((button) => button.removeEventListener("click", onScrollButtonClick));
    track.removeEventListener("scroll", syncScrollButtons);
    track.removeEventListener("click", onTrackClick);
    window.removeEventListener("resize", syncScrollButtons);

    closeButton?.removeEventListener("click", onCloseClick);
    prevButton?.removeEventListener("click", onPrevClick);
    nextButton?.removeEventListener("click", onNextClick);
    dialog.removeEventListener("click", onDialogClick);
    dialog.removeEventListener("close", onDialogClose);
    document.removeEventListener("keydown", onDocumentKeyDown);
  };
}
