(() => {
  "use strict";

  const toast = document.querySelector("#toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;

    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        return true;
      } catch {
        // Local files and restricted browsers may deny the async clipboard API.
      }
    }

    const activeElement = document.activeElement;
    const textarea = document.createElement("textarea");
    textarea.value = value;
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
    if (activeElement instanceof HTMLElement) {
      activeElement.focus({ preventScroll: true });
    }
    return copied;
  }

  document.addEventListener("click", async (event) => {
    if (!(event.target instanceof Element)) return;

    const trigger = event.target.closest("[data-copy]");
    if (!trigger) return;

    const value = trigger.getAttribute("data-copy");
    if (!value) return;

    const copied = await copyText(value);
    if (!copied) {
      showToast(`Could not copy ${value}. Select the value manually.`);
      return;
    }

    const label = trigger.getAttribute("data-copy-label") || value;
    showToast(`Copied ${label}`);
  });

  const motionToggle = document.querySelector("#motion-toggle");
  const motionCups = document.querySelectorAll(".motion-study__cup, .ritual-card");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let steamPaused = false;

  function renderMotionState() {
    if (!motionToggle) return;

    const isReduced = reducedMotion.matches;
    motionToggle.disabled = isReduced;
    motionToggle.setAttribute("aria-pressed", String(isReduced || steamPaused));
    motionToggle.textContent = isReduced ? "Motion reduced" : steamPaused ? "Resume steam" : "Pause steam";
    motionCups.forEach((cup) => cup.classList.toggle("is-still", isReduced || steamPaused));
  }

  motionToggle?.addEventListener("click", () => {
    steamPaused = !steamPaused;
    renderMotionState();
  });

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", renderMotionState);
  } else if (typeof reducedMotion.addListener === "function") {
    reducedMotion.addListener(renderMotionState);
  }

  renderMotionState();

  const form = document.querySelector("#ritual-form");
  const sittingInput = document.querySelector("#sitting-name");
  const formStatus = document.querySelector("#form-status");

  function setFormStatus(message) {
    if (formStatus) formStatus.textContent = message;
  }

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const sittingName = sittingInput.value.trim();
    if (!sittingName) {
      sittingInput.setCustomValidity("Give this sitting a short name.");
      sittingInput.reportValidity();
      return;
    }

    sittingInput.setCustomValidity("");
    setFormStatus(`“${sittingName}” is kept for this visit only.`);
  });

  sittingInput?.addEventListener("input", () => {
    sittingInput.setCustomValidity("");
    if (formStatus?.textContent) setFormStatus("");
  });

  form?.addEventListener("reset", () => {
    sittingInput?.setCustomValidity("");
    setFormStatus("");
  });

  const ritualButton = document.querySelector("#select-ritual");
  const ritualButtonLabel = ritualButton?.querySelector("span");

  ritualButton?.addEventListener("click", () => {
    const selected = ritualButton.getAttribute("aria-pressed") !== "true";
    ritualButton.setAttribute("aria-pressed", String(selected));
    if (ritualButtonLabel) {
      ritualButtonLabel.textContent = selected ? "Chosen for today" : "Choose this ritual";
    }
  });

  const notice = document.querySelector("#notice");
  const dismissNotice = document.querySelector("#dismiss-notice");
  const componentsTitle = document.querySelector("#components-title");

  dismissNotice?.addEventListener("click", () => {
    if (!notice) return;
    notice.hidden = true;
    componentsTitle?.focus({ preventScroll: true });
  });
})();
