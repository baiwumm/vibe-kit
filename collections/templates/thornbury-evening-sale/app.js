/* Thornbury House — Evening Sale preview deck · interactions
   Slides: arrow keys / PageUp / PageDown / Home / End / swipe, lot index drawer (I),
   speaker notes (N), clickable progress ticks, in-slide lot picker and record tabs. */
(() => {
  'use strict';

  const root = document.documentElement;
  const stage = document.getElementById('stage');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const ticks = Array.from(document.querySelectorAll('.tick'));
  const idxItems = Array.from(document.querySelectorAll('.idx-item'));
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const countCurrent = document.getElementById('count-current');
  const indexToggle = document.getElementById('index-toggle');
  const indexClose = document.getElementById('index-close');
  const drawer = document.getElementById('lot-index');
  const scrim = document.getElementById('scrim');
  const notesToggle = document.getElementById('notes-toggle');
  const notesPanel = document.getElementById('speaker-notes');
  const notesText = document.getElementById('notes-text');
  const notesCount = document.getElementById('notes-count');
  const live = document.getElementById('live');
  const lotCards = Array.from(document.querySelectorAll('.lot-card'));
  const lotNoteText = document.getElementById('lot-note-text');
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

  const TOTAL = slides.length;
  const NOTES = [
    'Welcome to Thornbury House. This evening\u2019s sale offers forty lots of twentieth-century and contemporary art; viewing runs from 6 to 19 March.',
    'Our lead lot is Mara Ellery\u2019s Ochre Nocturne, painted in 1931 and in the same Sussex family collection since 1968. Estimate: \u00a3380,000 to \u00a3520,000.',
    'Six highlights to watch across the evening. Use the lot index at any time, or the arrow keys, to move around the deck.',
    'Provenance is unbroken since 1933. The condition report was prepared in January and is available from the bids office on request.',
    'Estimates exclude the 25% buyer\u2019s premium. Lot 12 carries the widest range of the evening, by some distance.',
    'Doors at 17:00, the sale begins at 19:00 with lots 1 to 24, and resumes at 20:35 for lots 25 to 40.',
    'Four ways to bid: in person, by telephone, by absentee form, or through Thornbury Live. Telephone and absentee deadlines are 17:00 on Friday 19 March.',
  ];

  let current = 0;
  let indexOpen = false;
  let notesOpen = false;
  let lastFocus = null;

  const pad2 = (n) => String(n).padStart(2, '0');
  const wrap = (n) => ((n % TOTAL) + TOTAL) % TOTAL;

  /* ───────── canvas scaling: fit the 1200 × 675 canvas inside the stage ───────── */
  function layout() {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    const padX = w <= 600 ? 12 : w <= 960 ? 24 : 32;
    const s = Math.min(1, (w - padX * 2) / 1200, (h - 28) / 675);
    root.style.setProperty('--s', Math.max(0.15, s).toFixed(4));
  }

  /* ───────── slide navigation ───────── */
  function goTo(index, opts) {
    const options = opts || {};
    const next = wrap(index);
    current = next;

    slides.forEach((slide, i) => { slide.hidden = i !== next; });
    const slide = slides[next];

    countCurrent.textContent = pad2(next + 1);
    ticks.forEach((tick, i) => {
      if (i === next) tick.setAttribute('aria-current', 'true');
      else tick.removeAttribute('aria-current');
    });
    idxItems.forEach((item, i) => {
      if (i === next) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });

    notesText.textContent = NOTES[next] || '';
    notesCount.textContent = pad2(next + 1) + ' / ' + pad2(TOTAL);
    live.textContent = 'Slide ' + (next + 1) + ' of ' + TOTAL + ': ' + slide.dataset.title + '.';

    if (options.hash !== false) {
      try { history.replaceState(null, '', '#slide-' + (next + 1)); } catch (err) { /* file:// origins can refuse */ }
    }
    if (options.focus !== false) slide.focus({ preventScroll: true });
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));
  ticks.forEach((tick) => {
    tick.addEventListener('click', () => goTo(Number(tick.dataset.goto)));
  });

  /* ───────── speaker notes ───────── */
  function setNotes(on) {
    notesOpen = Boolean(on);
    notesPanel.hidden = !notesOpen;
    notesToggle.setAttribute('aria-pressed', String(notesOpen));
  }
  notesToggle.addEventListener('click', () => setNotes(!notesOpen));

  /* ───────── lot index drawer ───────── */
  const FOCUSABLE = 'button, [href], [tabindex]:not([tabindex="-1"])';
  function focusablesIn(node) {
    return Array.from(node.querySelectorAll(FOCUSABLE)).filter((el) => !el.hidden && el.offsetParent !== null);
  }

  function openIndex() {
    if (indexOpen) return;
    indexOpen = true;
    lastFocus = document.activeElement;
    drawer.hidden = false;
    scrim.hidden = false;
    indexToggle.setAttribute('aria-expanded', 'true');
    const target = idxItems[current] || idxItems[0];
    if (target) target.focus({ preventScroll: true });
  }

  function closeIndex(restoreFocus) {
    if (!indexOpen) return;
    indexOpen = false;
    drawer.hidden = true;
    scrim.hidden = true;
    indexToggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus !== false) {
      const back = lastFocus && typeof lastFocus.focus === 'function' ? lastFocus : indexToggle;
      back.focus({ preventScroll: true });
    }
    lastFocus = null;
  }

  indexToggle.addEventListener('click', () => { if (indexOpen) closeIndex(); else openIndex(); });
  indexClose.addEventListener('click', () => closeIndex());
  scrim.addEventListener('click', () => closeIndex());
  idxItems.forEach((item) => {
    item.addEventListener('click', () => {
      const target = Number(item.dataset.goto);
      closeIndex(false);
      goTo(target);
    });
  });

  /* ───────── highlights: lot picker ───────── */
  lotCards.forEach((card) => {
    card.addEventListener('click', () => {
      lotCards.forEach((c) => c.setAttribute('aria-pressed', String(c === card)));
      if (lotNoteText && card.dataset.note) lotNoteText.textContent = card.dataset.note;
    });
  });

  /* ───────── provenance / condition tabs ───────── */
  function selectTab(tab) {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !selected;
    });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      e.stopPropagation();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      const next = tabs[(i + dir + tabs.length) % tabs.length];
      selectTab(next);
      next.focus();
    });
  });

  /* ───────── keyboard shortcuts ───────── */
  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const target = e.target instanceof Element ? e.target : null;
    const tag = target ? target.tagName : '';

    if (indexOpen) {
      if (e.key === 'Escape') { e.preventDefault(); closeIndex(); return; }
      if (e.key === 'Tab') {
        const list = focusablesIn(drawer);
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }

    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
        e.preventDefault();
        goTo(current + 1);
        break;
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault();
        goTo(current - 1);
        break;
      case ' ':
        if (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT') return;
        e.preventDefault();
        goTo(current + 1);
        break;
      case 'Home':
        e.preventDefault();
        goTo(0);
        break;
      case 'End':
        e.preventDefault();
        goTo(TOTAL - 1);
        break;
      case 'Escape':
        if (notesOpen) {
          e.preventDefault();
          setNotes(false);
          notesToggle.focus({ preventScroll: true });
        }
        break;
      case 'i':
      case 'I':
        e.preventDefault();
        if (indexOpen) closeIndex(); else openIndex();
        break;
      case 'n':
      case 'N':
        e.preventDefault();
        setNotes(!notesOpen);
        break;
      default:
        break;
    }
  });

  /* ───────── swipe on the stage (pointer events; mouse drags included) ───────── */
  let startX = 0;
  let startY = 0;
  let tracking = false;

  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const target = e.target instanceof Element ? e.target : null;
    if (target && target.closest('button, a, .notes, .drawer')) return;
    startX = e.clientX;
    startY = e.clientY;
    tracking = true;
  });

  stage.addEventListener('pointerup', (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goTo(current + (dx < 0 ? 1 : -1));
    }
  });

  stage.addEventListener('pointercancel', () => { tracking = false; });

  /* ───────── boot ───────── */
  function readHash() {
    const match = /^#slide-([1-9]\d*)$/.exec(window.location.hash);
    if (!match) return null;
    const n = Number(match[1]);
    return n >= 1 && n <= TOTAL ? n - 1 : null;
  }

  layout();
  if (typeof ResizeObserver === 'function') new ResizeObserver(layout).observe(stage);
  window.addEventListener('resize', layout);

  const initial = readHash();
  goTo(initial === null ? 0 : initial, { focus: false, hash: false });

  window.addEventListener('hashchange', () => {
    const h = readHash();
    if (h !== null && h !== current && !indexOpen) goTo(h, { focus: false, hash: false });
  });
})();