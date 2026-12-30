(() => {
  "use strict";

  const nav = document.querySelector("[data-quay-nav]");
  const list = document.querySelector("[data-quay-list]");
  const region = document.querySelector("#destination-region");
  const breadcrumbCurrent = document.querySelector("[data-breadcrumb-current]");
  const selectionStatus = document.querySelector("[data-selection-status]");

  if (!nav || !list || !region || !breadcrumbCurrent || !selectionStatus) {
    return;
  }

  const items = Array.from(list.querySelectorAll("[data-destination]"));
  const panels = Array.from(region.querySelectorAll("[data-panel]"));
  const itemCount = items.length;

  if (itemCount === 0 || panels.length === 0) {
    return;
  }

  const panelByDestination = new Map(
    panels.map((panel) => [panel.dataset.panel, panel]),
  );
  const initialIndex = items.findIndex(
    (item) => item.getAttribute("aria-current") === "page",
  );
  let activeIndex = initialIndex === -1 ? 0 : initialIndex;

  function selectDestination(index, shouldFocus = false) {
    const nextIndex = Math.max(0, Math.min(index, itemCount - 1));
    const nextItem = items[nextIndex];
    const destination = nextItem.dataset.destination;
    const nextPanel = panelByDestination.get(destination);

    if (!nextPanel) {
      return;
    }

    activeIndex = nextIndex;

    for (let itemIndex = 0; itemIndex < itemCount; itemIndex += 1) {
      const item = items[itemIndex];
      const isActive = itemIndex === activeIndex;
      item.tabIndex = isActive ? 0 : -1;

      if (isActive) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    }

    for (const panel of panels) {
      panel.hidden = panel !== nextPanel;
    }

    nav.style.setProperty("--rail-index", String(activeIndex));
    region.setAttribute("aria-labelledby", nextItem.id);
    breadcrumbCurrent.textContent = nextItem.dataset.label;
    selectionStatus.textContent = `${nextItem.dataset.label} selected`;

    if (shouldFocus) {
      nextItem.focus({ preventScroll: true });
    }
  }

  for (let index = 0; index < itemCount; index += 1) {
    items[index].addEventListener("click", () => {
      selectDestination(index);
    });
  }

  list.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    let nextIndex = activeIndex;

    switch (event.key) {
      case "ArrowUp":
        nextIndex = (activeIndex - 1 + itemCount) % itemCount;
        break;
      case "ArrowDown":
        nextIndex = (activeIndex + 1) % itemCount;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = itemCount - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectDestination(nextIndex, true);
  });

  selectDestination(activeIndex);
})();
