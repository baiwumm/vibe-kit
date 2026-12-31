(() => {
  "use strict";

  const gridView = document.getElementById("grid-view");
  const detailView = document.getElementById("detail-view");
  const shotGrid = document.getElementById("shot-grid");
  const cards = Array.from(document.querySelectorAll(".shot-card"));
  const detailMedia = document.getElementById("detail-media");
  const detailArt = document.getElementById("detail-art");
  const detailTitle = document.getElementById("detail-title");
  const closeButton = document.getElementById("close-detail");
  const viewToggle = document.getElementById("view-toggle");
  const viewToggleLabel = document.getElementById("view-toggle-label");
  const replayButton = document.getElementById("replay");
  const announcer = document.getElementById("announcer");
  const modeChip = document.getElementById("mode-chip");
  const motionMode = document.getElementById("motion-mode");
  const motionDuration = document.getElementById("motion-duration");
  const archivePanel = document.getElementById("archive");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const supportsNative = typeof document.startViewTransition === "function";

  const detailFields = {
    index: document.getElementById("detail-index"),
    tag: document.getElementById("detail-tag"),
    description: document.getElementById("detail-description"),
    region: document.getElementById("detail-region"),
    coordinates: document.getElementById("detail-coordinates"),
    captured: document.getElementById("detail-captured"),
    altitude: document.getElementById("detail-altitude"),
    sensor: document.getElementById("detail-sensor"),
    palette: document.getElementById("detail-palette"),
    note: document.getElementById("detail-note"),
    mediaIndex: document.getElementById("detail-media-index"),
    mediaRegion: document.getElementById("detail-media-region"),
  };

  const state = {
    view: "grid",
    animating: false,
    replaying: false,
    selectedCard: cards[0],
  };

  let activeTransition = null;
  let activeAnimations = [];
  let runId = 0;

  function getMotionMode() {
    if (motionQuery.matches) return "reduced";
    return supportsNative ? "native" : "flip";
  }

  function updateModeUI() {
    const mode = getMotionMode();
    const labels = {
      native: "Native VT",
      flip: "FLIP fallback",
      reduced: "Reduced motion",
    };

    motionMode.textContent = labels[mode];
    modeChip.dataset.mode = mode;
    motionDuration.textContent = mode === "reduced" ? "Instant" : "640 ms";
  }

  function updateControls() {
    const isDetail = state.view === "detail";
    const busy = state.animating || state.replaying;

    viewToggleLabel.textContent = isDetail ? "Return to grid" : "Open selected study";
    viewToggle.setAttribute("aria-expanded", String(isDetail));
    viewToggle.disabled = busy;
    replayButton.disabled = busy;

    cards.forEach((card) => {
      card.disabled = busy;
      card.setAttribute("aria-expanded", String(isDetail && card === state.selectedCard));
    });
  }

  function announce(message) {
    announcer.textContent = "";
    window.requestAnimationFrame(() => {
      announcer.textContent = message;
    });
  }

  function selectCard(card, moveFocus = false) {
    if (!card) return;

    state.selectedCard = card;
    cards.forEach((item) => {
      const selected = item === card;
      item.classList.toggle("is-selected", selected);
      item.tabIndex = selected ? 0 : -1;
    });

    if (moveFocus) card.focus({ preventScroll: true });
  }

  function cloneArtwork(card) {
    const source = card.querySelector(".shot-card__art");
    const clone = source.cloneNode(true);
    const idMap = new Map();
    const prefix = `detail-${card.dataset.shot}-`;

    clone.querySelectorAll("[id]").forEach((node) => {
      const nextId = `${prefix}${node.id}`;
      idMap.set(node.id, nextId);
      node.id = nextId;
    });

    clone.querySelectorAll("*").forEach((node) => {
      Array.from(node.attributes).forEach((attribute) => {
        let value = attribute.value;
        idMap.forEach((nextId, previousId) => {
          value = value.split(`url(#${previousId})`).join(`url(#${nextId})`);
        });
        if (value !== attribute.value) node.setAttribute(attribute.name, value);
      });
    });

    return clone;
  }

  function populateDetail() {
    const card = state.selectedCard;
    const data = card.dataset;

    detailFields.index.textContent = `Study ${data.index} / 06`;
    detailFields.tag.textContent = data.tag;
    detailTitle.textContent = data.title;
    detailFields.description.textContent = data.description;
    detailFields.region.textContent = data.region;
    detailFields.coordinates.textContent = data.coordinates;
    detailFields.captured.textContent = data.captured;
    detailFields.altitude.textContent = data.altitude;
    detailFields.sensor.textContent = data.sensor;
    detailFields.palette.textContent = data.palette;
    detailFields.note.textContent = data.note;
    detailFields.mediaIndex.textContent = `Study ${data.index}`;
    detailFields.mediaRegion.textContent = data.region;

    detailMedia.style.setProperty("--card-accent", card.style.getPropertyValue("--card-accent"));
    detailMedia.style.setProperty("--card-glow", card.style.getPropertyValue("--card-glow"));

    if (detailArt.dataset.shot !== data.shot) {
      detailArt.replaceChildren(cloneArtwork(card));
      detailArt.dataset.shot = data.shot;
    }
  }

  function assignSharedName() {
    cards.forEach((card) => {
      card.querySelector("[data-shared-media]").style.viewTransitionName = "";
    });
    detailMedia.style.viewTransitionName = "";

    if (!state.selectedCard) return;

    const name = `nivalis-${state.selectedCard.dataset.shot}`;
    if (state.view === "grid") {
      state.selectedCard.querySelector("[data-shared-media]").style.viewTransitionName = name;
    } else {
      detailMedia.style.viewTransitionName = name;
    }
  }

  function renderView(view) {
    state.view = view;
    gridView.hidden = view !== "grid";
    detailView.hidden = view !== "detail";
    document.body.dataset.view = view;

    if (view === "detail") populateDetail();
    assignSharedName();
    updateControls();
  }

  function getVisibleMedia() {
    return state.view === "grid"
      ? state.selectedCard.querySelector("[data-shared-media]")
      : detailMedia;
  }

  function focusView(view) {
    const target = view === "detail" ? detailTitle : state.selectedCard;
    target.focus({ preventScroll: true });

    const panelTop = archivePanel.getBoundingClientRect().top;
    if (panelTop < -8 || panelTop > window.innerHeight * 0.32) {
      archivePanel.scrollIntoView({
        behavior: motionQuery.matches ? "auto" : "smooth",
        block: "start",
      });
    }
  }

  function flipMedia(target, fromRect) {
    const toRect = target.getBoundingClientRect();
    if (!toRect.width || !toRect.height) return null;

    const deltaX = fromRect.left - toRect.left;
    const deltaY = fromRect.top - toRect.top;
    const scaleX = fromRect.width / toRect.width;
    const scaleY = fromRect.height / toRect.height;

    target.style.willChange = "transform, opacity";

    const animation = target.animate(
      [
        {
          transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`,
          opacity: 0.72,
        },
        {
          transform: "translate(0, 0) scale(1, 1)",
          opacity: 1,
        },
      ],
      {
        duration: 640,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    );

    const clearWillChange = () => {
      target.style.willChange = "";
    };
    animation.finished.then(clearWillChange, clearWillChange);

    return animation;
  }

  function fadeIn(target, delay = 70) {
    if (!target || typeof target.animate !== "function") return null;

    return target.animate(
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        duration: 430,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    );
  }

  function transitionTo(nextView, options = {}) {
    if (state.animating || nextView === state.view) return Promise.resolve();

    const fromRect = getVisibleMedia().getBoundingClientRect();
    const token = ++runId;
    const focusAfter = options.focusAfter !== false;
    const shouldAnnounce = options.announce !== false;

    state.animating = true;
    updateControls();

    return new Promise((resolve) => {
      let completed = false;

      const complete = () => {
        if (completed || token !== runId) return;
        completed = true;
        activeTransition = null;
        activeAnimations = [];
        state.animating = false;
        updateControls();
        updateModeUI();

        if (focusAfter) focusView(nextView);
        if (shouldAnnounce) {
          announce(
            nextView === "detail"
              ? `Opened study ${state.selectedCard.dataset.index}, ${state.selectedCard.dataset.title}.`
              : `Returned to the plate index. Study ${state.selectedCard.dataset.index} remains selected.`,
          );
        }
        resolve();
      };

      if (motionQuery.matches) {
        renderView(nextView);
        complete();
        return;
      }

      if (supportsNative) {
        try {
          const transition = document.startViewTransition(() => renderView(nextView));
          activeTransition = transition;
          transition.finished.then(complete, () => {
            if (state.view !== nextView) renderView(nextView);
            complete();
          });
          return;
        } catch (error) {
          activeTransition = null;
        }
      }

      renderView(nextView);

      if (typeof detailMedia.animate !== "function") {
        complete();
        return;
      }

      const target = nextView === "detail" ? detailMedia : state.selectedCard.querySelector("[data-shared-media]");
      const mediaAnimation = flipMedia(target, fromRect);
      const contentAnimation = fadeIn(nextView === "detail" ? detailView.querySelector(".detail-copy") : shotGrid);
      activeAnimations = [mediaAnimation, contentAnimation].filter(Boolean);

      Promise.allSettled(activeAnimations.map((animation) => animation.finished)).then(complete);
    });
  }

  async function replayExpansion() {
    if (state.animating || state.replaying) return;

    if (state.view === "grid") {
      await transitionTo("detail");
      return;
    }

    state.replaying = true;
    updateControls();

    try {
      await transitionTo("grid", { focusAfter: false, announce: false });
      await transitionTo("detail");
      announce(`Replayed study ${state.selectedCard.dataset.index}, ${state.selectedCard.dataset.title}.`);
    } finally {
      state.replaying = false;
      updateControls();
    }
  }

  cards.forEach((card) => {
    card.addEventListener("focus", () => selectCard(card));
    card.addEventListener("click", () => {
      selectCard(card);
      transitionTo("detail");
    });
  });

  shotGrid.addEventListener("keydown", (event) => {
    const currentIndex = cards.indexOf(document.activeElement);
    if (currentIndex < 0) return;

    const columns = getComputedStyle(shotGrid).gridTemplateColumns.split(" ").length;
    let nextIndex = currentIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = currentIndex + 1;
        break;
      case "ArrowLeft":
        nextIndex = currentIndex - 1;
        break;
      case "ArrowDown":
        nextIndex = currentIndex + columns;
        break;
      case "ArrowUp":
        nextIndex = currentIndex - columns;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = cards.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    nextIndex = Math.max(0, Math.min(cards.length - 1, nextIndex));
    selectCard(cards[nextIndex], true);
  });

  viewToggle.addEventListener("click", () => {
    transitionTo(state.view === "grid" ? "detail" : "grid");
  });

  closeButton.addEventListener("click", () => transitionTo("grid"));
  replayButton.addEventListener("click", replayExpansion);

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;

    const target = event.target;
    if (target instanceof Element && target.closest("input, textarea, select, [contenteditable='true']")) return;

    if (event.key === "Escape" && state.view === "detail") {
      event.preventDefault();
      transitionTo("grid");
      return;
    }

    if (event.key.toLowerCase() === "r" && !event.repeat) {
      event.preventDefault();
      replayExpansion();
    }
  });

  function handleMotionPreferenceChange() {
    const wasAnimating = state.animating;

    if (activeTransition) {
      try {
        activeTransition.skipTransition();
      } catch (error) {
        // The transition may already have finished between the event and this handler.
      }
    }

    activeAnimations.forEach((animation) => {
      try {
        animation.cancel();
      } catch (error) {
        // Cancelling an already settled animation is harmless.
      }
    });

    updateModeUI();
    updateControls();

    if (wasAnimating) {
      announce("Reduced motion enabled. The current view change is now instant.");
    }
  }

  if (typeof motionQuery.addEventListener === "function") {
    motionQuery.addEventListener("change", handleMotionPreferenceChange);
  } else if (typeof motionQuery.addListener === "function") {
    motionQuery.addListener(handleMotionPreferenceChange);
  }

  selectCard(cards[0]);
  assignSharedName();
  updateControls();
  updateModeUI();
})();
