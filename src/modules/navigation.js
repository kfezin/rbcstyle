// Mesmo breakpoint usado em responsive.css para o menu móvel.
const MOBILE_QUERY = "(max-width: 820px)";

// Faixa superior da viewport que define qual seção está ativa na leitura.
const SECTION_OBSERVER_OPTIONS = {
  rootMargin: "-22% 0px -68% 0px",
  threshold: 0,
};

function createSectionTracker(links) {
  const tracked = links
    .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
    .filter(({ section }) => section);

  if (!("IntersectionObserver" in window) || tracked.length === 0) {
    return () => {};
  }

  function setCurrent(activeId) {
    tracked.forEach(({ link }) => {
      if (link.hash === `#${activeId}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

    if (visible[0]) {
      setCurrent(visible[0].target.id);
    }
  }, SECTION_OBSERVER_OPTIONS);

  tracked.forEach(({ section }) => observer.observe(section));
  return () => observer.disconnect();
}

export function initializeNavigation() {
  const header = document.querySelector("[data-site-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-primary-nav]");
  if (!header || !toggle || !nav) return () => {};

  const menuLinks = [...nav.querySelectorAll('a[href^="#"]')];
  const mobileMedia = window.matchMedia(MOBILE_QUERY);
  header.classList.add("has-js");

  function setMenuOpen(open, returnFocus = false) {
    const wasExpanded = toggle.getAttribute("aria-expanded") === "true";
    const isMobile = mobileMedia.matches;
    const expanded = isMobile && open;

    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-label", expanded ? "Fechar menu" : "Abrir menu");
    nav.dataset.state = isMobile ? (expanded ? "open" : "closed") : "desktop";

    if (returnFocus && wasExpanded) {
      toggle.focus({ preventScroll: true });
    }
  }

  function onToggleClick() {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  }

  function onLinkClick() {
    const wasExpanded = toggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(false);
    if (wasExpanded) {
      requestAnimationFrame(() => toggle.focus({ preventScroll: true }));
    }
  }

  function onDocumentKeyDown(event) {
    if (event.key === "Escape") {
      setMenuOpen(false, true);
    }
  }

  function onDocumentClick(event) {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    if (isOpen && !header.contains(event.target)) {
      setMenuOpen(false);
    }
  }

  function onBreakpointChange() {
    setMenuOpen(false);
  }

  toggle.addEventListener("click", onToggleClick);
  menuLinks.forEach((link) => link.addEventListener("click", onLinkClick));
  document.addEventListener("keydown", onDocumentKeyDown);
  document.addEventListener("click", onDocumentClick);
  mobileMedia.addEventListener?.("change", onBreakpointChange);

  const disconnectObserver = createSectionTracker(menuLinks);
  setMenuOpen(false);

  return function destroyNavigation() {
    disconnectObserver();
    toggle.removeEventListener("click", onToggleClick);
    menuLinks.forEach((link) => link.removeEventListener("click", onLinkClick));
    document.removeEventListener("keydown", onDocumentKeyDown);
    document.removeEventListener("click", onDocumentClick);
    mobileMedia.removeEventListener?.("change", onBreakpointChange);
  };
}
