(() => {
  'use strict';

  const STACK_LIMIT = 3;
  const EXIT_DURATION = 280;
  const stateOrder = ['success', 'info', 'warning'];
  const stateMeta = {
    success: { label: 'Success', icon: '#icon-check' },
    info: { label: 'Info', icon: '#icon-info' },
    warning: { label: 'Warning', icon: '#icon-warning' },
  };
  const copyByState = {
    success: [
      {
        title: 'Checklist ready for review',
        message: 'Maya moved the final six tasks into Ready. Your launch room is up to date.',
      },
      {
        title: 'Comment resolved',
        message: 'The note on “Final polish” is closed. Everyone following the thread can see the outcome.',
      },
      {
        title: 'Export finished',
        message: 'The Spring campaign summary is ready in your workspace downloads.',
      },
    ],
    info: [
      {
        title: 'Noor accepted your invite',
        message: 'The new designer can now edit the Spring campaign workspace.',
      },
      {
        title: 'New reply in Launch room',
        message: 'Iris left a short reply on the handoff thread. No action is required right now.',
      },
      {
        title: 'Weekly digest is ready',
        message: 'Twelve quiet highlights from your team are waiting in the Monday digest.',
      },
    ],
    warning: [
      {
        title: 'A handoff needs your reply',
        message: 'Two comments in Brand direction are waiting on the productivity team.',
      },
      {
        title: 'One file could not be attached',
        message: '“Launch-map.fig” exceeded the demo size limit. Try a smaller export.',
      },
      {
        title: 'Review window closes today',
        message: 'The Spring campaign still has one open review before tomorrow’s handoff.',
      },
    ],
  };

  const stack = document.querySelector('#toast-stack');
  const template = document.querySelector('#toast-template');
  const liveRegion = document.querySelector('#toast-live');
  const emptyState = document.querySelector('#empty-state');
  const stackCount = document.querySelector('#stack-count');
  const clearButton = document.querySelector('#clear-stack');
  const replayButton = document.querySelector('#replay-demo');
  const durationSelect = document.querySelector('#duration');
  const triggerButtons = [...document.querySelectorAll('[data-trigger]')];
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const records = new Map();
  const copyIndexes = { success: 0, info: 0, warning: 0 };

  if (!stack || !template || !liveRegion || !emptyState || !stackCount || !clearButton || !replayButton || !durationSelect || triggerButtons.length !== 3) {
    return;
  }

  let sequence = 0;
  let announcementTimer = 0;

  function announce(message) {
    window.clearTimeout(announcementTimer);
    liveRegion.textContent = '';
    announcementTimer = window.setTimeout(() => {
      liveRegion.textContent = message;
    }, 40);
  }

  function activeRecords() {
    return [...stack.querySelectorAll('.toast-item')]
      .map((item) => records.get(item))
      .filter((record) => record && !record.leaving);
  }

  function capturePositions() {
    const positions = new Map();
    for (const record of activeRecords()) {
      positions.set(record.item, record.item.getBoundingClientRect().top);
    }
    return positions;
  }

  function animateLayout(previousPositions) {
    if (motionPreference.matches) return;

    for (const [item, previousTop] of previousPositions) {
      if (!item.isConnected || item.classList.contains('is-leaving')) continue;
      const delta = previousTop - item.getBoundingClientRect().top;
      if (Math.abs(delta) < 1) continue;
      item.animate(
        [
          { transform: `translateY(${delta}px)` },
          { transform: 'translateY(0)' },
        ],
        {
          duration: 360,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
      );
    }
  }

  function isPaused(record) {
    return record.userPaused
      || record.hovered
      || record.focused
      || motionPreference.matches
      || document.hidden;
  }

  function formatRemaining(record) {
    const currentTime = Number(record.animation?.currentTime) || 0;
    const remaining = Math.max(1, Math.ceil((record.duration - currentTime) / 1000));
    return `${remaining}s`;
  }

  function syncTimer(record) {
    if (!record || record.leaving) return;

    const paused = isPaused(record);
    if (paused) {
      record.animation.pause();
    } else {
      record.animation.play();
    }

    const reduced = motionPreference.matches;
    const actionLabel = record.userPaused ? 'Resume' : 'Pause';
    record.pauseButton.disabled = reduced;
    record.pauseButton.setAttribute('aria-pressed', String(record.userPaused));
    record.pauseLabel.textContent = reduced ? 'Paused' : actionLabel;
    record.pauseButton.setAttribute(
      'aria-label',
      reduced
        ? `Auto-dismiss paused for reduced motion: ${record.title}`
        : `${actionLabel} auto-dismiss for ${record.title}`,
    );
    record.timer.textContent = paused ? 'Paused' : formatRemaining(record);
    record.toast.dataset.paused = String(paused);
  }

  function updateStackUI() {
    const count = activeRecords().length;
    stackCount.textContent = count === 0 ? 'All clear' : `${count} active`;
    emptyState.hidden = count > 0;
    clearButton.disabled = count === 0;
  }

  function createToast(state, duration) {
    const index = copyIndexes[state];
    const copy = copyByState[state][index];
    copyIndexes[state] = (index + 1) % copyByState[state].length;

    const fragment = template.content.cloneNode(true);
    const item = fragment.querySelector('.toast-item');
    const toast = fragment.querySelector('.toast');
    const iconUse = toast.querySelector('.toast__icon use');
    const stateLabel = toast.querySelector('[data-toast-state]');
    const title = toast.querySelector('[data-toast-title]');
    const message = toast.querySelector('[data-toast-message]');
    const closeButton = toast.querySelector('.toast__close');
    const pauseButton = toast.querySelector('.toast__pause');
    const pauseLabel = toast.querySelector('[data-pause-label]');
    const timer = toast.querySelector('[data-toast-timer]');
    const progress = toast.querySelector('[data-progress]');
    const id = `toast-${++sequence}`;

    title.id = `${id}-title`;
    message.id = `${id}-message`;
    toast.setAttribute('aria-labelledby', title.id);
    toast.setAttribute('aria-describedby', message.id);
    toast.dataset.state = state;
    iconUse.setAttribute('href', stateMeta[state].icon);
    stateLabel.textContent = stateMeta[state].label;
    title.textContent = copy.title;
    message.textContent = copy.message;
    closeButton.setAttribute('aria-label', `Dismiss notification: ${copy.title}`);

    const record = {
      item,
      toast,
      title: copy.title,
      message: copy.message,
      state,
      duration,
      animation: null,
      closeButton,
      pauseButton,
      pauseLabel,
      timer,
      progress,
      userPaused: false,
      hovered: false,
      focused: false,
      leaving: false,
      removeTimer: 0,
    };

    records.set(item, record);
    stack.prepend(item);

    record.animation = progress.animate(
      [
        { transform: 'scaleX(1)' },
        { transform: 'scaleX(0)' },
      ],
      {
        duration,
        easing: 'linear',
        fill: 'forwards',
      },
    );
    record.animation.onfinish = () => {
      if (!record.leaving) dismissToast(item, 'timeout');
    };

    toast.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      record.hovered = true;
      syncTimer(record);
    });

    toast.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      record.hovered = false;
      syncTimer(record);
    });

    toast.addEventListener('focusin', () => {
      record.focused = true;
      syncTimer(record);
    });

    toast.addEventListener('focusout', (event) => {
      if (toast.contains(event.relatedTarget)) return;
      record.focused = false;
      syncTimer(record);
    });

    closeButton.addEventListener('click', () => dismissToast(item, 'manual'));
    pauseButton.addEventListener('click', () => {
      record.userPaused = !record.userPaused;
      syncTimer(record);
    });

    syncTimer(record);
    return record;
  }

  function addToast(state, { silent = false } = {}) {
    const current = activeRecords();
    if (current.length >= STACK_LIMIT) {
      dismissToast(current[current.length - 1].item, 'overflow');
    }

    const positions = capturePositions();
    const duration = Number(durationSelect.value) || 8000;
    const record = createToast(state, duration);
    updateStackUI();
    animateLayout(positions);

    requestAnimationFrame(() => {
      record.toast.classList.add('is-visible');
    });

    if (!silent) {
      announce(`${stateMeta[state].label}: ${record.title}. ${record.message}`);
    }

    return record;
  }

  function focusAfterRemoval() {
    const next = activeRecords()[0];
    const target = next?.closeButton || triggerButtons[0];
    target.focus({ preventScroll: true });
  }

  function dismissToast(item, reason) {
    const record = records.get(item);
    if (!record || record.leaving) return;

    const hadFocus = item.contains(document.activeElement);
    record.leaving = true;
    record.toast.classList.remove('is-visible');
    record.toast.classList.add('is-leaving');
    record.animation.pause();
    record.animation.onfinish = null;

    if (reason === 'manual') {
      announce(`Dismissed: ${record.title}`);
    }

    record.removeTimer = window.setTimeout(() => {
      const positions = capturePositions();
      item.remove();
      records.delete(item);
      updateStackUI();
      animateLayout(positions);
      if (hadFocus) focusAfterRemoval();
    }, motionPreference.matches ? 0 : EXIT_DURATION);
  }

  function clearStack({ immediate = false, announceClear = true, onComplete } = {}) {
    const items = [...records.keys()];
    if (items.length === 0) {
      onComplete?.();
      return;
    }

    const positions = capturePositions();
    const hadFocus = items.some((item) => item.contains(document.activeElement));

    for (const item of items) {
      const record = records.get(item);
      window.clearTimeout(record.removeTimer);
      record.removeTimer = 0;
      record.leaving = true;
      record.toast.classList.remove('is-visible');
      record.toast.classList.add('is-leaving');
      record.animation.pause();
      record.animation.onfinish = null;
    }

    window.setTimeout(() => {
      for (const item of items) {
        item.remove();
        records.delete(item);
      }
      updateStackUI();
      animateLayout(positions);
      if (hadFocus) replayButton.focus({ preventScroll: true });
      if (announceClear) announce('All notifications dismissed.');
      onComplete?.();
    }, immediate || motionPreference.matches ? 0 : EXIT_DURATION);
  }

  function seedDemo() {
    for (const state of stateOrder) {
      addToast(state, { silent: true });
    }
  }

  for (const button of triggerButtons) {
    button.addEventListener('click', () => addToast(button.dataset.trigger));
  }

  clearButton.addEventListener('click', () => clearStack());

  replayButton.addEventListener('click', () => {
    clearStack({
      immediate: true,
      announceClear: false,
      onComplete: () => {
        copyIndexes.success = 0;
        copyIndexes.info = 0;
        copyIndexes.warning = 0;
        seedDemo();
        announce('Demo stack restored with three notifications.');
      },
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;

    const target = event.target;
    const isEditable = target instanceof HTMLElement
      && (target.matches('input, select, textarea') || target.isContentEditable);

    if (!isEditable && ['1', '2', '3'].includes(event.key)) {
      event.preventDefault();
      addToast(stateOrder[Number(event.key) - 1]);
      return;
    }

    if (event.key !== 'Escape' || target instanceof HTMLSelectElement) return;
    const current = activeRecords();
    if (current.length === 0) return;
    event.preventDefault();
    const focused = current.find((record) => record.item.contains(document.activeElement));
    dismissToast((focused || current[0]).item, 'manual');
  });

  document.addEventListener('visibilitychange', () => {
    for (const record of records.values()) syncTimer(record);
  });

  const handleMotionChange = () => {
    for (const record of records.values()) syncTimer(record);
  };

  if (typeof motionPreference.addEventListener === 'function') {
    motionPreference.addEventListener('change', handleMotionChange);
  } else if (typeof motionPreference.addListener === 'function') {
    motionPreference.addListener(handleMotionChange);
  }

  window.setInterval(() => {
    for (const record of records.values()) {
      if (!record.leaving && !isPaused(record)) {
        record.timer.textContent = formatRemaining(record);
      }
    }
  }, 500);

  seedDemo();
})();
