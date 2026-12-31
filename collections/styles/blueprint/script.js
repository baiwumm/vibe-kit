(() => {
  "use strict";

  const copyButtons = document.querySelectorAll("[data-copy]");
  const copyStatus = document.querySelector("#copy-status");
  const stationForm = document.querySelector("#station-form");
  const stationCode = document.querySelector("#station-code");
  const stationFeedback = document.querySelector("#station-feedback");
  const motionToggle = document.querySelector("#motion-toggle");
  const motionStatus = document.querySelector("#motion-toggle-status");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const stationPattern = /^[A-Z]{2}-\d{2}$/;

  let statusTimer;
  let motionPaused = false;

  function renderMotionState() {
    const systemPaused = reducedMotion.matches;
    const paused = motionPaused || systemPaused;
    document.documentElement.dataset.motion = paused ? "paused" : "running";

    if (!motionToggle || !motionStatus) return;

    motionToggle.setAttribute("aria-pressed", String(motionPaused));
    motionToggle.disabled = systemPaused;
    motionStatus.textContent = systemPaused
      ? "Motion reduced by system preference"
      : motionPaused
        ? "Motion paused"
        : "Motion running";
  }

  function announce(message) {
    if (!copyStatus) return;

    window.clearTimeout(statusTimer);
    copyStatus.textContent = message;
    copyStatus.classList.add("is-visible");
    statusTimer = window.setTimeout(() => {
      copyStatus.classList.remove("is-visible");
    }, 2600);
  }

  function fallbackCopy(value) {
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.setAttribute("aria-hidden", "true");
    field.style.position = "fixed";
    field.style.top = "-9999px";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } finally {
      field.remove();
    }

    if (!copied) {
      throw new Error("Clipboard permission was not granted.");
    }
  }

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        return;
      } catch {
        // A local file can deny the async API while still allowing a user-gesture copy.
      }
    }

    fallbackCopy(value);
  }

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.dataset.copy;
      if (!value) return;

      try {
        await copyText(value);
        button.classList.add("is-copied");

        const feedback = button.querySelector("[data-copy-feedback]");
        if (feedback) feedback.textContent = "Copied";

        announce(`Copied ${value} to the clipboard.`);
        window.setTimeout(() => {
          button.classList.remove("is-copied");
          if (feedback) feedback.textContent = button.classList.contains("token-copy") ? "Copy token" : "Copy hex";
        }, 1600);
      } catch {
        announce(`Copy unavailable. Select ${value} manually.`);
      }
    });
  });

  function isValidStationCode(value) {
    return stationPattern.test(value);
  }

  function setStationState(valid, value) {
    if (!stationCode || !stationFeedback) return;

    stationCode.setAttribute("aria-invalid", String(!valid));
    stationFeedback.dataset.state = valid ? "valid" : "invalid";
    stationFeedback.textContent = valid
      ? `${value} matches the pattern. This local specimen performs no network lookup.`
      : "Invalid code. Use two letters, a hyphen, and two numbers—for example, MT-04.";
  }

  stationForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = stationCode.value.trim().toUpperCase();
    stationCode.value = value;
    const valid = isValidStationCode(value);
    setStationState(valid, value);
    if (!valid) stationCode.focus();
  });

  stationCode?.addEventListener("input", () => {
    if (stationCode.getAttribute("aria-invalid") === "true") {
      stationCode.setAttribute("aria-invalid", "false");
      stationFeedback.dataset.state = "";
      stationFeedback.textContent = "";
    }
  });

  motionToggle?.addEventListener("click", () => {
    motionPaused = !motionPaused;
    renderMotionState();
  });

  reducedMotion.addEventListener?.("change", renderMotionState);
  renderMotionState();
})();
