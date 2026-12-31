(() => {
  "use strict";

  const root = document.documentElement;
  const liveRegion = document.querySelector("[data-live-region]");
  const motionButtons = Array.from(document.querySelectorAll("[data-motion-toggle]"));
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let motionPaused = motionPreference.matches;
  let motionOverridden = false;
  let revealObserver = null;

  root.classList.add("js");

  function announce(message) {
    if (!liveRegion) return;
    liveRegion.textContent = "";
    window.setTimeout(() => {
      liveRegion.textContent = message;
    }, 30);
  }

  function setupReveals() {
    const items = Array.from(document.querySelectorAll(".reveal"));

    if (motionPaused || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    if (revealObserver) revealObserver.disconnect();

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    items.forEach((item) => {
      if (!item.classList.contains("is-visible")) revealObserver.observe(item);
    });
  }

  function renderMotion(shouldAnnounce = false) {
    root.dataset.motion = motionPaused ? "paused" : "running";

    motionButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(!motionPaused));
      button.setAttribute("aria-label", motionPaused ? "Start ambient motion" : "Pause ambient motion");
      const label = button.querySelector("[data-motion-label]");
      if (label) label.textContent = motionPaused ? "Motion off" : "Motion on";
    });

    setupReveals();

    if (shouldAnnounce) {
      announce(motionPaused ? "Ambient motion paused." : "Ambient motion started.");
    }
  }

  motionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      motionOverridden = true;
      motionPaused = !motionPaused;
      renderMotion(true);
    });
  });

  function handleMotionPreferenceChange(event) {
    if (motionOverridden) return;
    motionPaused = event.matches;
    renderMotion(true);
  }

  if (typeof motionPreference.addEventListener === "function") {
    motionPreference.addEventListener("change", handleMotionPreferenceChange);
  } else if (typeof motionPreference.addListener === "function") {
    motionPreference.addListener(handleMotionPreferenceChange);
  }

  function fallbackCopy(text) {
    const previousFocus = document.activeElement;
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.setAttribute("aria-hidden", "true");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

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

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        return fallbackCopy(text);
      }
    }
    return fallbackCopy(text);
  }

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const text = button.dataset.copy || "";
      const copied = await copyText(text);
      const tokenName = button.querySelector("strong")?.textContent;
      const label = button.dataset.copyLabel || (tokenName ? `${tokenName} ${text}` : text.length <= 20 ? text : "palette");
      announce(copied ? `${label} copied to clipboard.` : `Could not copy ${label}. Select the value manually.`);
    });
  });

  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.getElementById(button.dataset.copyTarget);
      if (!target) return;
      const copied = await copyText(target.textContent.trim());
      const label = button.dataset.copyLabel || "Token excerpt";
      announce(copied ? `${label} copied to clipboard.` : `Could not copy ${label}. Select the code manually.`);
    });
  });

  const tablist = document.querySelector("[role='tablist']");
  const tabs = tablist ? Array.from(tablist.querySelectorAll("[role='tab']")) : [];

  function activateTab(nextTab, moveFocus = false) {
    tabs.forEach((tab) => {
      const selected = tab === nextTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });

    if (moveFocus) nextTab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;

      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;
      else return;

      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    });
  });

  const glowToggle = document.querySelector("[data-glow-toggle]");
  if (glowToggle) {
    glowToggle.addEventListener("click", () => {
      const checked = glowToggle.getAttribute("aria-checked") !== "true";
      glowToggle.setAttribute("aria-checked", String(checked));
      const consoleCard = glowToggle.closest("[data-glow]");
      if (consoleCard) consoleCard.dataset.glow = checked ? "on" : "off";
      announce(`Adaptive glow ${checked ? "enabled" : "disabled"}.`);
    });
  }

  const sensitivity = document.getElementById("sensitivity");
  const sensitivityValue = document.getElementById("sensitivity-value");
  if (sensitivity && sensitivityValue) {
    const updateSensitivity = () => {
      const value = Number(sensitivity.value);
      sensitivityValue.textContent = `${value}%`;
      sensitivity.style.setProperty("--range", `${value}%`);
    };
    sensitivity.addEventListener("input", updateSensitivity);
    updateSensitivity();
  }

  const scanButton = document.querySelector("[data-scan]");
  const scanStatus = document.querySelector("[data-scan-status]");
  if (scanButton && scanStatus) {
    scanButton.addEventListener("click", () => {
      scanButton.disabled = true;
      scanStatus.textContent = "Sweeping spectral bands…";
      announce("Simulated scan started.");

      window.setTimeout(() => {
        scanStatus.textContent = "Sweep complete · coherence 0.91 · no anomalies.";
        scanButton.disabled = false;
        announce("Simulated scan complete. Coherence 0.91. No anomalies.");
      }, 900);
    });
  }

  renderMotion();
})();
