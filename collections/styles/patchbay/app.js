const routePath = document.getElementById('route-path');
const routeStatus = document.getElementById('route-status');
const applyButton = document.getElementById('apply-route');
const gainInput = document.getElementById('gain');
const gainOutput = document.getElementById('gain-output');
const monitorInput = document.getElementById('monitor');
const meterBank = document.getElementById('meter-bank');
const meterValue = document.getElementById('meter-value');
const meterFill = document.querySelector('.meter__fill');
const meterPeak = document.querySelector('.meter__peak');
const motionDemo = document.getElementById('motion-demo');
const motionButton = document.getElementById('motion-run');
const motionStatus = document.getElementById('motion-status');
const toast = document.getElementById('toast');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const inputLabels = {
  'in-1': 'IN 1 · Guitar',
  'in-2': 'IN 2 · Microphone',
  'in-3': 'IN 3 · Playback',
  'in-4': 'IN 4 · Archive',
};

const outputLabels = {
  'bus-a': 'BUS A · Main',
  'bus-b': 'BUS B · Monitor',
};

const inputY = { 'in-1': 48, 'in-2': 108, 'in-3': 168, 'in-4': 228 };
const outputY = { 'bus-a': 88, 'bus-b': 188 };

const presets = {
  interview: { input: 'in-2', output: 'bus-a', monitor: true, gain: 72 },
  live: { input: 'in-1', output: 'bus-b', monitor: true, gain: 86 },
  archive: { input: 'in-4', output: 'bus-a', monitor: false, gain: 48 },
};

const state = { input: 'in-2', output: 'bus-a', monitor: true, gain: 72 };
let toastTimer = null;
let motionTimer = null;

function clampGain(value) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? Math.min(100, Math.max(0, parsed)) : 72;
}

function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  if (Object.hasOwn(inputLabels, params.get('input'))) state.input = params.get('input');
  if (Object.hasOwn(outputLabels, params.get('output'))) state.output = params.get('output');
  if (params.has('monitor')) state.monitor = params.get('monitor') !== 'false';
  if (params.has('gain')) state.gain = clampGain(params.get('gain'));
}

function writeUrlState() {
  const params = new URLSearchParams({
    input: state.input,
    output: state.output,
    monitor: String(state.monitor),
    gain: String(state.gain),
  });
  try {
    window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}${window.location.hash}`);
  } catch {
    // file:// openings may not permit history updates; controls still work locally.
  }
}

function syncControls() {
  for (const radio of document.querySelectorAll('input[name="input"]')) {
    radio.checked = radio.value === state.input;
  }
  for (const radio of document.querySelectorAll('input[name="output"]')) {
    radio.checked = radio.value === state.output;
  }
  gainInput.value = String(state.gain);
  monitorInput.checked = state.monitor;
  updateGain();
  updateMonitor();
}

function routeFor(input, output) {
  const startY = inputY[input];
  const endY = outputY[output];
  return `M70 ${startY} C250 ${startY} 550 ${endY} 730 ${endY}`;
}

function restartClass(element, className) {
  element.classList.remove(className);
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => element.classList.add(className));
  });
}

function clearPresetState() {
  for (const button of document.querySelectorAll('.preset')) {
    button.setAttribute('aria-pressed', 'false');
  }
}

function applyRoute(announce = true, animate = true) {
  routePath.setAttribute('d', routeFor(state.input, state.output));
  if (animate) restartClass(routePath, 'is-routing');
  clearPresetState();
  if (announce) {
    routeStatus.textContent = `${inputLabels[state.input]} is patched to ${outputLabels[state.output]}.`;
  }
  writeUrlState();
}

function updateGain() {
  const level = state.gain / 100;
  gainOutput.textContent = `${state.gain}%`;
  meterFill.style.transform = `scaleX(${level.toFixed(2)})`;
  meterPeak.style.left = `${state.gain}%`;
  const db = state.gain === 0 ? '−∞ dB' : `−${(24 - state.gain * 0.22).toFixed(1)} dB`;
  meterValue.textContent = db;
}

function updateMonitor() {
  meterBank.classList.toggle('is-muted', !state.monitor);
}

for (const radio of document.querySelectorAll('input[name="input"], input[name="output"]')) {
  radio.addEventListener('change', () => {
    if (radio.name === 'input') state.input = radio.value;
    if (radio.name === 'output') state.output = radio.value;
    clearPresetState();
    routeStatus.textContent = 'Route changed. Apply the patch to connect it.';
  });
}

applyButton.addEventListener('click', () => applyRoute(true));

gainInput.addEventListener('input', () => {
  state.gain = clampGain(gainInput.value);
  updateGain();
  writeUrlState();
});

monitorInput.addEventListener('change', () => {
  state.monitor = monitorInput.checked;
  updateMonitor();
  routeStatus.textContent = state.monitor
    ? 'Monitor return enabled.'
    : 'Monitor return muted. The output route remains connected.';
  writeUrlState();
});

for (const button of document.querySelectorAll('.preset')) {
  button.addEventListener('click', () => {
    Object.assign(state, presets[button.dataset.preset]);
    syncControls();
    applyRoute(false);
    button.setAttribute('aria-pressed', 'true');
    routeStatus.textContent = `${button.textContent} preset applied: ${inputLabels[state.input]} to ${outputLabels[state.output]}.`;
  });
}

motionButton.addEventListener('click', () => {
  window.clearTimeout(motionTimer);
  motionDemo.classList.remove('is-running');
  motionDemo.classList.remove('is-complete');
  if (reducedMotion.matches) {
    motionDemo.classList.add('is-complete');
    motionStatus.textContent = 'Reduced motion: the connected state is shown without travel.';
    return;
  }
  restartClass(motionDemo, 'is-running');
  motionStatus.textContent = 'Signal sequence running…';
  motionTimer = window.setTimeout(() => {
    motionDemo.classList.remove('is-running');
    motionDemo.classList.add('is-complete');
    motionStatus.textContent = 'Settled. The route and meter are connected.';
  }, 900);
});

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const input = document.createElement('textarea');
  input.value = text;
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.append(input);
  input.select();
  const copied = document.execCommand('copy');
  input.remove();
  if (!copied) throw new Error('Copy command was rejected.');
}

for (const swatch of document.querySelectorAll('.swatch')) {
  swatch.addEventListener('click', async () => {
    const hex = swatch.dataset.hex;
    try {
      await copyText(hex);
      toast.textContent = `Copied ${hex}`;
    } catch {
      toast.textContent = `Copy unavailable. Select ${hex} manually.`;
    }
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 1800);
  });
}

readUrlState();
syncControls();
applyRoute(false, false);
