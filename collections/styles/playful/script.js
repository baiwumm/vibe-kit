(() => {
  "use strict";

  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motionToggle = document.getElementById("motion-toggle");
  const motionLabel = motionToggle.querySelector(".motion-toggle__label");
  let userPaused = false;

  root.classList.remove("no-js");

  document.querySelectorAll("[data-enhance]").forEach((element) => {
    element.disabled = false;
  });

  const motionIsPaused = () => userPaused || reducedMotion.matches;

  function replay(element, className) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
  }

  function syncMotionControl() {
    const paused = motionIsPaused();
    root.dataset.motion = paused ? "paused" : "running";
    motionToggle.disabled = reducedMotion.matches;
    motionToggle.setAttribute("aria-pressed", String(paused));
    motionToggle.setAttribute(
      "aria-label",
      reducedMotion.matches
        ? "Decorative motion reduced by your system"
        : paused
          ? "Resume decorative motion"
          : "Pause decorative motion",
    );
    motionLabel.textContent = reducedMotion.matches
      ? "Motion: reduced"
      : paused
        ? "Motion: paused"
        : "Motion: on";

    if (paused) {
      document.querySelectorAll(".is-spinning, .is-demo-running, .is-popping").forEach((element) => {
        element.classList.remove("is-spinning", "is-demo-running", "is-popping");
      });
    }
  }

  motionToggle.addEventListener("click", () => {
    userPaused = !userPaused;
    syncMotionControl();
  });

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", syncMotionControl);
  } else {
    reducedMotion.addListener(syncMotionControl);
  }

  syncMotionControl();

  const heroPlay = document.getElementById("hero-play");
  const playMessage = document.getElementById("play-message");
  const playMessages = [
    "Excellent wobble. No ideas were harmed.",
    "That one has launch energy.",
    "A very good kind of unnecessary.",
    "Messy approved. Try another spin.",
  ];
  let spinCount = 0;

  heroPlay.addEventListener("click", () => {
    spinCount += 1;
    playMessage.textContent = playMessages[(spinCount - 1) % playMessages.length];
    if (!motionIsPaused()) {
      replay(heroPlay, "is-spinning");
    }
  });

  const copyStatus = document.getElementById("copy-status");

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to the local selection-based copy path.
      }
    }

    const previousFocus = document.activeElement;
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }

    textarea.remove();
    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus({ preventScroll: true });
    }
    return copied;
  }

  document.querySelectorAll("[data-copy]").forEach((swatch) => {
    swatch.addEventListener("click", async () => {
      const value = swatch.dataset.copy;
      const name = swatch.dataset.colorName;
      const copied = await copyText(value);
      const action = swatch.querySelector(".swatch__action");

      copyStatus.textContent = "";
      window.setTimeout(() => {
        copyStatus.textContent = copied
          ? `${name} ${value} copied to the clipboard.`
          : `Could not copy ${value}. You can select the hex value shown on the swatch.`;
      }, 30);

      swatch.classList.toggle("is-copied", copied);
      action.textContent = copied ? "Copied" : "Select";
      window.setTimeout(() => {
        swatch.classList.remove("is-copied");
        action.textContent = "Copy";
      }, 1600);
    });
  });

  const buttonStatus = document.getElementById("button-status");
  document.querySelectorAll("[data-button-demo]").forEach((button) => {
    button.addEventListener("click", () => {
      buttonStatus.textContent = `${button.dataset.buttonDemo} button pressed. Its visible label and focus state carry the interaction.`;
    });
  });

  const badgeForm = document.getElementById("badge-form");
  const inventionInput = document.getElementById("invention-name");
  const inventionError = document.getElementById("invention-error");
  const badgeStatus = document.getElementById("badge-status");
  const badgePreview = document.getElementById("badge-preview");
  const badgeName = document.getElementById("badge-name");

  function clearInventionError() {
    inventionInput.removeAttribute("aria-invalid");
    inventionError.hidden = true;
  }

  inventionInput.addEventListener("input", () => {
    if (inventionInput.hasAttribute("aria-invalid") && inventionInput.value.trim()) {
      clearInventionError();
    }
  });

  badgeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const invention = inventionInput.value.trim().replace(/\s+/g, " ");

    if (!invention) {
      inventionInput.setAttribute("aria-invalid", "true");
      inventionError.textContent = "Give your invention a name first.";
      inventionError.hidden = false;
      badgeStatus.textContent = "";
      inventionInput.focus();
      return;
    }

    if (invention.length > 24) {
      inventionInput.setAttribute("aria-invalid", "true");
      inventionError.textContent = "Keep the name to 24 characters or fewer.";
      inventionError.hidden = false;
      badgeStatus.textContent = "";
      inventionInput.focus();
      return;
    }

    clearInventionError();
    inventionInput.value = invention;
    badgeName.textContent = invention;
    badgeStatus.textContent = `${invention} is ready for the workshop. Nothing was sent or stored.`;
    if (!motionIsPaused()) {
      replay(badgePreview, "is-popping");
    }
  });

  badgeForm.querySelectorAll('input[name="badge-color"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        badgePreview.dataset.color = radio.value;
      }
    });
  });

  const workshopTabs = Array.from(document.querySelectorAll("[data-workshop-tab]"));

  function activateWorkshopTab(tab, moveFocus = false) {
    workshopTabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute("aria-controls"));
      if (panel) {
        panel.hidden = !selected;
      }
    });

    if (moveFocus) {
      tab.focus();
    }
  }

  workshopTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      activateWorkshopTab(tab);
    });

    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;

      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % workshopTabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + workshopTabs.length) % workshopTabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = workshopTabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      activateWorkshopTab(workshopTabs[nextIndex], true);
    });
  });

  activateWorkshopTab(workshopTabs[0]);

  const workshopStatus = document.getElementById("workshop-status");
  const workshopSaveButtons = Array.from(document.querySelectorAll("[data-workshop-save]"));

  workshopSaveButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const willSave = button.getAttribute("aria-pressed") !== "true";

      workshopSaveButtons.forEach((item) => {
        item.setAttribute("aria-pressed", "false");
        item.textContent = "Save workshop";
      });

      if (willSave) {
        button.setAttribute("aria-pressed", "true");
        button.textContent = "On your short list";
        workshopStatus.textContent = `${button.dataset.workshopName} is on your short list.`;
      } else {
        workshopStatus.textContent = `${button.dataset.workshopName} was removed from your short list.`;
      }
    });
  });

  const motionChoices = Array.from(document.querySelectorAll("[data-motion-demo]"));
  const motionPreview = document.getElementById("motion-preview");
  const motionPreviewCaption = document.getElementById("motion-preview-caption");
  const motionDescription = document.getElementById("motion-demo-description");
  const motionDemoStatus = document.getElementById("motion-demo-status");
  const motionDemos = {
    nudge: {
      label: "Nudge",
      duration: "160ms",
      description: "Nudge shifts the shape two pixels, then settles. Use it for hover, press, and selection feedback.",
    },
    pop: {
      label: "Pop",
      duration: "280ms",
      description: "Pop gives one controlled celebration. Use it when something is completed, never for routine navigation.",
    },
    drift: {
      label: "Drift",
      duration: "8s ambient",
      description: "Drift adds quiet background life. Keep it decorative, pausable, and independent from the reading order.",
    },
  };

  motionChoices.forEach((choice) => {
    choice.addEventListener("click", () => {
      const demoName = choice.dataset.motionDemo;
      const demo = motionDemos[demoName];

      motionChoices.forEach((item) => {
        item.setAttribute("aria-pressed", String(item === choice));
      });

      motionPreview.classList.remove("is-demo-running");
      motionPreview.dataset.demo = demoName;
      motionPreviewCaption.textContent = `${demo.label} · ${demo.duration}`;
      motionDescription.textContent = demo.description;

      if (!motionIsPaused()) {
        void motionPreview.offsetWidth;
        motionPreview.classList.add("is-demo-running");
      }

      motionDemoStatus.textContent = motionIsPaused()
        ? `${demo.label} selected. Motion is paused, so the state is shown without movement.`
        : `${demo.label} demonstration selected. ${demo.description}`;
    });
  });
})();
