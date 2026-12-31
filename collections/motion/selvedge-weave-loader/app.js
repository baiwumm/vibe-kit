const ROW_COUNT = 18;
const DURATION = 1500;
const ROW_START = 0.02;
const ROW_STEP = 0.045;
const ROW_DURATION = 0.055;
const WEAVE_END = ROW_START + (ROW_COUNT - 1) * ROW_STEP + ROW_DURATION;

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const rows = Array.from(document.querySelectorAll(".weft-row"));
const shuttle = document.querySelector("#shuttle");
const progress = document.querySelector("#weave-progress");
const progressValue = document.querySelector("#progress-value");
const pickCount = document.querySelector("#pick-count");
const phaseLabel = document.querySelector("#phase-label");
const statusChip = document.querySelector("#status-chip");
const statusText = document.querySelector("#status-text");
const toggleButton = document.querySelector("#toggle-motion");
const toggleLabel = document.querySelector("#toggle-label");
const replayButton = document.querySelector("#replay");
const announcer = document.querySelector("#loader-status");

const state = {
  elapsed: 0,
  lastTimestamp: 0,
  rafId: 0,
  running: false,
  completed: false,
  lastPercent: -1,
  lastAnnouncement: "",
};

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}

function announce(message) {
  if (state.lastAnnouncement === message) return;
  state.lastAnnouncement = message;
  announcer.textContent = message;
}

function setStatus(label, mode) {
  statusText.textContent = label;
  statusChip.dataset.state = mode;
}

function setToggleLabel(label, mode) {
  toggleLabel.textContent = label;
  toggleButton.dataset.mode = mode;
}

function renderFrame(value) {
  const normalized = clamp(value);
  let completedRows = 0;

  for (let index = 0; index < rows.length; index += 1) {
    const start = ROW_START + index * ROW_STEP;
    const localProgress = clamp((normalized - start) / ROW_DURATION);
    const eased = easeOutCubic(localProgress);
    const row = rows[index];

    row.style.transform = `scaleX(${eased})`;
    row.style.opacity = String(eased);

    if (localProgress >= 1) completedRows += 1;
  }

  if (normalized < ROW_START || normalized > WEAVE_END) {
    shuttle.style.opacity = "0";
  } else {
    const activeIndex = clamp(
      Math.floor((normalized - ROW_START) / ROW_STEP),
      0,
      ROW_COUNT - 1,
    );
    const start = ROW_START + activeIndex * ROW_STEP;
    const localProgress = clamp((normalized - start) / ROW_DURATION);
    const leftToRight = activeIndex % 2 === 0;
    const x = leftToRight ? 48 + localProgress * 624 : 672 - localProgress * 624;
    const y = 63 + activeIndex * 17;

    shuttle.setAttribute("transform", `translate(${x} ${y})`);
    shuttle.style.opacity = "1";
  }

  const percent = Math.round(normalized * 100);
  if (percent !== state.lastPercent) {
    state.lastPercent = percent;
    progress.value = String(percent);
    progressValue.textContent = `${percent}%`;
  }

  pickCount.textContent = String(completedRows).padStart(2, "0");

  if (normalized < ROW_START) {
    phaseLabel.textContent = "Setting the warp";
    setStatus("Preparing the warp", "preparing");
  } else if (normalized < WEAVE_END) {
    const activeIndex = clamp(
      Math.floor((normalized - ROW_START) / ROW_STEP) + 1,
      1,
      ROW_COUNT,
    );
    phaseLabel.textContent = `Weaving pick ${String(activeIndex).padStart(2, "0")}`;
    setStatus(`Weaving ${String(activeIndex).padStart(2, "0")} / ${ROW_COUNT}`, "weaving");
  } else {
    phaseLabel.textContent = "Finishing the selvedge";
    setStatus("Finishing the selvedge", "weaving");
  }
}

function renderFinal() {
  state.running = false;
  state.completed = true;
  state.elapsed = DURATION;
  state.lastTimestamp = 0;

  if (state.rafId) {
    window.cancelAnimationFrame(state.rafId);
    state.rafId = 0;
  }

  for (const row of rows) {
    row.style.transform = "none";
    row.style.opacity = "1";
  }

  shuttle.style.opacity = "0";
  progress.value = "100";
  progressValue.textContent = "100%";
  state.lastPercent = 100;
  pickCount.textContent = String(ROW_COUNT);
  phaseLabel.textContent = "Proof complete";
  setStatus("Proof ready", "ready");
  setToggleLabel(motionQuery.matches ? "Motion reduced" : "Complete", "complete");
  toggleButton.disabled = true;
  document.documentElement.dataset.motion = "complete";
  announce("Proof ready. The 18-pick swatch is complete.");
}

function tick(timestamp) {
  if (!state.running) return;

  if (!state.lastTimestamp) state.lastTimestamp = timestamp;
  const delta = timestamp - state.lastTimestamp;
  state.lastTimestamp = timestamp;
  state.elapsed = Math.min(DURATION, state.elapsed + delta);

  renderFrame(state.elapsed / DURATION);

  if (state.elapsed >= DURATION) {
    renderFinal();
    return;
  }

  state.rafId = window.requestAnimationFrame(tick);
}

function start() {
  if (state.rafId) {
    window.cancelAnimationFrame(state.rafId);
    state.rafId = 0;
  }

  if (motionQuery.matches) {
    renderFinal();
    return;
  }

  state.elapsed = 0;
  state.lastTimestamp = 0;
  state.lastPercent = -1;
  state.running = true;
  state.completed = false;
  toggleButton.disabled = false;
  setToggleLabel("Pause", "running");
  document.documentElement.dataset.motion = "running";
  renderFrame(0);
  announce("Weaving started.");
  state.rafId = window.requestAnimationFrame(tick);
}

function pause() {
  if (!state.running) return;

  state.running = false;
  state.lastTimestamp = 0;

  if (state.rafId) {
    window.cancelAnimationFrame(state.rafId);
    state.rafId = 0;
  }

  setToggleLabel("Resume", "paused");
  setStatus("Proof paused", "paused");
  phaseLabel.textContent = "Proof paused";
  announce("Weaving paused.");
}

function resume() {
  if (state.completed || state.running || motionQuery.matches) return;

  state.running = true;
  state.lastTimestamp = 0;
  setToggleLabel("Pause", "running");
  setStatus("Weaving in progress", "weaving");
  announce("Weaving resumed.");
  state.rafId = window.requestAnimationFrame(tick);
}

function handleMotionChange(event) {
  if (event.matches) {
    renderFinal();
  }
}

function addMediaListener(query, listener) {
  if (typeof query.addEventListener === "function") {
    query.addEventListener("change", listener);
  } else {
    query.addListener(listener);
  }
}

toggleButton.addEventListener("click", () => {
  if (state.running) {
    pause();
  } else {
    resume();
  }
});

replayButton.addEventListener("click", start);

document.addEventListener("visibilitychange", () => {
  if (document.hidden && state.running) pause();
});

addMediaListener(motionQuery, handleMotionChange);

if (motionQuery.matches) {
  renderFinal();
} else {
  start();
}
