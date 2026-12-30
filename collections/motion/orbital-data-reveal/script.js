const DATASETS = {
  aster: {
    name: "Aster-7",
    code: "AST-7 / 42108",
    catalog: "42108",
    orbit: "LEO relay",
    epoch: "14:32:08 UTC",
    coordinateOrbit: "LEO relay · 53.2°",
    confidence: 98,
    note: "Clean acquisition after the northern handoff. The downlink is holding above its target window.",
    metrics: [
      {
        id: "velocity",
        label: "Velocity",
        value: 7.66,
        unit: "km/s",
        precision: 2,
        level: 0.82,
        delta: "+0.04",
        detail: "Relative ground speed",
      },
      {
        id: "altitude",
        label: "Altitude",
        value: 548,
        unit: "km",
        precision: 0,
        level: 0.68,
        delta: "+1.2",
        detail: "Mean height above sea level",
      },
      {
        id: "inclination",
        label: "Inclination",
        value: 53.2,
        unit: "deg",
        precision: 1,
        level: 0.54,
        delta: "±0.0",
        detail: "Orbit plane to the equator",
      },
      {
        id: "signal",
        label: "Signal",
        value: 98.4,
        unit: "%",
        precision: 1,
        level: 0.98,
        delta: "+0.8",
        detail: "Downlink stability",
      },
      {
        id: "power",
        label: "Power",
        value: 86,
        unit: "%",
        precision: 0,
        level: 0.86,
        delta: "−0.3",
        detail: "Battery reserve remaining",
      },
      {
        id: "thermal",
        label: "Thermal",
        value: 42.6,
        unit: "°C",
        precision: 1,
        level: 0.46,
        delta: "+0.2",
        detail: "Avionics bay temperature",
      },
    ],
  },
  nereid: {
    name: "Nereid-12",
    code: "NRD-12 / 52107",
    catalog: "52107",
    orbit: "Polar pass",
    epoch: "15:06:41 UTC",
    coordinateOrbit: "Polar pass · 97.8°",
    confidence: 95,
    note: "Polar ingress is nominal. A brief carrier dip is isolated to the southern horizon segment.",
    metrics: [
      {
        id: "velocity",
        label: "Velocity",
        value: 7.41,
        unit: "km/s",
        precision: 2,
        level: 0.79,
        delta: "−0.02",
        detail: "Relative ground speed",
      },
      {
        id: "altitude",
        label: "Altitude",
        value: 812,
        unit: "km",
        precision: 0,
        level: 0.74,
        delta: "+2.6",
        detail: "Mean height above sea level",
      },
      {
        id: "inclination",
        label: "Inclination",
        value: 97.8,
        unit: "deg",
        precision: 1,
        level: 0.98,
        delta: "+0.1",
        detail: "Orbit plane to the equator",
      },
      {
        id: "signal",
        label: "Signal",
        value: 94.7,
        unit: "%",
        precision: 1,
        level: 0.95,
        delta: "−1.1",
        detail: "Downlink stability",
      },
      {
        id: "power",
        label: "Power",
        value: 72,
        unit: "%",
        precision: 0,
        level: 0.72,
        delta: "−0.6",
        detail: "Battery reserve remaining",
      },
      {
        id: "thermal",
        label: "Thermal",
        value: 38.2,
        unit: "°C",
        precision: 1,
        level: 0.39,
        delta: "−0.4",
        detail: "Avionics bay temperature",
      },
    ],
  },
  helios: {
    name: "Helios-4",
    code: "HLS-4 / 36802",
    catalog: "36802",
    orbit: "High orbit",
    epoch: "16:18:22 UTC",
    coordinateOrbit: "High orbit · 0.4°",
    confidence: 91,
    note: "High-orbit handoff complete. The wider ground footprint is stable with mild thermal growth.",
    metrics: [
      {
        id: "velocity",
        label: "Velocity",
        value: 3.27,
        unit: "km/s",
        precision: 2,
        level: 0.35,
        delta: "+0.01",
        detail: "Relative ground speed",
      },
      {
        id: "altitude",
        label: "Altitude",
        value: 35786,
        unit: "km",
        precision: 0,
        level: 0.9,
        delta: "+0.8",
        detail: "Mean height above sea level",
      },
      {
        id: "inclination",
        label: "Inclination",
        value: 0.4,
        unit: "deg",
        precision: 1,
        level: 0.02,
        delta: "±0.0",
        detail: "Orbit plane to the equator",
      },
      {
        id: "signal",
        label: "Signal",
        value: 91.2,
        unit: "%",
        precision: 1,
        level: 0.91,
        delta: "+0.3",
        detail: "Downlink stability",
      },
      {
        id: "power",
        label: "Power",
        value: 94,
        unit: "%",
        precision: 0,
        level: 0.94,
        delta: "+0.5",
        detail: "Battery reserve remaining",
      },
      {
        id: "thermal",
        label: "Thermal",
        value: 61.8,
        unit: "°C",
        precision: 1,
        level: 0.64,
        delta: "+0.7",
        detail: "Avionics bay temperature",
      },
    ],
  },
};

const DURATION = 2800;
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointerQuery = window.matchMedia("(pointer: fine)");
const formatterCache = new Map();

const orbitStrokes = Array.from(document.querySelectorAll("[data-orbit]"));
const satellites = Array.from(document.querySelectorAll("[data-satellite]"));
const metricNodes = Array.from(document.querySelectorAll("[data-metric]"));
const ledgerRows = Array.from(document.querySelectorAll("[data-ledger]"));
const datasetButtons = Array.from(document.querySelectorAll("[data-dataset]"));
const datasetPicker = document.querySelector(".dataset-switcher");
const timelineProgress = document.querySelector("[data-timeline-progress]");
const centralReadout = document.querySelector("#central-readout");
const centralLabel = document.querySelector("#central-label");
const centralValue = document.querySelector("#central-value");
const centralUnit = document.querySelector("#central-unit");
const centralMeta = document.querySelector("#central-meta");
const centralLockText = document.querySelector("#central-lock-text");
const coordinateCode = document.querySelector("#coordinate-code");
const coordinateOrbit = document.querySelector("#coordinate-orbit");
const datasetCode = document.querySelector("#dataset-code");
const datasetEpoch = document.querySelector("#dataset-epoch");
const passNote = document.querySelector("#pass-note");
const confidenceValue = document.querySelector("#confidence-value");
const ledgerCount = document.querySelector("#ledger-count");
const elapsedValue = document.querySelector("#elapsed-value");
const statusChip = document.querySelector("#status-chip");
const statusText = document.querySelector("#status-text");
const announcer = document.querySelector("#announcer");
const replayButton = document.querySelector("#replay-button");
const orbitViewport = document.querySelector("#orbit-viewport");
const orbitTilt = document.querySelector("#orbit-tilt");

const nodeRefs = metricNodes.map((button) => ({
  button,
  metricId: button.dataset.metric,
  value: button.querySelector("[data-node-value]"),
  unit: button.querySelector("small"),
}));

const ledgerRefs = ledgerRows.map((row) => ({
  row,
  metricId: row.dataset.ledger,
  value: row.querySelector("[data-ledger-value]"),
  delta: row.querySelector("[data-ledger-delta]"),
  bar: row.querySelector("[data-ledger-bar]"),
}));

const state = {
  datasetId: "aster",
  metricId: "signal",
  startedAt: 0,
  progress: 0,
  rafId: 0,
  isAnimating: false,
};

let viewportRect = null;
let lastStatus = "";

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}

function easeOutBack(value) {
  const overshoot = 1.28;
  const shifted = value - 1;
  return 1 + (overshoot + 1) * shifted * shifted * shifted + overshoot * shifted * shifted;
}

function phase(progress, start, duration) {
  return clamp((progress - start) / duration);
}

function formatNumber(value, precision) {
  let formatter = formatterCache.get(precision);
  if (!formatter) {
    formatter = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
    });
    formatterCache.set(precision, formatter);
  }
  return formatter.format(value);
}

function getDataset() {
  return DATASETS[state.datasetId];
}

function getMetric(metricId) {
  return getDataset().metrics.find((metric) => metric.id === metricId);
}

function setStatus(label, mode) {
  if (lastStatus === label) return;
  lastStatus = label;
  statusText.textContent = label;
  statusChip.dataset.state = mode;
}

function updateSelection() {
  for (const node of nodeRefs) {
    const selected = node.metricId === state.metricId;
    node.button.classList.toggle("is-selected", selected);
    node.button.setAttribute("aria-pressed", String(selected));
  }

  const metric = getMetric(state.metricId);
  centralLabel.textContent = metric.label;
  centralUnit.textContent = metric.unit;
  centralMeta.textContent = metric.detail;
}

function updateDatasetCopy() {
  const dataset = getDataset();
  coordinateCode.textContent = dataset.code;
  coordinateOrbit.textContent = dataset.coordinateOrbit;
  datasetCode.textContent = dataset.code;
  datasetEpoch.textContent = dataset.epoch;
  passNote.textContent = dataset.note;

  for (const button of datasetButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.dataset === state.datasetId));
  }

  for (const node of nodeRefs) {
    const metric = getMetric(node.metricId);
    node.unit.textContent = metric.unit;
    node.button.setAttribute(
      "aria-label",
      `${metric.label}: ${formatNumber(metric.value, metric.precision)} ${metric.unit}. Show channel detail.`,
    );
  }

  for (const ledger of ledgerRefs) {
    const metric = getMetric(ledger.metricId);
    ledger.delta.textContent = metric.delta;
    ledger.bar.style.setProperty("--bar-level", String(metric.level));
  }

  updateSelection();
}

function renderFrame(progress) {
  state.progress = progress;
  const dataset = getDataset();
  const selectedMetric = getMetric(state.metricId);

  for (let index = 0; index < orbitStrokes.length; index += 1) {
    const strokeProgress = easeOutCubic(phase(progress, 0.02 + index * 0.08, 0.5));
    orbitStrokes[index].style.strokeDashoffset = String(1 - strokeProgress);
  }

  const satelliteProgress = easeOutCubic(phase(progress, 0.34, 0.36));
  for (const satellite of satellites) {
    satellite.style.opacity = String(0.18 + satelliteProgress * 0.82);
  }

  let revealedRows = 0;

  for (let index = 0; index < nodeRefs.length; index += 1) {
    const node = nodeRefs[index];
    const metric = getMetric(node.metricId);
    const reveal = phase(progress, 0.24 + index * 0.055, 0.27);
    const easedReveal = easeOutCubic(reveal);
    const nodeScale = 0.82 + easeOutBack(reveal) * 0.18;
    const shouldDisable = reveal < 0.995;

    if (node.button.disabled !== shouldDisable) node.button.disabled = shouldDisable;
    node.button.style.setProperty("--node-opacity", String(easedReveal));
    node.button.style.setProperty("--node-scale", String(nodeScale));
    node.button.style.setProperty("--node-shift", `${(1 - easedReveal) * 14}px`);
    node.value.textContent = formatNumber(metric.value * easedReveal, metric.precision);
  }

  for (let index = 0; index < ledgerRefs.length; index += 1) {
    const ledger = ledgerRefs[index];
    const metric = getMetric(ledger.metricId);
    const reveal = phase(progress, 0.32 + index * 0.055, 0.3);
    const easedReveal = easeOutCubic(reveal);
    const countProgress = easeOutCubic(phase(progress, 0.37 + index * 0.055, 0.34));

    ledger.row.style.setProperty("--row-opacity", String(easedReveal));
    ledger.row.style.setProperty("--row-x", `${(1 - easedReveal) * 18}px`);
    ledger.bar.style.transform = `scaleX(${metric.level * countProgress})`;
    ledger.value.textContent = formatNumber(metric.value * countProgress, metric.precision);

    if (reveal >= 0.995) revealedRows += 1;
  }

  const coreReveal = phase(progress, 0.42, 0.4);
  const coreEased = easeOutCubic(coreReveal);
  const coreCount = easeOutCubic(phase(progress, 0.48, 0.36));
  centralReadout.style.setProperty("--core-opacity", String(coreEased));
  centralReadout.style.setProperty("--core-scale", String(0.86 + coreEased * 0.14));
  centralValue.textContent = formatNumber(
    selectedMetric.value * coreCount,
    selectedMetric.precision,
  );
  centralLockText.textContent = progress >= 0.98 ? "Locked" : "Resolving";

  const confidenceCount = Math.round(dataset.confidence * coreCount);
  confidenceValue.textContent = `${confidenceCount}%`;
  ledgerCount.textContent = `${String(revealedRows).padStart(2, "0")} / 06`;
  elapsedValue.textContent = ((progress * DURATION) / 1000).toFixed(1);
  timelineProgress.style.strokeDashoffset = String(1 - progress);

  if (progress >= 1) {
    setStatus("Telemetry locked", "locked");
  } else if (progress >= 0.68) {
    setStatus("Synchronizing", "resolving");
  } else if (progress >= 0.28) {
    setStatus("Resolving", "resolving");
  } else {
    setStatus("Acquiring", "acquiring");
  }
}

function tick(now) {
  const progress = clamp((now - state.startedAt) / DURATION);

  if (progress < 1) {
    renderFrame(progress);
    state.rafId = window.requestAnimationFrame(tick);
    return;
  }

  state.isAnimating = false;
  renderFrame(1);
  announcer.textContent = `${getDataset().name} telemetry reveal complete.`;
}

function restartTimeline() {
  window.cancelAnimationFrame(state.rafId);
  state.progress = 0;
  renderFrame(0);

  if (motionQuery.matches) {
    state.isAnimating = false;
    renderFrame(1);
    return;
  }

  state.isAnimating = true;
  state.startedAt = window.performance.now();
  state.rafId = window.requestAnimationFrame(tick);
}

function selectDataset(datasetId) {
  if (!DATASETS[datasetId] || datasetId === state.datasetId) return;
  state.datasetId = datasetId;
  updateDatasetCopy();
  restartTimeline();
  announcer.textContent = `${getDataset().name} dataset loaded.`;
}

function selectMetric(metricId) {
  if (metricId === state.metricId) return;
  state.metricId = metricId;
  updateSelection();
  renderFrame(state.progress);

  const metric = getMetric(metricId);
  announcer.textContent = `${metric.label}: ${formatNumber(metric.value, metric.precision)} ${metric.unit}. ${metric.detail}.`;
}

function updateTiltAvailability() {
  const enabled = finePointerQuery.matches && !motionQuery.matches;
  orbitTilt.dataset.tilt = enabled ? "active" : "off";
  if (!enabled) resetTilt();
}

function resetTilt() {
  orbitTilt.style.setProperty("--tilt-x", "0deg");
  orbitTilt.style.setProperty("--tilt-y", "0deg");
}

for (const button of datasetButtons) {
  button.addEventListener("click", () => selectDataset(button.dataset.dataset));
}

datasetPicker.addEventListener("keydown", (event) => {
  const currentIndex = datasetButtons.indexOf(document.activeElement);
  if (currentIndex === -1) return;

  let nextIndex;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    nextIndex = (currentIndex + 1) % datasetButtons.length;
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    nextIndex = (currentIndex - 1 + datasetButtons.length) % datasetButtons.length;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = datasetButtons.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  const nextButton = datasetButtons[nextIndex];
  nextButton.focus();
  nextButton.click();
});

for (const node of nodeRefs) {
  node.button.addEventListener("click", () => selectMetric(node.metricId));
}

replayButton.addEventListener("click", () => {
  restartTimeline();
  announcer.textContent = motionQuery.matches
    ? `${getDataset().name} static telemetry state restored.`
    : `Replaying ${getDataset().name} telemetry reveal.`;
});

orbitViewport.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse" && finePointerQuery.matches && !motionQuery.matches) {
    viewportRect = orbitViewport.getBoundingClientRect();
  }
});

orbitViewport.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || !finePointerQuery.matches || motionQuery.matches) return;
  if (!viewportRect) viewportRect = orbitViewport.getBoundingClientRect();

  const normalizedX = clamp((event.clientX - viewportRect.left) / viewportRect.width, 0, 1) - 0.5;
  const normalizedY = clamp((event.clientY - viewportRect.top) / viewportRect.height, 0, 1) - 0.5;
  orbitTilt.style.setProperty("--tilt-x", `${(-normalizedY * 4).toFixed(2)}deg`);
  orbitTilt.style.setProperty("--tilt-y", `${(normalizedX * 4).toFixed(2)}deg`);
});

orbitViewport.addEventListener("pointerleave", resetTilt);
window.addEventListener("resize", () => {
  viewportRect = null;
});

motionQuery.addEventListener("change", () => {
  window.cancelAnimationFrame(state.rafId);
  state.isAnimating = false;
  updateTiltAvailability();
  renderFrame(1);
  announcer.textContent = motionQuery.matches
    ? "Reduced motion enabled. Complete telemetry state shown."
    : "Telemetry state retained.";
});

finePointerQuery.addEventListener("change", updateTiltAvailability);

updateDatasetCopy();
updateTiltAvailability();
restartTimeline();
