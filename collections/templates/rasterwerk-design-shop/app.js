/* Rasterwerk — catalogue, quick-view configurator and cart drawer. Original JS, MIT licensed. */
(() => {
  'use strict';

  const FREE_SHIPPING = 120;
  const SHIPPING_FLAT = 9;
  const MAX_QTY = 9;

  const FAMILY_LABELS = {
    trays: 'Trays',
    tools: 'Tools',
    paper: 'Paper',
    cables: 'Cables',
  };

  const FINISHES = [
    { id: 'raw', label: 'Raw Aluminium', swatch: '#D6D3CA', delta: 0 },
    { id: 'graphite', label: 'Graphite', swatch: '#1B1B1B', delta: 6 },
    { id: 'signal', label: 'Signal Red', swatch: '#E62314', delta: 8 },
  ];

  const PRODUCTS = [
    {
      id: 'schale-01',
      index: '01',
      name: 'Schale 01',
      descriptor: 'Stacking Tray',
      family: 'trays',
      price: 38,
      blurb:
        'A shallow anodised tray that nests with its own kind and clicks onto the Leiste 60 rail. The 8 mm lip keeps pens, clips and small parts exactly where they were put.',
      options: [
        { id: 'finish', label: 'Finish', kind: 'swatch', values: FINISHES },
        {
          id: 'module',
          label: 'Module',
          kind: 'segment',
          values: [
            { id: '1x1', label: '1 × 1', delta: 0 },
            { id: '2x1', label: '2 × 1', delta: 12 },
            { id: '2x2', label: '2 × 2', delta: 24 },
          ],
        },
      ],
      specs: [
        ['Material', 'Anodised aluminium'],
        ['Footprint', '160 × 80 mm'],
        ['Height', '24 mm'],
        ['Weight', '210 g'],
      ],
    },
    {
      id: 'winkel-30',
      index: '02',
      name: 'Winkel 30',
      descriptor: 'Bevel Ruler',
      family: 'tools',
      price: 24,
      blurb:
        'A 30 cm ruler with a 45° bevel and two milled channels that slide over the rail. Etched millimetre ticks on both edges, no printed scale to wear off.',
      options: [
        { id: 'finish', label: 'Finish', kind: 'swatch', values: FINISHES },
        {
          id: 'length',
          label: 'Length',
          kind: 'segment',
          values: [
            { id: '20', label: '20 cm', delta: 0 },
            { id: '30', label: '30 cm', delta: 6 },
            { id: '40', label: '40 cm', delta: 12 },
          ],
        },
      ],
      specs: [
        ['Material', 'Anodised aluminium'],
        ['Length', '300 mm'],
        ['Bevel', '45°'],
        ['Weight', '96 g'],
      ],
    },
    {
      id: 'stift-04',
      index: '03',
      name: 'Stift 04',
      descriptor: 'Pen Block',
      family: 'tools',
      price: 32,
      blurb:
        'A solid block drilled for pens at a 4° lean. The recessed base catches graphite dust and keeps the block planted while you write.',
      options: [
        { id: 'finish', label: 'Finish', kind: 'swatch', values: FINISHES },
        {
          id: 'slots',
          label: 'Slots',
          kind: 'segment',
          values: [
            { id: '4', label: '4 slots', delta: 0 },
            { id: '6', label: '6 slots', delta: 10 },
            { id: '9', label: '9 slots', delta: 18 },
          ],
        },
      ],
      specs: [
        ['Material', 'Anodised aluminium'],
        ['Footprint', '80 × 80 mm'],
        ['Height', '70 mm'],
        ['Weight', '420 g'],
      ],
    },
    {
      id: 'block-08',
      index: '04',
      name: 'Block 08',
      descriptor: 'Paperweight',
      family: 'tools',
      price: 28,
      blurb:
        'A milled steel block with a red enamel dot. Heavy enough to pin drawings and receipts, small enough to disappear into a tray when the desk is cleared.',
      options: [
        { id: 'finish', label: 'Finish', kind: 'swatch', values: FINISHES },
        {
          id: 'weight',
          label: 'Weight',
          kind: 'segment',
          values: [
            { id: '240', label: '240 g', delta: 0 },
            { id: '400', label: '400 g', delta: 6 },
            { id: '600', label: '600 g', delta: 10 },
          ],
        },
      ],
      specs: [
        ['Material', 'Milled steel'],
        ['Footprint', '64 × 32 mm'],
        ['Height', '16 mm'],
        ['Weight', '400 g'],
      ],
    },
    {
      id: 'karte-a6',
      index: '05',
      name: 'Karte A6',
      descriptor: 'Index Box',
      family: 'paper',
      price: 42,
      blurb:
        'A lidded index box with 120 A6 cards on 300 g stock. Three rulings, one box, and refills that arrive in packs of sixty.',
      options: [
        { id: 'finish', label: 'Finish', kind: 'swatch', values: FINISHES },
        {
          id: 'ruling',
          label: 'Ruling',
          kind: 'segment',
          values: [
            { id: 'grid', label: '5 mm grid', delta: 0 },
            { id: 'dot', label: 'Dot grid', delta: 0 },
            { id: 'ruled', label: 'Ruled', delta: 0 },
          ],
        },
      ],
      specs: [
        ['Material', 'Powder-coated steel, 300 g cards'],
        ['Footprint', '120 × 90 mm'],
        ['Height', '60 mm'],
        ['Cards', '120 A6'],
      ],
    },
    {
      id: 'raster-a5',
      index: '06',
      name: 'Raster A5',
      descriptor: 'Grid Notebook',
      family: 'paper',
      price: 18,
      blurb:
        'A thread-sewn A5 notebook that lies flat at any page. 160 pages of 100 g paper printed with a 5 mm raster in warm grey.',
      options: [
        {
          id: 'cover',
          label: 'Cover',
          kind: 'swatch',
          values: [
            { id: 'signal', label: 'Signal Red', swatch: '#E62314', delta: 0 },
            { id: 'ink', label: 'Ink', swatch: '#111111', delta: 0 },
            { id: 'natural', label: 'Natural', swatch: '#D8D2C4', delta: 0 },
          ],
        },
        {
          id: 'ruling',
          label: 'Ruling',
          kind: 'segment',
          values: [
            { id: 'grid', label: '5 mm grid', delta: 0 },
            { id: 'dot', label: 'Dot grid', delta: 0 },
            { id: 'blank', label: 'Blank', delta: 0 },
          ],
        },
      ],
      specs: [
        ['Material', 'Book cloth, 100 g paper'],
        ['Format', 'A5 — 148 × 210 mm'],
        ['Pages', '160'],
        ['Weight', '290 g'],
      ],
    },
    {
      id: 'kabel-02',
      index: '07',
      name: 'Kabel 02',
      descriptor: 'Desk Clamp',
      family: 'cables',
      price: 16,
      blurb:
        'A sprung aluminium clamp that holds charging cables at the desk edge. Adhesive base, reusable, and happy with any cable from 2 to 5 mm.',
      options: [
        { id: 'finish', label: 'Finish', kind: 'swatch', values: FINISHES },
        {
          id: 'pack',
          label: 'Pack',
          kind: 'segment',
          values: [
            { id: '2', label: 'Pack of 2', delta: 0 },
            { id: '4', label: 'Pack of 4', delta: 12 },
            { id: '6', label: 'Pack of 6', delta: 20 },
          ],
        },
      ],
      specs: [
        ['Material', 'Spring aluminium'],
        ['Footprint', '24 × 24 mm'],
        ['Cable', 'Ø 2–5 mm'],
        ['Weight', '18 g each'],
      ],
    },
    {
      id: 'leiste-60',
      index: '08',
      name: 'Leiste 60',
      descriptor: 'Module Rail',
      family: 'trays',
      price: 54,
      blurb:
        'A 60 cm rail milled with 24 mm notches. Trays, rulers and clamps click on, slide along and lift off again without tools.',
      options: [
        { id: 'finish', label: 'Finish', kind: 'swatch', values: FINISHES },
        {
          id: 'length',
          label: 'Length',
          kind: 'segment',
          values: [
            { id: '60', label: '60 cm', delta: 0 },
            { id: '90', label: '90 cm', delta: 18 },
            { id: '120', label: '120 cm', delta: 34 },
          ],
        },
      ],
      specs: [
        ['Material', 'Extruded aluminium'],
        ['Length', '600 mm'],
        ['Notch', '24 mm pitch'],
        ['Weight', '480 g'],
      ],
    },
  ];

  const byId = new Map(PRODUCTS.map((product) => [product.id, product]));
  const productCount = PRODUCTS.length;

  const state = {
    family: 'all',
    cart: new Map(),
    dialog: { product: null, values: {}, qty: 1 },
  };

  const els = {
    grid: document.getElementById('product-grid'),
    status: document.getElementById('catalogue-status'),
    chips: Array.from(document.querySelectorAll('.chip[data-family]')),
    cartOpen: document.getElementById('cart-open'),
    cartCount: document.getElementById('cart-count'),
    productDialog: document.getElementById('product-dialog'),
    productKicker: document.getElementById('product-dialog-kicker'),
    productContent: document.getElementById('product-dialog-content'),
    cartDialog: document.getElementById('cart-dialog'),
    cartTitleCount: document.getElementById('cart-title-count'),
    cartBody: document.getElementById('cart-body'),
    cartFoot: document.getElementById('cart-foot'),
    live: document.getElementById('live-region'),
  };

  const pad2 = (value) => String(value).padStart(2, '0');
  const chf = (value) => `CHF ${value}`;
  const plural = (count, noun) => `${count} ${noun}${count === 1 ? '' : 's'}`;
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function announce(message) {
    if (!els.live) return;
    els.live.textContent = message;
  }

  /* ------------------------------------------------------------ pricing + config */

  function findValue(product, optionId, valueId) {
    const option = product.options.find((entry) => entry.id === optionId);
    return option ? option.values.find((value) => value.id === valueId) || null : null;
  }

  function defaultValues(product) {
    const values = {};
    for (const option of product.options) values[option.id] = option.values[0].id;
    return values;
  }

  function unitPrice(product, values) {
    return product.options.reduce((total, option) => {
      const value = findValue(product, option.id, values[option.id]);
      return total + (value ? value.delta : 0);
    }, product.price);
  }

  function configSummary(product, values) {
    return product.options
      .map((option) => {
        const value = findValue(product, option.id, values[option.id]);
        return value ? value.label : '';
      })
      .filter(Boolean)
      .join(' · ');
  }

  function lineKey(product, values) {
    return [product.id, ...product.options.map((option) => values[option.id])].join('|');
  }

  /* ------------------------------------------------------------ catalogue grid */

  function cardTemplate(product) {
    const swatchOption = product.options.find((option) => option.kind === 'swatch');
    const swatches = swatchOption
      ? `<span class="card__finishes" aria-hidden="true">${swatchOption.values
          .map((value) => `<i style="--sw:${value.swatch}"></i>`)
          .join('')}</span>`
      : '';

    return `
      <article class="card" data-family="${product.family}">
        <div class="card__art">
          <span class="card__index">${product.index}</span>
          <span class="card__family">${FAMILY_LABELS[product.family]}</span>
          <svg class="card__drawing" viewBox="0 0 400 300" role="img" aria-label="Geometric drawing of ${product.name}, ${product.descriptor}">
            <use href="#art-${product.id}"></use>
          </svg>
          ${swatches}
          <span class="card__arrow" aria-hidden="true">→</span>
        </div>
        <div class="card__body">
          <div class="card__row">
            <h3 class="card__name">${product.name}</h3>
            <p class="card__price"><span>from</span> ${chf(product.price)}</p>
          </div>
          <p class="card__desc">${product.descriptor}</p>
          <p class="card__cta"><span>Configure</span><span aria-hidden="true">Open →</span></p>
        </div>
        <button class="card__open" type="button" data-open="${product.id}" aria-label="Configure ${product.name}, ${product.descriptor}, from ${chf(product.price)}"></button>
      </article>`;
  }

  function visibleProducts() {
    return PRODUCTS.filter((product) => state.family === 'all' || product.family === state.family);
  }

  function renderGrid() {
    const visible = visibleProducts();
    els.grid.innerHTML = visible.map(cardTemplate).join('');
    for (const chip of els.chips) {
      chip.setAttribute('aria-pressed', String(chip.dataset.family === state.family));
    }
    els.status.textContent = `Showing ${pad2(visible.length)} of ${pad2(productCount)} objects`;
  }

  /* ------------------------------------------------------------ quick view */

  function optionsTemplate(product, values) {
    return product.options
      .map((option) => {
        if (option.kind === 'swatch') {
          const items = option.values
            .map((value) => {
              const checked = values[option.id] === value.id ? ' checked' : '';
              const delta = value.delta > 0 ? `<span class="swatch__delta">+${value.delta}</span>` : '';
              return `
                <label class="swatch">
                  <input class="visually-hidden" type="radio" name="${option.id}" value="${value.id}"${checked} />
                  <span class="swatch__dot" style="--dot:${value.swatch}"></span>
                  <span class="swatch__name">${value.label}</span>
                  ${delta}
                </label>`;
            })
            .join('');
          return `
            <fieldset class="option">
              <legend class="option__legend">${option.label}</legend>
              <div class="swatches">${items}</div>
            </fieldset>`;
        }

        const items = option.values
          .map((value) => {
            const checked = values[option.id] === value.id ? ' checked' : '';
            const delta = value.delta > 0 ? `<span class="segment__delta">+${value.delta}</span>` : '';
            return `
              <label class="segment">
                <input class="visually-hidden" type="radio" name="${option.id}" value="${value.id}"${checked} />
                <span class="segment__label">${value.label}${delta}</span>
              </label>`;
          })
          .join('');
        return `
          <fieldset class="option">
            <legend class="option__legend">${option.label}</legend>
            <div class="segments">${items}</div>
          </fieldset>`;
      })
      .join('');
  }

  function renderProductDialog() {
    const product = state.dialog.product;
    const values = state.dialog.values;
    const total = unitPrice(product, values) * state.dialog.qty;

    els.productKicker.textContent = `Quick view — ${product.index} / ${pad2(productCount)} · ${FAMILY_LABELS[product.family]}`;
    els.productContent.innerHTML = `
      <div class="modal__grid">
        <div class="modal__art">
          <span class="modal__art-index">${product.index} — ${product.name}</span>
          <svg class="modal__drawing" viewBox="0 0 400 300" role="img" aria-label="Geometric drawing of ${product.name}, ${product.descriptor}">
            <use href="#art-${product.id}"></use>
          </svg>
          <span class="modal__art-note">Abb. ${product.index} — ${product.descriptor}</span>
        </div>
        <div class="modal__body">
          <p class="eyebrow">${FAMILY_LABELS[product.family]} — ${product.descriptor}</p>
          <h2 class="modal__title" id="product-dialog-title">${product.name}</h2>
          <p class="modal__blurb">${product.blurb}</p>
          <form class="config" id="config-form" novalidate>
            ${optionsTemplate(product, values)}
          </form>
          <div class="modal__buy">
            <div class="qty" role="group" aria-label="Quantity">
              <button class="qty__btn" type="button" data-qty="-1" aria-label="Decrease quantity" disabled>−</button>
              <output class="qty__value" id="config-qty">${state.dialog.qty}</output>
              <button class="qty__btn" type="button" data-qty="1" aria-label="Increase quantity">+</button>
            </div>
            <button class="btn btn--red modal__add" type="button" id="add-to-cart">
              <span>Add to cart</span>
              <span class="modal__add-price" id="config-price">${chf(total)}</span>
            </button>
          </div>
          <p class="modal__note">Free shipping over CHF 120 · 30-day returns · Ships from Zürich</p>
          <dl class="specs">
            ${product.specs.map(([label, value]) => `<div class="specs__row"><dt>${label}</dt><dd>${value}</dd></div>`).join('')}
          </dl>
        </div>
      </div>`;
  }

  function updateDialogPrice() {
    const product = state.dialog.product;
    if (!product) return;

    const priceEl = document.getElementById('config-price');
    const qtyEl = document.getElementById('config-qty');
    const dec = els.productContent.querySelector('[data-qty="-1"]');
    const inc = els.productContent.querySelector('[data-qty="1"]');

    if (priceEl) priceEl.textContent = chf(unitPrice(product, state.dialog.values) * state.dialog.qty);
    if (qtyEl) qtyEl.textContent = String(state.dialog.qty);
    if (dec) dec.disabled = state.dialog.qty <= 1;
    if (inc) inc.disabled = state.dialog.qty >= MAX_QTY;
  }

  function openDialog(dialog) {
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    syncScrollLock();
  }

  function openProduct(id) {
    const product = byId.get(id);
    if (!product) return;
    state.dialog.product = product;
    state.dialog.values = defaultValues(product);
    state.dialog.qty = 1;
    renderProductDialog();
    openDialog(els.productDialog);
  }

  /* ------------------------------------------------------------ cart */

  function cartCount() {
    let count = 0;
    for (const line of state.cart.values()) count += line.qty;
    return count;
  }

  function cartSubtotal() {
    let subtotal = 0;
    for (const line of state.cart.values()) {
      const product = byId.get(line.productId);
      subtotal += unitPrice(product, line.values) * line.qty;
    }
    return subtotal;
  }

  function syncScrollLock() {
    const locked = els.productDialog.open || els.cartDialog.open;
    document.documentElement.classList.toggle('is-locked', locked);
  }

  function addToCart() {
    const product = state.dialog.product;
    if (!product) return;

    const values = { ...state.dialog.values };
    const key = lineKey(product, values);
    const existing = state.cart.get(key);

    if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + state.dialog.qty);
    else state.cart.set(key, { productId: product.id, values, qty: state.dialog.qty });

    els.productDialog.close();
    renderCart();
    openCart();
    announce(`Added ${product.name} to cart. ${plural(cartCount(), 'item')}, subtotal ${chf(cartSubtotal())}.`);
  }

  function cartLineTemplate(line, key) {
    const product = byId.get(line.productId);
    const unit = unitPrice(product, line.values);
    const decDisabled = line.qty <= 1 ? ' disabled' : '';
    const incDisabled = line.qty >= MAX_QTY ? ' disabled' : '';

    return `
      <li class="cart-line">
        <div class="cart-line__thumb" aria-hidden="true">
          <svg viewBox="0 0 400 300"><use href="#art-${product.id}"></use></svg>
        </div>
        <div class="cart-line__info">
          <div class="cart-line__top">
            <p class="cart-line__name">${product.name} <span>${product.descriptor}</span></p>
            <p class="cart-line__price">${chf(unit * line.qty)}</p>
          </div>
          <p class="cart-line__opts">${configSummary(product, line.values)}</p>
          <div class="cart-line__controls">
            <div class="qty qty--sm" role="group" aria-label="Quantity for ${product.name}">
              <button class="qty__btn" type="button" data-cart-dec="${key}" aria-label="Decrease quantity of ${product.name}"${decDisabled}>−</button>
              <span class="qty__value">${line.qty}</span>
              <button class="qty__btn" type="button" data-cart-inc="${key}" aria-label="Increase quantity of ${product.name}"${incDisabled}>+</button>
            </div>
            <button class="text-btn" type="button" data-cart-remove="${key}" aria-label="Remove ${product.name} from cart">Remove</button>
          </div>
        </div>
      </li>`;
  }

  function renderCart() {
    const count = cartCount();
    const subtotal = cartSubtotal();

    els.cartCount.textContent = String(count);
    els.cartTitleCount.textContent = `(${count})`;
    els.cartOpen.setAttribute('aria-label', `Open cart, ${plural(count, 'item')}`);

    if (count === 0) {
      els.cartBody.innerHTML = `
        <div class="cart-empty">
          <p class="cart-empty__index">Cart — 00</p>
          <p class="cart-empty__title">Nothing configured yet.</p>
          <p class="cart-empty__copy">Open any object in the catalogue, pick a finish and a module, then add it here.</p>
          <button class="btn btn--primary" type="button" data-browse>Browse objects <span aria-hidden="true">↓</span></button>
        </div>`;
      els.cartFoot.hidden = true;
      els.cartFoot.innerHTML = '';
      return;
    }

    els.cartBody.innerHTML = `<ul class="cart-lines">${Array.from(state.cart.entries())
      .map(([key, line]) => cartLineTemplate(line, key))
      .join('')}</ul>`;

    const shipping = subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FLAT;
    const remaining = FREE_SHIPPING - subtotal;
    const shippingNote = shipping === 0 ? 'Free shipping unlocked.' : `Add ${chf(remaining)} more for free shipping.`;

    els.cartFoot.hidden = false;
    els.cartFoot.innerHTML = `
      <dl class="cart-summary">
        <div><dt>Subtotal</dt><dd>${chf(subtotal)}</dd></div>
        <div><dt>Shipping</dt><dd>${shipping === 0 ? 'Free' : chf(shipping)}</dd></div>
        <div class="cart-summary__total"><dt>Total</dt><dd>${chf(subtotal + shipping)}</dd></div>
      </dl>
      <p class="cart-shipping-note">${shippingNote}</p>
      <button class="btn btn--red" type="button" data-checkout>Checkout — ${chf(subtotal + shipping)}</button>
      <p class="cart-demo-note" id="cart-demo-note" role="status" hidden>Demo store — no payment is taken and no order was placed.</p>`;
  }

  function openCart() {
    renderCart();
    if (!els.cartDialog.open) openDialog(els.cartDialog);
  }

  function changeQty(key, delta) {
    const line = state.cart.get(key);
    if (!line) return;
    line.qty = Math.min(MAX_QTY, Math.max(1, line.qty + delta));
    renderCart();
    announce(`Quantity ${line.qty}. Subtotal ${chf(cartSubtotal())}.`);
  }

  function refocusCartControl(key, delta) {
    const primary = els.cartBody.querySelector(`[data-cart-${delta > 0 ? 'inc' : 'dec'}="${key}"]`);
    const secondary = els.cartBody.querySelector(`[data-cart-${delta > 0 ? 'dec' : 'inc'}="${key}"]`);
    const target = primary && !primary.disabled ? primary : secondary && !secondary.disabled ? secondary : els.cartDialog.querySelector('[data-close]');
    if (target) target.focus();
  }

  /* ------------------------------------------------------------ events */

  els.grid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open]');
    if (trigger) openProduct(trigger.dataset.open);
  });

  for (const chip of els.chips) {
    chip.addEventListener('click', () => {
      const family = chip.dataset.family;
      if (family === state.family) return;
      state.family = family;
      renderGrid();
      const count = visibleProducts().length;
      const label = family === 'all' ? 'all' : FAMILY_LABELS[family] || family;
      announce(`Showing ${plural(count, 'object')} in ${label}.`);
    });
  }

  els.cartOpen.addEventListener('click', openCart);

  els.productContent.addEventListener('change', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== 'radio') return;
    state.dialog.values[input.name] = input.value;
    updateDialogPrice();
  });

  els.productContent.addEventListener('click', (event) => {
    const qtyButton = event.target.closest('[data-qty]');
    if (qtyButton) {
      const delta = Number(qtyButton.dataset.qty);
      state.dialog.qty = Math.min(MAX_QTY, Math.max(1, state.dialog.qty + delta));
      updateDialogPrice();
      return;
    }
    if (event.target.closest('#add-to-cart')) addToCart();
  });

  els.cartBody.addEventListener('click', (event) => {
    if (event.target.closest('[data-browse]')) {
      els.cartDialog.close();
      document.getElementById('catalogue').scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
      const firstCard = els.grid.querySelector('.card__open');
      if (firstCard) firstCard.focus({ preventScroll: true });
      return;
    }

    const inc = event.target.closest('[data-cart-inc]');
    if (inc) {
      const key = inc.dataset.cartInc;
      changeQty(key, 1);
      refocusCartControl(key, 1);
      return;
    }

    const dec = event.target.closest('[data-cart-dec]');
    if (dec) {
      const key = dec.dataset.cartDec;
      changeQty(key, -1);
      refocusCartControl(key, -1);
      return;
    }

    const remove = event.target.closest('[data-cart-remove]');
    if (remove) {
      const key = remove.dataset.cartRemove;
      const line = state.cart.get(key);
      const product = line ? byId.get(line.productId) : null;
      state.cart.delete(key);
      renderCart();
      announce(`${product ? product.name : 'Item'} removed. Subtotal ${chf(cartSubtotal())}.`);
      const next =
        els.cartBody.querySelector('[data-cart-remove]') || els.cartDialog.querySelector('[data-close]');
      if (next) next.focus();
    }
  });

  els.cartFoot.addEventListener('click', (event) => {
    if (!event.target.closest('[data-checkout]')) return;
    const note = document.getElementById('cart-demo-note');
    if (note) note.hidden = false;
    announce('Demo store — no payment is taken and no order was placed.');
  });

  for (const dialog of [els.productDialog, els.cartDialog]) {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
    });
    dialog.addEventListener('close', () => {
      syncScrollLock();
      if (dialog === els.cartDialog) {
        const note = document.getElementById('cart-demo-note');
        if (note) note.hidden = true;
      }
    });
  }

  /* ------------------------------------------------------------ boot */

  renderGrid();
  renderCart();
})();
