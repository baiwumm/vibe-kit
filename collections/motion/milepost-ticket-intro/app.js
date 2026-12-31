const DURATION = 1800;
const FEED_END = 0.2;
const PUNCH_START = 0.12;
const PUNCH_STEP = 0.04;
const PUNCH_DURATION = 0.07;
const ROUTE_START = 0.45;
const ROUTE_END = 0.68;
const STAMP_START = 0.66;
const STAMP_END = 0.8;

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const ticket = document.querySelector("#ticket");
const routeLine = document.querySelector("#route-line");
const stamp = document.querySelector("#ticket-stamp");
const chads = Array.from(document.querySelectorAll(".chad"));
const cueItems = Array.from(document.querySelectorAll(".cue-item"));
const progress = document.querySelector("#intro-progress");
const timecode = document.querySelector("#timecode");
const cueCount = document.querySelector("#cue-count");
const phaseLabel = document.querySelector("#phase-label");
const statusChip = document.querySelector("#status-chip");
const statusText = document.querySelector("#status-text");
const replayButton = document.querySelector("#replay");
const skipButton = document.querySelector("#skip");
const announcer = document.querySelector("#intro-status");

const state = {
  elapsed: 0,
  lastTimestamp: 0,
  rafId: 0,
  running: false,
  completed: false,
  lastTenth: -1,
  lastPhase: -1,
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

function getPhase(normalized) {
  if (normalized < PUNCH_START) return 0;
  if (normalized < ROUTE_START) return 1;
  if (normalized < STAMP_START) return 2;
  return 3;
}

function renderCues(phase) {
  if (phase === state.lastPhase) return;
  state.lastPhase = phase;

  cueItems.forEach((item, index) => {
    if (index < phase) {
      item.dataset.state = "complete";
    } else if (index === phase) {
      item.dataset.state = "active";
    } else {
      item.dataset.state = "pending";
    }
  });

  cueCount.textContent = `Cue ${String(phase + 1).padStart(2, "0")} / 04`;
}

function renderFrame(normalized) {
  const value = clamp(normalized);
  const feedProgress = easeOutCubic(clamp(value / FEED_END));

  ticket.style.transform = `translate3d(${(1 - feedProgress) * -140}%, 0, 0)`;

  chads.forEach((chad, index) => {
    const start = PUNCH_START + index * PUNCH_STEP;
    const localProgress = clamp((value - start) / PUNCH_DURATION);
    const eased = easeOutCubic(localProgress);
    const direction = index % 2 === 0 ? 1 : -1;
    const x = direction * eased * 24;
    const y = eased * 34;
    const rotation = direction * eased * 72;
    const scale = 1 - eased * 0.32;

    chad.style.opacity = String(1 - eased);
    chad.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg) scale(${scale})`;
  });

  const routeProgress = easeOutCubic(clamp((value - ROUTE_START) / (ROUTE_END - ROUTE_START)));
  routeLine.style.transform = `scaleX(${routeProgress})`;

  const stampProgress = easeOutCubic(clamp((value - STAMP_START) / (STAMP_END - STAMP_START)));
  stamp.style.opacity = String(stampProgress);
  stamp.style.transform = `scale(${1.35 - stampProgress * 0.35}) rotate(-8deg)`;

  const percent = Math.round(value * 100);
  const tenth = Math.floor(value * DURATION / 100) / 10;

  if (tenth !== state.lastTenth) {
    state.lastTenth = tenth;
    progress.value = String(percent);
    timecode.textContent = `${tenth.toFixed(1).padStart(4, "0")} / 01.8`;
  }

  const phase = getPhase(value);
  renderCues(phase);

  if (phase === 0) {
    phaseLabel.textContent = "Ticket entering";
    setStatus("Feeding ticket", "queued");
    announce("Ticket entering the registration gate.");
  } else if (phase === 1) {
    phaseLabel.textContent = "Registration punches";
    setStatus("Registering", "queued");
    announce("Registration punches are clearing the monogram.");
  } else if (phase === 2) {
    phaseLabel.textContent = "Route lock";
    setStatus("Locking route", "queued");
    announce("Locking the route from North Quay to Central.");
  } else {
    phaseLabel.textContent = "Final hold";
    setStatus("Mark hold", "queued");
    announce("Holding the registered Milepost mark.");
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

  ticket.style.transform = "translate3d(0, 0, 0)";
  routeLine.style.transform = "scaleX(1)";
  stamp.style.opacity = "1";
  stamp.style.transform = "scale(1) rotate(-8deg)";

  chads.forEach((chad) => {
    chad.style.opacity = "0";
    chad.style.transform = "translate3d(0, 34px, 0) rotate(24deg) scale(0.68)";
  });

  progress.value = "100";
  timecode.textContent = "01.8 / 01.8";
  state.lastTenth = 1.8;
  phaseLabel.textContent = "Registered";
  setStatus("Intro ready", "ready");

  cueItems.forEach((item) => {
    item.dataset.state = "complete";
  });
  cueCount.textContent = "Cue 04 / 04";
  state.lastPhase = 4;
  skipButton.disabled = true;
  document.documentElement.dataset.motion = "complete";
  announce("Intro ready. The Milepost ticket is registered.");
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
  state.lastTenth = -1;
  state.lastPhase = -1;
  state.running = true;
  state.completed = false;
  skipButton.disabled = false;
  document.documentElement.dataset.motion = "running";
  renderFrame(0);
  announce("Milepost ticket intro started.");
  state.rafId = window.requestAnimationFrame(tick);
}

function stopFrame() {
  state.running = false;
  state.lastTimestamp = 0;

  if (state.rafId) {
    window.cancelAnimationFrame(state.rafId);
    state.rafId = 0;
  }
}

function handleMotionChange(event) {
  if (event.matches) renderFinal();
}

function addMediaListener(query, listener) {
  if (typeof query.addEventListener === "function") {
    query.addEventListener("change", listener);
  } else {
    query.addListener(listener);
  }
}

replayButton.addEventListener("click", start);
skipButton.addEventListener("click", renderFinal);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopFrame();
    return;
  }

  if (!state.completed && !state.running && !motionQuery.matches) {
    state.running = true;
    state.lastTimestamp = 0;
    state.rafId = window.requestAnimationFrame(tick);
  }
});

addMediaListener(motionQuery, handleMotionChange);

if (motionQuery.matches) {
  renderFinal();
} else {
  start();
}
