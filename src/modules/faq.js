export function initializeFaq() {
  const items = [...document.querySelectorAll("[data-faq-list] details")];
  if (items.length === 0) return () => {};

  function onToggle(event) {
    const current = event.currentTarget;
    if (!current.open) return;

    items.forEach((other) => {
      if (other !== current) {
        other.open = false;
      }
    });
  }

  items.forEach((item) => item.addEventListener("toggle", onToggle));

  return function destroyFaq() {
    items.forEach((item) => item.removeEventListener("toggle", onToggle));
  };
}
