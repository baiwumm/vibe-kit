(() => {
  'use strict';

  const bodies = [
    { id: 'body-alder', name: 'Alder', mount: 'A', price: 34 },
    { id: 'body-vela', name: 'Vela', mount: 'V', price: 42 },
    { id: 'body-rook', name: 'Rook', mount: 'R', price: 52 },
    { id: 'body-pico', name: 'Pico', mount: 'P', price: 28 },
  ];

  const lenses = [
    { id: 'lens-32', name: '32mm prime', mount: 'A', price: 14 },
    { id: 'lens-50', name: '50mm prime', mount: 'V', price: 18 },
    { id: 'lens-85', name: '85mm prime', mount: 'A', price: 22 },
    { id: 'lens-40', name: '40mm prime', mount: 'R', price: 24 },
    { id: 'lens-28', name: '28mm prime', mount: 'P', price: 10 },
  ];

  const kits = [
    { id: 'field-one', name: 'Field One', category: 'cinema', body: 'body-alder', lens: 'lens-32', art: 'kit-field', serial: 'LL—001' },
    { id: 'night-interview', name: 'Night Interview', category: 'documentary', body: 'body-vela', lens: 'lens-50', art: 'kit-night', serial: 'LL—002' },
    { id: 'walking-doc', name: 'Walking Doc', category: 'lightweight', body: 'body-pico', lens: 'lens-28', art: 'kit-walk', serial: 'LL—003' },
    { id: 'studio-duo', name: 'Studio Duo', category: 'cinema', body: 'body-rook', lens: 'lens-40', art: 'kit-studio', serial: 'LL—004' },
    { id: 'analog-weekend', name: 'Analog Weekend', category: 'documentary', body: 'body-alder', lens: 'lens-85', art: 'kit-film', serial: 'LL—005' },
  ];

  const bodyById = new Map(bodies.map((body) => [body.id, body]));
  const lensById = new Map(lenses.map((lens) => [lens.id, lens]));
  const kitById = new Map(kits.map((kit) => [kit.id, kit]));
  const kitByBuild = new Map(kits.map((kit) => [`${kit.body}|${kit.lens}`, kit]));

  const state = {
    bodyId: 'body-alder',
    lensId: 'lens-32',
    days: 2,
    filter: 'all',
    lastTrigger: null,
    pointerStartedOnBackdrop: false,
  };

  const elements = {
    filterButtons: Array.from(document.querySelectorAll('[data-filter]')),
    filterStatus: document.querySelector('#filter-status'),
    kitCards: Array.from(document.querySelectorAll('[data-kit-id]')),
    kitButtons: Array.from(document.querySelectorAll('[data-select-kit]')),
    bodyInputs: Array.from(document.querySelectorAll('input[name="body"]')),
    lensSelect: document.querySelector('#lens-select'),
    summary: document.querySelector('#config-summary'),
    summaryTitle: document.querySelector('#summary-title'),
    summarySerial: document.querySelector('.config-summary__serial'),
    bodyMount: document.querySelector('[data-body-mount]'),
    lensMount: document.querySelector('[data-lens-mount]'),
    compatibilityTitle: document.querySelector('#compatibility-title'),
    compatibilityCopy: document.querySelector('#compatibility-copy'),
    dailyPrice: document.querySelector('#daily-price'),
    priceBreakdown: document.querySelector('#price-breakdown'),
    reserveButton: document.querySelector('#reserve-button'),
    liveRegion: document.querySelector('#interaction-status'),
    openButtons: Array.from(document.querySelectorAll('[data-open-reservation]')),
    closeButtons: Array.from(document.querySelectorAll('[data-close-reservation]')),
    dialog: document.querySelector('#reservation-drawer'),
    form: document.querySelector('#reservation-form'),
    drawerKitName: document.querySelector('#drawer-kit-name'),
    drawerKitSpec: document.querySelector('#drawer-kit-spec'),
    drawerArtUse: document.querySelector('.drawer-kit__art use'),
    drawerStatus: document.querySelector('#drawer-status'),
    drawerStatusCopy: document.querySelector('#drawer-status-copy'),
    drawerDaily: document.querySelector('#drawer-daily'),
    daysMinus: document.querySelector('#days-minus'),
    daysPlus: document.querySelector('#days-plus'),
    rentalDays: document.querySelector('#rental-days'),
    drawerSubtotal: document.querySelector('#drawer-subtotal'),
    drawerTotal: document.querySelector('#drawer-total'),
    confirmButton: document.querySelector('#confirm-reservation'),
    confirmationView: document.querySelector('#confirmation-view'),
    confirmationTitle: document.querySelector('#confirmation-title'),
    confirmationReference: document.querySelector('#confirmation-reference'),
    confirmationKit: document.querySelector('#confirmation-kit'),
    confirmationDays: document.querySelector('#confirmation-days'),
    confirmationTotal: document.querySelector('#confirmation-total'),
    confirmationNote: document.querySelector('#confirmation-note'),
  };

  const currency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });

  function getCurrentBuild() {
    const body = bodyById.get(state.bodyId);
    const lens = lensById.get(state.lensId);
    const compatible = body.mount === lens.mount;
    const kit = kitByBuild.get(`${state.bodyId}|${state.lensId}`) || null;
    const dailyRate = compatible ? body.price + lens.price : null;

    return { body, lens, compatible, kit, dailyRate };
  }

  function setText(element, value) {
    const nextValue = String(value);
    if (element.textContent !== nextValue) {
      element.textContent = nextValue;
    }
  }

  function renderConfiguration(announce = false) {
    const build = getCurrentBuild();
    const buildName = build.kit ? build.kit.name : 'Custom build';

    elements.summary.dataset.state = build.compatible ? 'compatible' : 'incompatible';
    setText(elements.summaryTitle, buildName);
    setText(elements.summarySerial, build.kit ? build.kit.serial : 'CUSTOM');
    setText(elements.bodyMount, build.body.mount);
    setText(elements.lensMount, build.lens.mount);
    setText(elements.dailyPrice, build.compatible ? currency.format(build.dailyRate) : '—');
    setText(elements.reserveButton.querySelector('.reserve-button__label'), build.compatible ? 'Reserve this build' : 'Resolve mount mismatch');
    elements.reserveButton.disabled = !build.compatible;

    if (build.compatible) {
      setText(elements.compatibilityTitle, 'Perfect match');
      setText(
        elements.compatibilityCopy,
        `${build.body.name} and this lens share the ${build.body.mount}-mount. Your kit is ready to reserve.`,
      );
      setText(
        elements.priceBreakdown,
        `${build.body.name} body ${currency.format(build.body.price)} + ${build.lens.name} ${currency.format(build.lens.price)}`,
      );
    } else {
      setText(elements.compatibilityTitle, 'Mount mismatch');
      setText(
        elements.compatibilityCopy,
        `${build.body.name} uses ${build.body.mount}-mount, but this lens uses ${build.lens.mount}-mount. Choose a matching lens or body to continue.`,
      );
      setText(elements.priceBreakdown, 'Choose matching mounts to see a rate.');
    }

    for (const card of elements.kitCards) {
      const kit = kitById.get(card.dataset.kitId);
      const selected = Boolean(build.kit && build.kit.id === kit.id);
      card.dataset.selected = String(selected);

      const button = card.querySelector('[data-select-kit]');
      const label = button.querySelector('.kit-select__label');
      setText(label, selected ? 'Selected' : 'Choose kit');
      button.setAttribute('aria-label', selected ? `${kit.name} kit selected` : `Choose ${kit.name} kit`);
    }

    if (elements.dialog.open) {
      renderReservation();
    }

    if (announce) {
      const message = build.compatible
        ? `${buildName} selected. ${build.body.mount}-mount matched at ${currency.format(build.dailyRate)} per day.`
        : `${buildName} selected, but the ${build.body.mount} body and ${build.lens.mount} lens mounts do not match.`;
      elements.liveRegion.textContent = message;
    }
  }

  function renderFilters() {
    let visibleCount = 0;

    for (const button of elements.filterButtons) {
      const active = button.dataset.filter === state.filter;
      button.setAttribute('aria-pressed', String(active));
    }

    for (const card of elements.kitCards) {
      const visible = state.filter === 'all' || card.dataset.category === state.filter;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    }

    const label = state.filter === 'all' ? 'all' : state.filter;
    setText(elements.filterStatus, `Showing ${label} ${visibleCount} ${visibleCount === 1 ? 'kit' : 'kits'}`);
  }

  function renderDays() {
    setText(elements.rentalDays, state.days);
    elements.daysMinus.disabled = state.days <= 1;
    elements.daysPlus.disabled = state.days >= 7;
  }

  function renderReservation() {
    const build = getCurrentBuild();
    const kitName = build.kit ? build.kit.name : 'Custom build';

    setText(elements.drawerKitName, kitName);
    setText(elements.drawerKitSpec, `${build.body.name} body + ${build.lens.name}`);
    elements.drawerArtUse.setAttribute('href', `#${build.kit ? build.kit.art : 'kit-field'}`);
    elements.drawerStatus.dataset.state = build.compatible ? 'compatible' : 'incompatible';
    setText(
      elements.drawerStatusCopy,
      build.compatible ? 'Mount matched · ready to confirm' : `${build.body.mount}-mount body does not fit ${build.lens.mount}-mount lens`,
    );
    setText(elements.drawerDaily, build.compatible ? currency.format(build.dailyRate) : '—');
    setText(elements.drawerSubtotal, build.compatible ? currency.format(build.dailyRate * state.days) : '—');
    setText(elements.drawerTotal, build.compatible ? currency.format(build.dailyRate * state.days) : '—');
    elements.confirmButton.disabled = !build.compatible;
    renderDays();
  }

  function resetConfirmation() {
    elements.form.hidden = false;
    elements.confirmationView.hidden = true;
    elements.dialog.setAttribute('aria-describedby', 'drawer-description');
  }

  function openReservation(trigger) {
    if (!elements.dialog || typeof elements.dialog.showModal !== 'function') return;

    state.lastTrigger = trigger || document.activeElement;
    state.pointerStartedOnBackdrop = false;
    resetConfirmation();
    renderReservation();
    elements.dialog.showModal();
    document.body.classList.add('has-dialog');
    elements.dialog.querySelector('.drawer__close').focus();
  }

  function closeReservation() {
    if (elements.dialog.open) {
      elements.dialog.close();
    }
  }

  function isBackdropPoint(event) {
    const rect = elements.dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }

  function createReference() {
    const timePart = Date.now().toString(36).slice(-4).toUpperCase();
    const randomPart = Math.floor(Math.random() * 1296).toString(36).padStart(2, '0').toUpperCase();
    return `LL—${timePart}${randomPart}`;
  }

  function confirmReservation(event) {
    event.preventDefault();
    const build = getCurrentBuild();
    if (!build.compatible) return;

    const total = build.dailyRate * state.days;
    setText(elements.confirmationReference, createReference());
    setText(elements.confirmationKit, build.kit ? build.kit.name : 'Custom build');
    setText(elements.confirmationDays, `${state.days} ${state.days === 1 ? 'day' : 'days'}`);
    setText(elements.confirmationTotal, currency.format(total));

    elements.form.hidden = true;
    elements.confirmationView.hidden = false;
    elements.dialog.setAttribute('aria-describedby', 'confirmation-note');
    elements.confirmationTitle.focus();
    elements.dialog.scrollTop = 0;
  }

  for (const button of elements.filterButtons) {
    button.addEventListener('click', () => {
      state.filter = button.dataset.filter;
      renderFilters();
    });
  }

  for (const button of elements.kitButtons) {
    button.addEventListener('click', () => {
      const kit = kitById.get(button.dataset.selectKit);
      if (!kit) return;

      state.bodyId = kit.body;
      state.lensId = kit.lens;
      const bodyInput = elements.bodyInputs.find((input) => input.value === state.bodyId);
      if (bodyInput) bodyInput.checked = true;
      elements.lensSelect.value = state.lensId;
      renderConfiguration(true);
    });
  }

  for (const input of elements.bodyInputs) {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      state.bodyId = input.value;
      renderConfiguration(true);
    });
  }

  elements.lensSelect.addEventListener('change', () => {
    state.lensId = elements.lensSelect.value;
    renderConfiguration(true);
  });

  for (const button of elements.openButtons) {
    button.addEventListener('click', () => openReservation(button));
  }

  elements.reserveButton.addEventListener('click', (event) => {
    openReservation(event.currentTarget);
  });

  for (const button of elements.closeButtons) {
    button.addEventListener('click', closeReservation);
  }

  elements.daysMinus.addEventListener('click', () => {
    if (state.days <= 1) return;
    state.days -= 1;
    renderReservation();
  });

  elements.daysPlus.addEventListener('click', () => {
    if (state.days >= 7) return;
    state.days += 1;
    renderReservation();
  });

  elements.form.addEventListener('submit', confirmReservation);

  elements.dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;

    const focusable = [...elements.dialog.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )].filter((element) => element.getClientRects().length > 0);

    if (!focusable.length) {
      event.preventDefault();
      elements.dialog.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && (active === first || active === elements.dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || active === elements.dialog)) {
      event.preventDefault();
      first.focus();
    }
  });

  elements.dialog.addEventListener('pointerdown', (event) => {
    state.pointerStartedOnBackdrop = event.target === elements.dialog && isBackdropPoint(event);
  });

  elements.dialog.addEventListener('click', (event) => {
    if (!state.pointerStartedOnBackdrop || event.target !== elements.dialog) return;
    if (!isBackdropPoint(event)) return;
    closeReservation();
  });

  elements.dialog.addEventListener('close', () => {
    document.body.classList.remove('has-dialog');
    const trigger = state.lastTrigger;
    state.lastTrigger = null;
    state.pointerStartedOnBackdrop = false;
    resetConfirmation();

    if (trigger && trigger.isConnected) {
      trigger.focus();
    }
  });

  renderFilters();
  renderConfiguration();
})();
