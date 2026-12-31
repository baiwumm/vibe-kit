(() => {
  'use strict';

  const HOLD_MS = 1200;
  const DRAIN_MS = 280;
  const UNSEALED_LINGER_MS = 1200;

  const slip = document.getElementById('slip');
  const button = document.getElementById('seal-button');
  const progressRing = document.getElementById('ring-progress');
  const wordEl = document.getElementById('seal-word');
  const subEl = document.getElementById('seal-sub');
  const statusEl = document.getElementById('seal-status');
  const hintEl = document.getElementById('seal-hint');
  const freshButton = document.getElementById('fresh-button');
  const stampNumber = document.getElementById('stamp-number');
  const slipNumberEls = Array.from(document.querySelectorAll('[data-slip-label]'));

  if (!slip || !button || !progressRing || !wordEl || !subEl || !statusEl || !hintEl || !freshButton) {
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const RADIUS = Number(progressRing.getAttribute('r')) || 104;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  progressRing.style.strokeDasharray = `${CIRCUMFERENCE} ${CIRCUMFERENCE}`;

  const COPY = {
    idle: 'Press and hold until the ring closes, then release.',
    holding: 'Keep holding — the ink ring is closing.',
    armed: 'Ring closed. Release to stamp the slip.',
    early: 'Released too soon — nothing was stamped. Hold until the ring closes.',
    escape: 'Seal cancelled with Esc — nothing was stamped.',
    interrupted: 'Hold interrupted — nothing was stamped.',
  };

  const LABEL_IDLE = 'Hold to seal the call slip';

  let state = 'idle'; // idle | holding | armed | stamped
  let displayState = 'idle'; // data-state on the slip: idle | holding | armed | cancelled | stamped
  let progress = 0;
  let holdStartedAt = 0;
  let holdFrame = 0;
  let drainFrame = 0;
  let lingerTimer = 0;
  let holdSource = null; // { type: 'pointer', pointerId } | { type: 'key', key }
  let slipNumber = Number(slip.dataset.slipNumber) || 417;

  const padSlip = (value) => String(value).padStart(4, '0');

  function setDisplayState(next) {
    displayState = next;
    slip.dataset.state = next;
  }

  function paintRing(value) {
    progress = Math.max(0, Math.min(1, value));
    progressRing.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));
    button.style.setProperty('--wash', progress.toFixed(3));
  }

  function setFace(word, sub) {
    wordEl.textContent = word;
    subEl.textContent = sub;
  }

  function setStatus(text) {
    statusEl.textContent = text;
  }

  function setButtonLabel(label) {
    button.setAttribute('aria-label', label);
  }

  // Fit each half-ring caption to its arc on any platform's mono font.
  function fitRingCaption() {
    const target = Math.PI * 88 * 0.78;
    for (const caption of slip.querySelectorAll('.ring-caption')) {
      const textPath = caption.querySelector('textPath');
      if (!textPath) continue;
      const chars = textPath.textContent.trim().length;
      if (!chars) continue;
      const length = caption.getComputedTextLength();
      if (!Number.isFinite(length) || length <= 0) continue;
      const current = Number.parseFloat(window.getComputedStyle(caption).letterSpacing) || 0;
      const next = Math.max(0.4, Math.min(5, current + (target - length) / chars));
      caption.style.letterSpacing = `${next.toFixed(2)}px`;
    }
  }

  function clearTimers() {
    cancelAnimationFrame(holdFrame);
    cancelAnimationFrame(drainFrame);
    clearTimeout(lingerTimer);
  }

  function startHold(source) {
    if (button.disabled) return;
    if (state === 'holding' || state === 'armed' || state === 'stamped') return;
    clearTimers();
    state = 'holding';
    holdSource = source;
    setDisplayState('holding');
    setButtonLabel(LABEL_IDLE);
    setFace('Hold', '0%');
    setStatus(COPY.holding);
    paintRing(0);
    holdStartedAt = performance.now();
    holdFrame = requestAnimationFrame(tick);
  }

  function tick(now) {
    if (state !== 'holding') return;
    const ratio = Math.min(1, Math.max(0, (now - holdStartedAt) / HOLD_MS));
    paintRing(ratio);
    subEl.textContent = `${Math.round(ratio * 100)}%`;
    if (ratio >= 1) {
      arm();
      return;
    }
    holdFrame = requestAnimationFrame(tick);
  }

  function arm() {
    state = 'armed';
    setDisplayState('armed');
    setButtonLabel('Release to stamp the slip');
    paintRing(1);
    setFace('Release', 'To stamp');
    setStatus(COPY.armed);
  }

  function finish(kind) {
    const current = state;
    holdSource = null;
    if (current === 'holding') {
      cancelHold(kind === 'escape' ? 'escape' : kind === 'interrupt' ? 'interrupted' : 'early');
    } else if (current === 'armed') {
      if (kind === 'release') stamp();
      else cancelHold(kind === 'escape' ? 'escape' : 'interrupted');
    }
  }

  function cancelHold(reason) {
    cancelAnimationFrame(holdFrame);
    state = 'idle';
    setDisplayState('cancelled');
    setButtonLabel(LABEL_IDLE);
    setFace('Hold', 'Unsealed');
    setStatus(COPY[reason] || COPY.early);

    const from = progress;
    if (reducedMotion.matches || from <= 0) {
      paintRing(0);
      afterDrain();
      return;
    }

    const startedAt = performance.now();
    cancelAnimationFrame(drainFrame);
    const drain = (now) => {
      const ratio = Math.min(1, (now - startedAt) / DRAIN_MS);
      const eased = 1 - Math.pow(1 - ratio, 3);
      paintRing(from * (1 - eased));
      if (ratio < 1) {
        drainFrame = requestAnimationFrame(drain);
      } else {
        paintRing(0);
        afterDrain();
      }
    };
    drainFrame = requestAnimationFrame(drain);
  }

  function afterDrain() {
    if (displayState !== 'cancelled') return;
    clearTimeout(lingerTimer);
    lingerTimer = setTimeout(() => {
      if (state === 'idle' && displayState === 'cancelled') {
        setDisplayState('idle');
        setFace('Hold', 'To seal');
        setStatus(COPY.idle);
      }
    }, UNSEALED_LINGER_MS);
  }

  function stamp() {
    cancelAnimationFrame(holdFrame);
    state = 'stamped';
    setDisplayState('stamped');
    paintRing(1);
    button.disabled = true;
    setButtonLabel('Call slip sealed');
    setFace('', '');
    setStatus(`Sealed — request Nº A–${padSlip(slipNumber)} is logged for the North Gallery desk.`);
    hintEl.hidden = true;
    freshButton.hidden = false;
    freshButton.focus({ preventScroll: true });
  }

  function resetSlip() {
    clearTimers();
    slipNumber = slipNumber >= 9999 ? 1000 : slipNumber + 1;
    slip.dataset.slipNumber = String(slipNumber);
    const label = padSlip(slipNumber);
    for (const el of slipNumberEls) el.textContent = label;
    if (stampNumber) stampNumber.textContent = `Nº ${label}`;

    state = 'idle';
    holdSource = null;
    setDisplayState('idle');
    button.disabled = false;
    setButtonLabel(LABEL_IDLE);
    paintRing(0);
    setFace('Hold', 'To seal');
    setStatus(COPY.idle);
    hintEl.hidden = false;
    freshButton.hidden = true;
    button.focus({ preventScroll: true });
  }

  /* Pointer: press starts the ring, lift completes or cancels it. */

  button.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    button.focus({ preventScroll: true });
    try {
      button.setPointerCapture(event.pointerId);
    } catch {
      /* pointer capture is optional */
    }
    startHold({ type: 'pointer', pointerId: event.pointerId });
  });

  window.addEventListener('pointerup', (event) => {
    if (!holdSource || holdSource.type !== 'pointer' || holdSource.pointerId !== event.pointerId) return;
    finish('release');
  });

  window.addEventListener('pointercancel', (event) => {
    if (!holdSource || holdSource.type !== 'pointer' || holdSource.pointerId !== event.pointerId) return;
    finish('interrupt');
  });

  button.addEventListener('lostpointercapture', (event) => {
    if (!holdSource || holdSource.type !== 'pointer' || holdSource.pointerId !== event.pointerId) return;
    finish('interrupt');
  });

  button.addEventListener('contextmenu', (event) => event.preventDefault());

  /* Keyboard: hold Space or Enter, release to stamp, Esc to cancel. */

  button.addEventListener('keydown', (event) => {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    if (event.repeat || holdSource) return;
    startHold({ type: 'key', key: event.key });
  });

  button.addEventListener('keyup', (event) => {
    if (!holdSource || holdSource.type !== 'key' || holdSource.key !== event.key) return;
    event.preventDefault();
    finish('release');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (state !== 'holding' && state !== 'armed') return;
    event.preventDefault();
    finish('escape');
  });

  button.addEventListener('blur', () => {
    if (holdSource && holdSource.type === 'key' && (state === 'holding' || state === 'armed')) {
      finish('interrupt');
    }
  });

  window.addEventListener('blur', () => {
    if (state === 'holding' || state === 'armed') finish('interrupt');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && (state === 'holding' || state === 'armed')) finish('interrupt');
  });

  freshButton.addEventListener('click', resetSlip);

  paintRing(0);
  setDisplayState('idle');
  fitRingCaption();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitRingCaption);
})();
