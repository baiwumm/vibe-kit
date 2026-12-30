(() => {
  'use strict';

  const STORAGE_KEY = 'vibe-kit:field-sheet-draft:v1';
  const dialog = document.querySelector('#field-sheet');
  const sheet = dialog?.querySelector('[data-sheet]');
  const dragHandle = dialog?.querySelector('[data-drag-handle]');
  const trigger = document.querySelector('#open-sheet');
  const closeButton = document.querySelector('#close-sheet');
  const form = document.querySelector('#field-form');
  const titleInput = document.querySelector('#note-title');
  const noteInput = document.querySelector('#note-body');
  const status = document.querySelector('#save-status');
  const tagInputs = [...document.querySelectorAll('input[name="tags"]')];
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!dialog || !sheet || !dragHandle || !trigger || !closeButton || !form || !titleInput || !noteInput || !status) {
    return;
  }

  let draftCache;
  let saveTimer = 0;
  let savePending = false;
  let lastSaveMessage = 'Local draft · nothing leaves this page';
  let dragState = null;

  const timeFormatter = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  });

  function readCachedDraft() {
    if (draftCache !== undefined) return draftCache;

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      draftCache = parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      draftCache = null;
    }

    return draftCache;
  }

  function applyDraft(draft) {
    if (!draft || typeof draft !== 'object') return false;

    if (typeof draft.title === 'string') titleInput.value = draft.title.slice(0, 80);
    if (typeof draft.note === 'string') noteInput.value = draft.note.slice(0, 1200);

    if (Array.isArray(draft.tags)) {
      const selected = new Set(draft.tags.filter((tag) => typeof tag === 'string'));
      for (const input of tagInputs) input.checked = selected.has(input.value);
    }

    return true;
  }

  function collectDraft() {
    return {
      title: titleInput.value,
      note: noteInput.value,
      tags: tagInputs.filter((input) => input.checked).map((input) => input.value),
      savedAt: new Date().toISOString(),
    };
  }

  function saveDraft({ announce = true } = {}) {
    const draft = collectDraft();
    draftCache = draft;

    let persisted = false;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
      persisted = true;
    } catch {
      persisted = false;
    }

    lastSaveMessage = persisted
      ? `Saved locally at ${timeFormatter.format(new Date(draft.savedAt))}`
      : 'Local save unavailable in this browser';
    if (announce) status.textContent = lastSaveMessage;

    return persisted;
  }

  function scheduleSave() {
    window.clearTimeout(saveTimer);
    savePending = true;
    status.textContent = 'Saving local draft…';
    saveTimer = window.setTimeout(() => {
      saveTimer = 0;
      savePending = false;
      saveDraft();
    }, 280);
  }

  function flushPendingSave() {
    if (!savePending) return;
    window.clearTimeout(saveTimer);
    saveTimer = 0;
    savePending = false;
    saveDraft();
  }

  function resetDrag() {
    dragState = null;
    sheet.classList.remove('is-dragging');
    sheet.style.transform = '';
  }

  function openSheet() {
    if (dialog.open) return;
    flushPendingSave();
    status.textContent = lastSaveMessage;
    document.body.classList.add('sheet-open');
    dialog.showModal();
  }

  function closeSheet() {
    if (!dialog.open) return;
    dialog.close();
  }

  trigger.addEventListener('click', openSheet);
  closeButton.addEventListener('click', closeSheet);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    window.clearTimeout(saveTimer);
    saveTimer = 0;
    savePending = false;
    saveDraft();
  });

  form.addEventListener('input', scheduleSave);

  dialog.addEventListener('close', () => {
    flushPendingSave();
    document.body.classList.remove('sheet-open');
    resetDrag();
    trigger.focus({ preventScroll: true });
  });

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = sheet.getBoundingClientRect();
    const outside = event.clientX < bounds.left
      || event.clientX > bounds.right
      || event.clientY < bounds.top
      || event.clientY > bounds.bottom;
    if (outside) closeSheet();
  });

  dragHandle.addEventListener('pointerdown', (event) => {
    if (motionPreference.matches || event.button !== 0 || !dialog.open) return;

    dragState = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startedAt: performance.now(),
      distance: 0,
    };

    dragHandle.setPointerCapture(event.pointerId);
    sheet.classList.add('is-dragging');
  });

  dragHandle.addEventListener('pointermove', (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) return;

    const distance = Math.max(0, event.clientY - dragState.startY);
    dragState.distance = distance;
    sheet.style.transform = `translateY(${distance}px)`;
  });

  function finishDrag(event) {
    if (!dragState || event.pointerId !== dragState.pointerId) return;

    const elapsed = Math.max(1, performance.now() - dragState.startedAt);
    const velocity = dragState.distance / elapsed;
    const shouldClose = dragState.distance > 120 || velocity > 0.55;

    if (dragHandle.hasPointerCapture(event.pointerId)) {
      dragHandle.releasePointerCapture(event.pointerId);
    }

    resetDrag();

    if (shouldClose) closeSheet();
  }

  dragHandle.addEventListener('pointerup', finishDrag);
  dragHandle.addEventListener('pointercancel', resetDrag);
  dragHandle.addEventListener('lostpointercapture', resetDrag);

  const handleMotionChange = () => {
    if (motionPreference.matches) resetDrag();
  };

  if (typeof motionPreference.addEventListener === 'function') {
    motionPreference.addEventListener('change', handleMotionChange);
  } else if (typeof motionPreference.addListener === 'function') {
    motionPreference.addListener(handleMotionChange);
  }

  const restored = applyDraft(readCachedDraft());
  lastSaveMessage = restored
    ? 'Local draft restored from this device'
    : 'Local draft · nothing leaves this page';
  status.textContent = lastSaveMessage;

  requestAnimationFrame(openSheet);
})();
