(() => {
  'use strict';

  const slides = Array.from(document.querySelectorAll('.slide'));
  const slideTargets = Array.from(document.querySelectorAll('[data-slide-target]'));
  const previousButton = document.getElementById('previous-button');
  const nextButton = document.getElementById('next-button');
  const counter = document.getElementById('slide-counter');
  const status = document.getElementById('deck-status');
  const stage = document.getElementById('stage');
  const runButton = document.getElementById('run-button');
  const runLongLabel = runButton.querySelector('.run-button__long');
  const runShortLabel = runButton.querySelector('.run-button__short');
  const indexButton = document.getElementById('index-button');
  const indexDialog = document.getElementById('index-dialog');
  const closeIndexButton = document.getElementById('close-index');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let currentIndex = 0;
  let runTimer = null;
  let isRunning = false;
  let pointerStart = null;
  let programmaticFocus = false;

  function updateHash(id) {
    try {
      window.history.replaceState(null, '', `#${id}`);
    } catch {
      // Some file-based browsers restrict History API writes; navigation still works.
    }
  }

  function showSlide(index, options = {}) {
    const { updateUrl = true, announce = true, focusSlide = false } = options;
    const nextIndex = Math.max(0, Math.min(slides.length - 1, index));
    const activeElement = document.activeElement;
    const focusWasInHiddenSlide = slides.some(
      (slide, slideIndex) => slideIndex !== nextIndex && slide.contains(activeElement)
    );

    slides.forEach((slide, slideIndex) => {
      const isCurrent = slideIndex === nextIndex;
      slide.hidden = !isCurrent;
      slide.classList.toggle('is-active', isCurrent);
    });

    slideTargets.forEach((target) => {
      const targetIndex = Number(target.dataset.slideTarget);
      if (targetIndex === nextIndex) {
        target.setAttribute('aria-current', 'step');
      } else {
        target.removeAttribute('aria-current');
      }
    });

    currentIndex = nextIndex;
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === slides.length - 1;
    counter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;

    if (updateUrl) updateHash(slides[currentIndex].id);
    if (announce) {
      status.textContent = `Slide ${currentIndex + 1} of ${slides.length}: ${slides[currentIndex].dataset.title}`;
    }
    if (focusSlide || focusWasInHiddenSlide) {
      programmaticFocus = true;
      slides[currentIndex].focus({ preventScroll: true });
      programmaticFocus = false;
    }
  }

  function setRunState(active) {
    isRunning = active;
    runLongLabel.textContent = active ? 'Pause exhibition' : 'Run exhibition';
    runShortLabel.textContent = active ? 'Pause' : 'Run';
  }

  function stopRun() {
    if (runTimer !== null) {
      window.clearTimeout(runTimer);
      runTimer = null;
    }
    setRunState(false);
  }

  function scheduleRunStep() {
    runTimer = window.setTimeout(() => {
      runTimer = null;
      if (!isRunning) return;
      if (currentIndex >= slides.length - 1) {
        stopRun();
        status.textContent = 'Exhibition complete. Use the index or previous button to revisit a gallery.';
        return;
      }

      showSlide(currentIndex + 1, { announce: false });
      if (!isRunning) return;
      status.textContent = `Exhibition running. Slide ${currentIndex + 1} of ${slides.length}: ${slides[currentIndex].dataset.title}`;
      scheduleRunStep();
    }, 2600);
  }

  function startRun() {
    stopRun();

    if (reducedMotion.matches) {
      showSlide(0);
      status.textContent = 'Reduced motion is enabled. The exhibition opened at the cover; use Next to explore without timed transitions.';
      return;
    }

    showSlide(0, { announce: false });
    setRunState(true);
    status.textContent = 'Exhibition running. Slide 1 of 5: A museum for inventions that tried their best.';
    scheduleRunStep();
  }

  function goToSlide(index) {
    stopRun();
    showSlide(index);
  }

  function openIndex() {
    stopRun();
    if (typeof indexDialog.showModal === 'function') {
      if (!indexDialog.open) indexDialog.showModal();
    } else {
      indexDialog.setAttribute('open', '');
    }
  }

  function closeIndex() {
    if (typeof indexDialog.close === 'function') {
      indexDialog.close();
    } else {
      indexDialog.removeAttribute('open');
      indexButton.focus();
    }
  }

  previousButton.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextButton.addEventListener('click', () => goToSlide(currentIndex + 1));
  indexButton.addEventListener('click', openIndex);
  closeIndexButton.addEventListener('click', closeIndex);
  runButton.addEventListener('click', () => {
    if (isRunning) {
      stopRun();
      status.textContent = `Exhibition paused on slide ${currentIndex + 1} of ${slides.length}.`;
    } else {
      startRun();
    }
  });

  slideTargets.forEach((target) => {
    target.addEventListener('click', () => {
      const index = Number(target.dataset.slideTarget);
      if (indexDialog.open) closeIndex();
      goToSlide(index);
    });
  });

  document.querySelectorAll('[data-go]').forEach((button) => {
    button.addEventListener('click', () => goToSlide(Number(button.dataset.go)));
  });

  document.querySelectorAll('[data-run]').forEach((button) => {
    button.addEventListener('click', startRun);
  });

  indexDialog.addEventListener('click', (event) => {
    if (event.target === indexDialog) closeIndex();
  });

  document.addEventListener('keydown', (event) => {
    if (indexDialog.open) return;

    const target = event.target;
    const isEditable = target instanceof HTMLElement && Boolean(target.closest('input, select, textarea, [contenteditable="true"]'));
    if (isEditable) return;

    if (event.key.toLowerCase() === 'i') {
      event.preventDefault();
      openIndex();
      return;
    }

    if (event.key.toLowerCase() === 'r') {
      event.preventDefault();
      if (isRunning) {
        stopRun();
        status.textContent = `Exhibition paused on slide ${currentIndex + 1} of ${slides.length}.`;
      } else {
        startRun();
      }
      return;
    }

    if (event.key === 'ArrowRight' || event.key === 'PageDown') {
      event.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToSlide(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToSlide(slides.length - 1);
    } else if (event.key === ' ' && !(target instanceof HTMLElement && target.closest('button, a'))) {
      event.preventDefault();
      goToSlide(currentIndex + 1);
    }
  });

  stage.addEventListener('focusin', () => {
    if (isRunning && !programmaticFocus) {
      stopRun();
      status.textContent = `Playback paused while you explore slide ${currentIndex + 1} of ${slides.length}.`;
    }
  });

  stage.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary) return;
    const target = event.target;
    if (target instanceof Element && target.closest('button, a, input, select, textarea, label')) return;
    pointerStart = { x: event.clientX, y: event.clientY };
  });

  stage.addEventListener('pointerup', (event) => {
    if (!pointerStart) return;
    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = null;

    if (Math.abs(deltaX) < 52 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;
    goToSlide(currentIndex + (deltaX < 0 ? 1 : -1));
  });

  stage.addEventListener('pointercancel', () => {
    pointerStart = null;
  });

  const exhibitData = {
    cup: {
      name: 'The self-warming teacup',
      copy: 'A ceramic cup with a tiny copper coil and an exaggerated sense of hospitality.',
      stat: 'Tested 412 cups · 0 complaints',
    },
    umbrella: {
      name: 'The two-left-hands umbrella',
      copy: 'A canopy with two left-handed handles, designed for people who enjoy a small daily puzzle.',
      stat: 'Rain tested 88 times · 14 successes',
    },
    clock: {
      name: 'The plant-watering alarm clock',
      copy: 'A bedside clock that waters the fern first and only then considers waking its owner.',
      stat: '17 ferns thriving · 3 humans late',
    },
  };

  const exhibitName = document.getElementById('exhibit-name');
  const exhibitCopy = document.getElementById('exhibit-copy');
  const exhibitStat = document.getElementById('exhibit-stat');

  document.querySelectorAll('[data-exhibit]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.exhibit;
      const data = exhibitData[key];
      document.querySelectorAll('[data-exhibit]').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      exhibitName.textContent = data.name;
      exhibitCopy.textContent = data.copy;
      exhibitStat.textContent = data.stat;
    });
  });

  const roomData = {
    entry: {
      name: 'Entrance',
      copy: 'Pick up a field guide, borrow a magnifying glass, and sign the very unofficial “I told you so” ledger.',
      time: '2 minutes',
      format: 'Welcome stop',
      capacity: 'Open flow',
      note: 'The magnifying glasses are real. The ledger is imaginary.',
    },
    cup: {
      name: 'Cup Library',
      copy: 'Twelve visitors at a time compare cup warmth, saucer acoustics, and the social cost of over-engineering tea.',
      time: '6 minutes',
      format: 'Hands-on trial',
      capacity: '12 visitors',
      note: 'No tea is spilled. The mop is decorative.',
    },
    umbrella: {
      name: 'Weather Room',
      copy: 'A gentle indoor rain bench tests canopies, handles, and the confidence it takes to open one backwards.',
      time: '5 minutes',
      format: 'Guided demo',
      capacity: '8 visitors',
      note: 'The rain is warm, the towels are tiny, and the handles are deliberately awkward.',
    },
    clock: {
      name: 'Clock Garden',
      copy: 'A dim greenhouse where alarm clocks water plants, wake snails, and politely ignore everyone else.',
      time: '7 minutes',
      format: 'Quiet observation',
      capacity: '10 visitors',
      note: 'Please do not tell the plants it is not yet spring.',
    },
    shop: {
      name: 'Gift Shop',
      copy: 'Take home a prototype kit, a near-miss medal, or a mug that is only intermittently self-warming.',
      time: '4 minutes',
      format: 'Browse & buy',
      capacity: 'Open flow',
      note: 'Every purchase supports next season’s beautifully uncertain experiments.',
    },
  };

  const roomName = document.getElementById('room-name');
  const roomCopy = document.getElementById('room-copy');
  const roomTime = document.getElementById('room-time');
  const roomFormat = document.getElementById('room-format');
  const roomCapacity = document.getElementById('room-capacity');
  const roomNote = document.getElementById('room-note');

  document.querySelectorAll('[data-zone]').forEach((button) => {
    button.addEventListener('click', () => {
      const data = roomData[button.dataset.zone];
      document.querySelectorAll('[data-zone]').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      roomName.textContent = data.name;
      roomCopy.textContent = data.copy;
      roomTime.textContent = data.time;
      roomFormat.textContent = data.format;
      roomCapacity.textContent = data.capacity;
      roomNote.textContent = data.note;
    });
  });

  const visitForm = document.getElementById('visit-form');
  const visitOutput = document.getElementById('visit-output');
  const ticketSummary = document.getElementById('ticket-summary');

  visitForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const partySize = Number(visitForm.elements.namedItem('party-size').value);
    const slot = visitForm.elements.namedItem('slot').value;
    const partyLabel = `${partySize} ${partySize === 1 ? 'person' : 'people'}`;
    const summary = `${partyLabel} · ${slot} · Demonstration Hall`;

    visitOutput.textContent = `Your demo visit: ${summary}. This plan stays on this page; nothing was sent or stored.`;
    ticketSummary.textContent = summary;
  });

  function syncFromHash() {
    const id = window.location.hash.slice(1);
    const index = slides.findIndex((slide) => slide.id === id);
    showSlide(index >= 0 ? index : 0, { updateUrl: false, announce: false });
  }

  window.addEventListener('hashchange', syncFromHash);

  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches && isRunning) {
        stopRun();
        status.textContent = 'Reduced motion enabled. Timed exhibition playback stopped.';
      }
    });
  }

  syncFromHash();
})();
