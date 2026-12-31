const weavePreview = document.getElementById('weave-preview');
const weaveGrid = document.getElementById('weave-grid');
const densityInput = document.getElementById('density');
const densityOutput = document.getElementById('density-output');
const weaveButton = document.getElementById('weave-row');
const weaveStatus = document.getElementById('weave-status');
const guidesInput = document.getElementById('show-guides');
const motionShuttle = document.querySelector('.motion-swatch__shuttle');
const motionSwatch = document.querySelector('.motion-swatch');
const motionBand = document.querySelector('.motion-swatch__band');
const weaveShuttle = weavePreview.querySelector('.shuttle');
const motionButton = document.getElementById('motion-run');
const motionStatus = document.getElementById('motion-status');
const toast = document.getElementById('toast');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const colors = {
  ground: { hex: '#E7E8DF', name: 'ground' },
  ink: { hex: '#202A38', name: 'ink' },
  warp: { hex: '#294C7E', name: 'indigo' },
  weft: { hex: '#C14F42', name: 'madder' },
  saffron: { hex: '#E0B13E', name: 'saffron' },
  moss: { hex: '#607356', name: 'moss' },
};

const presets = {
  current: { warp: 'warp', weft: 'weft', density: 10 },
  strike: { warp: 'ink', weft: 'weft', density: 14 },
  border: { warp: 'moss', weft: 'saffron', density: 8 },
};

const state = { warp: 'warp', weft: 'weft', density: 10 };
let toastTimer = null;

function clampDensity(value) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? Math.min(16, Math.max(6, parsed)) : 10;
}

function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  if (['warp', 'ink', 'moss'].includes(params.get('warp'))) state.warp = params.get('warp');
  if (['weft', 'saffron', 'moss'].includes(params.get('weft'))) state.weft = params.get('weft');
  if (params.has('density')) state.density = clampDensity(params.get('density'));
}

function writeUrlState() {
  const params = new URLSearchParams({
    warp: state.warp,
    weft: state.weft,
    density: String(state.density),
  });
  try {
    window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}${window.location.hash}`);
  } catch {
    // file:// openings may not permit history updates; controls still work locally.
  }
}

function syncControls() {
  for (const radio of document.querySelectorAll('input[name="warp"]')) {
    radio.checked = radio.value === state.warp;
  }
  for (const radio of document.querySelectorAll('input[name="weft"]')) {
    radio.checked = radio.value === state.weft;
  }
  densityInput.value = String(state.density);
  densityOutput.textContent = String(state.density);
}

function renderWeave() {
  const warpColor = colors[state.warp].hex;
  const weftColor = colors[state.weft].hex;
  weavePreview.style.setProperty('--warp', warpColor);
  weavePreview.style.setProperty('--weft', weftColor);
  weavePreview.style.setProperty('--columns', String(14));
  weavePreview.style.setProperty('--shuttle-travel', '1400%');

  const fragment = document.createDocumentFragment();
  for (let row = 0; row < state.density; row += 1) {
    for (let column = 0; column < 14; column += 1) {
      const crossing = document.createElement('span');
      crossing.className = `crossing ${(row + column) % 2 === 0 ? 'is-warp-over' : 'is-weft-over'}`;

      const warp = document.createElement('span');
      warp.className = 'crossing__warp';
      warp.setAttribute('aria-hidden', 'true');

      const weft = document.createElement('span');
      weft.className = 'crossing__weft';
      weft.setAttribute('aria-hidden', 'true');

      crossing.append(warp, weft);
      fragment.append(crossing);
    }
  }

  weaveGrid.replaceChildren(fragment);
  weaveGrid.style.gridTemplateRows = `repeat(${state.density}, minmax(0, 1fr))`;
  weaveGrid.setAttribute(
    'aria-label',
    `Fourteen ${colors[state.warp].name} warp threads crossed by ${state.density} ${colors[state.weft].name} weft bands`,
  );
}

function clearPresetState() {
  for (const button of document.querySelectorAll('.preset')) {
    button.setAttribute('aria-pressed', 'false');
  }
}

function restartClass(element, className) {
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}

for (const radio of document.querySelectorAll('input[name="warp"], input[name="weft"]')) {
  radio.addEventListener('change', () => {
    state[radio.name] = radio.value;
    clearPresetState();
    renderWeave();
    writeUrlState();
    weaveStatus.textContent = `${colors[state.warp].name} warp and ${colors[state.weft].name} weft selected.`;
  });
}

densityInput.addEventListener('input', () => {
  state.density = clampDensity(densityInput.value);
  densityOutput.textContent = String(state.density);
  clearPresetState();
  renderWeave();
  writeUrlState();
  weaveStatus.textContent = `${state.density} weft bands set.`;
});

for (const button of document.querySelectorAll('.preset')) {
  button.addEventListener('click', () => {
    Object.assign(state, presets[button.dataset.preset]);
    syncControls();
    renderWeave();
    writeUrlState();
    clearPresetState();
    button.setAttribute('aria-pressed', 'true');
    weaveStatus.textContent = `${button.textContent} preset applied.`;
  });
}

weaveButton.addEventListener('click', () => {
  weaveStatus.textContent = reducedMotion.matches
    ? 'Row woven. Reduced motion skipped the shuttle travel.'
    : 'Shuttle crossing the warp…';
  if (!reducedMotion.matches) restartClass(weaveShuttle, 'is-weaving');
});

weaveShuttle.addEventListener('animationend', (event) => {
  if (event.animationName !== 'shuttle-pass') return;
  weaveShuttle.classList.remove('is-weaving');
  weaveStatus.textContent = 'Row settled. The new band is interlaced.';
});

guidesInput.addEventListener('change', () => {
  weavePreview.classList.toggle('show-guides', guidesInput.checked);
});

function showMotionSettled(message) {
  motionShuttle.classList.remove('is-weaving');
  motionSwatch.classList.remove('is-settling');
  motionShuttle.classList.add('is-complete');
  motionSwatch.classList.add('is-settled');
  if (message) motionStatus.textContent = message;
}

motionButton.addEventListener('click', () => {
  motionShuttle.classList.remove('is-complete', 'is-weaving');
  motionSwatch.classList.remove('is-settled', 'is-settling');
  if (reducedMotion.matches) {
    showMotionSettled('Reduced motion: the completed pass is shown without travel.');
  } else {
    motionStatus.textContent = 'Shuttle passing through the warp…';
    restartClass(motionSwatch, 'is-settling');
    restartClass(motionShuttle, 'is-weaving');
  }
});

motionShuttle.addEventListener('animationend', (event) => {
  if (event.animationName !== 'shuttle-travel') return;
  motionShuttle.classList.remove('is-weaving');
  motionShuttle.classList.add('is-complete');
});

motionBand.addEventListener('animationend', (event) => {
  if (event.animationName !== 'band-settle') return;
  motionSwatch.classList.remove('is-settling');
  motionSwatch.classList.add('is-settled');
  motionStatus.textContent = 'Pass complete. The band has settled.';
});

reducedMotion.addEventListener('change', () => {
  if (motionShuttle.classList.contains('is-weaving') || motionSwatch.classList.contains('is-settling')) {
    showMotionSettled(
      reducedMotion.matches
        ? 'Reduced motion: the completed pass is shown without travel.'
        : 'Pass complete. The band has settled.'
    );
  }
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
renderWeave();
