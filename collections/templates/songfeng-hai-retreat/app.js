/* ==========================================================================
   Songfeng Retreat — Seaside Wabi-Sabi Tea House
   Original interactions. No dependencies, no network requests.
   All rooms, prices, places and guest notes are fictional.
   ========================================================================== */

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // Local storage keys
  const STORAGE_NOTES = 'songfeng-retreat:notes:v1';
  const MAX_NIGHTS_GUARD = 30;

  // ---------- Slideshow (hero) ----------
  const SLIDES = [
    {
      src: './assets/room-mist.webp',
      alt: '海雾汤屋的海景茶室晨光：暖白灰泥墙、低矮雪松木榻与手工黑陶茶壶。AI 生成概念图。',
      caption: '01 / 03 · 海雾汤屋 · 晨起看雾起',
    },
    {
      src: './assets/room-dusk.webp',
      alt: '松风独栋的暮色客房：燕麦色亚麻床品、暖色壁灯与窄窗海景。AI 生成概念图。',
      caption: '02 / 03 · 松风独栋 · 暮色入山居',
    },
    {
      src: './assets/tea-ritual.webp',
      alt: '檐下粗陶茶壶与茶盏置于松木桌上，暖金光影斜照。AI 生成概念图。',
      caption: '03 / 03 · 四时茶席 · 松火煮海雾',
    },
  ];

  // ---------- Room data (fictional) ----------
  const ROOMS = {
    mist: {
      no: '壹 · OCEAN MIST SUITE',
      name: '海雾汤屋',
      price: 1680,
      maxGuests: 2,
      size: '62 m²',
      guests: '2 位',
      desc: '一间只属于两个人的海边小屋。卧室与临海木台之间没有墙，推开木门，私汤泡池正对着东崖的晨雾。',
      longDesc: '一张 1.8 米大床面向大海，室内以灰泥与雪松木铺陈；临海木台设私汤泡池，随时可放一池热水看潮。清晨推窗，海雾会自己漫进屋里。',
      amenities: ['面海私汤泡池', '临海木台', '双人茶席', '手冲咖啡与明前茶', '蓝牙音箱（可静音）'],
      img: './assets/room-mist.webp',
      alt: '海雾汤屋临海茶室与灰泥墙。AI 生成概念图。',
    },
    cedar: {
      no: '贰 · CEDAR VILLA',
      name: '松风独栋',
      price: 2280,
      maxGuests: 4,
      size: '108 m²',
      guests: '4 位',
      desc: '一栋藏在松林里的独立小院，带炭火壁炉与半露天茶寮。适合一家人或两位老友，晚上把火烧旺，听松针落在瓦上。',
      longDesc: '两间卧室共享一间炭火客厅，院中有一间半露天茶寮。傍晚可请管家生起壁炉，暖一壶米酒；入夜后只有松涛与海浪声。',
      amenities: ['独立院落', '炭火壁炉', '半露天茶寮', '双卧 · 儿童床可加', '院中观星位'],
      img: './assets/room-dusk.webp',
      alt: '松风独栋的暮色大床与窄窗海景。AI 生成概念图。',
    },
    bamboo: {
      no: '叁 · BAMBOO TEA PAVILION',
      name: '竹影茶寮',
      price: 1480,
      maxGuests: 2,
      size: '48 m²',
      guests: '2 位',
      desc: '榻榻米与纸窗围合的茶寮，推窗是一片老竹林。清晨有鸟，午后有光；适合一个人来写字、读书，或什么都不做。',
      longDesc: '整间茶寮以浅色榻榻米与纸窗围合，低桌、坐垫与一支旧陶瓶是全部家具；窗外竹影会随日光在墙上走一整天。',
      amenities: ['榻榻米茶寮', '手作茶席', '竹景纸窗', '阅读台灯与手帖本', '半露天小浴桶'],
      img: './assets/tea-ritual.webp',
      alt: '竹影茶寮的檐下茶席。AI 生成概念图。',
    },
  };

  // ---------- Tea ritual tabs (fictional, seasonal) ----------
  const TEAS = [
    {
      clock: '06:30',
      tide: '潮平 · 晨雾未散',
      name: '明前云雾',
      poem: '海雾未散，水刚烧开。<br />第一泡只闻香，不急着喝。',
      pair: '配茶点：桂花米糕 · 现烤年糕',
    },
    {
      clock: '12:00',
      tide: '涨潮 · 松影当庭',
      name: '松荫老白茶',
      poem: '日头正盛时，取一撮竹匾陈茶。<br />泡得淡一点，让杯子替你遮阴。',
      pair: '配茶点：青梅蜜饯 · 盐渍渍物',
    },
    {
      clock: '17:30',
      tide: '潮满 · 暮色入窗',
      name: '岩茶肉桂',
      poem: '潮水涨到礁石最高处，<br />炭炉上老岩茶正发甜。',
      pair: '配茶点：栗子糕 · 烤海苔脆',
    },
    {
      clock: '21:00',
      tide: '退潮 · 夜炉温酒',
      name: '陈年普洱',
      poem: '夜里听涛，人声渐低。<br />一壶熟普暖到掌心，再去睡。',
      pair: '配茶点：烤红枣 · 一小杯米酒',
    },
  ];

  // ---------- Seed guest notes (fictional) ----------
  const SEED_NOTES = [
    { name: '林先生', text: '在竹影茶寮住三晚，第一次没有设闹钟。早上被潮声叫醒，真好。', from: '杭州', tilt: '-1.2deg' },
    { name: '阿禾', text: '暮色时在礁石茶亭泡了一壶岩茶，海风把热气吹散，也把心事吹散了。', from: '上海', tilt: '0.9deg' },
    { name: '小鹿与阿川', text: '孩子们在松风独栋的院子里追松果，晚上围着壁炉烤年糕，舍不得睡。', from: '宁波', tilt: '-0.6deg' },
    { name: '无名旅人', text: '房里有明信片和一只陶壶，没有人来打扰。适合自己的地方就是这样。', from: '南京', tilt: '1.1deg' },
  ];

  // ---------- State ----------
  const state = {
    updatedAt: '2026-12-29',
    notes: [],
    userNoteIds: [],
    booking: { checkIn: '2026-12-31', checkOut: '2027-01-02', guests: 2, nights: 2, roomId: null },
    activeSlide: 0,
    activeTea: 0,
  };

  // ---------- Helpers ----------
  const pad2 = (n) => String(n).padStart(2, '0');

  function parseDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const [y, m, d] = value.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
    return dt;
  }

  function formatDateShort(value) {
    const dt = parseDate(value);
    if (!dt) return value;
    const months = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊'];
    const m = dt.getUTCMonth();
    return `${months[m]}月${dt.getUTCDate()}日`;
  }

  function nightsBetween(a, b) {
    const da = parseDate(a);
    const db = parseDate(b);
    if (!da || !db) return 0;
    return Math.round((db - da) / 86400000);
  }

  function yen(n) {
    return `¥${Number(n).toLocaleString('en-US')}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Room availability for the current booking selection (illustrative rule):
  // - 4 guests => only cedar (max 4) is bookable
  // - 2 guests => all rooms
  // - stays longer than 7 nights => mist has a maintenance hold for demo realism
  function getAvailableRooms() {
    const { guests, nights } = state.booking;
    const ids = Object.keys(ROOMS);
    return ids.filter((id) => {
      const room = ROOMS[id];
      if (room.maxGuests < guests) return false;
      if (id === 'mist' && nights > 7) return false;
      return true;
    });
  }

  // ---------- Slideshow ----------
  function renderSlide() {
    const img = $('#hero-photo');
    const cap = $('#slide-caption');
    const slide = SLIDES[state.activeSlide];
    if (!img || !cap) return;
    img.src = slide.src;
    img.alt = slide.alt;
    cap.textContent = slide.caption;
    $$('.vr-dot').forEach((dot, i) => {
      const on = i === state.activeSlide;
      dot.classList.toggle('is-on', on);
      if (on) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  function setSlide(index) {
    state.activeSlide = (index + SLIDES.length) % SLIDES.length;
    renderSlide();
  }

  // ---------- Booking bar ----------
  function syncDateMins() {
    const checkIn = $('#check-in');
    const checkOut = $('#check-out');
    if (!checkIn || !checkOut) return;
    // checkout must be at least the day after check-in
    if (parseDate(checkIn.value)) {
      const next = new Date(parseDate(checkIn.value).getTime() + 86400000);
      const iso = `${next.getUTCFullYear()}-${pad2(next.getUTCMonth() + 1)}-${pad2(next.getUTCDate())}`;
      checkOut.min = iso;
    }
  }

  function validateBooking() {
    const checkIn = $('#check-in')?.value ?? '';
    const checkOut = $('#check-out')?.value ?? '';
    const guests = Number($('#guests')?.value ?? 2);
    const err = $('#booking-error');
    const nights = nightsBetween(checkIn, checkOut);

    if (!parseDate(checkIn) || !parseDate(checkOut)) {
      if (err) { err.hidden = false; err.textContent = '请选择有效的入住与离店日期。'; }
      return null;
    }
    if (nights < 1) {
      if (err) { err.hidden = false; err.textContent = '离店日期需要晚于入住日期至少 1 晚。'; }
      return null;
    }
    if (nights > MAX_NIGHTS_GUARD) {
      if (err) { err.hidden = false; err.textContent = `单次预订最多 ${MAX_NIGHTS_GUARD} 晚，谢谢体谅。`; }
      return null;
    }
    if (![2, 4].includes(guests)) {
      if (err) { err.hidden = false; err.textContent = '请选择入住人数。'; }
      return null;
    }
    if (err) { err.hidden = true; err.textContent = ''; }
    state.updatedAt = checkIn;
    state.booking = { checkIn, checkOut, guests, nights, roomId: state.booking.roomId };
    return state.booking;
  }

  function updateAvailabilityUI() {
    const { nights, guests } = state.booking;
    const available = getAvailableRooms();
    const priceEl = $('#bk-price');
    const noteEl = $('#availability-note');

    if (priceEl) {
      if (available.length === 0) {
        priceEl.innerHTML = '这段时间暂无合适房型，请调整日期或人数';
      } else {
        const minPrice = Math.min(...available.map((id) => ROOMS[id].price));
        const total = minPrice * nights;
        priceEl.innerHTML = `可订 ${available.length} 间 · <strong>${yen(total)}</strong> / ${nights} 晚起`;
      }
    }

    if (noteEl) {
      noteEl.textContent =
        available.length === 3
          ? `显示全部三间房型 · ${formatDateShort(state.booking.checkIn)} 入住 · ${nights} 晚 · ${guests} 位嘉宾`
          : available.length > 0
            ? `可选 ${available.length} 间（${available.map((id) => ROOMS[id].name).join('、')}）· ${nights} 晚 · ${guests} 位嘉宾`
            : '暂无符合人数与日期要求的房型';
    }

    $$('.room-card').forEach((card) => {
      const id = card.dataset.room;
      const ok = available.includes(id);
      card.classList.toggle('is-unavailable', !ok);
      card.hidden = !ok;
    });

    $$('[data-total]').forEach((el) => {
      const id = el.dataset.total;
      const room = ROOMS[id];
      if (room) el.textContent = `${nights} 晚合计 ${yen(room.price * nights)}`;
    });

    const dialogTotal = $('#dialog-room-total');
    if (dialogTotal && state.booking.roomId) {
      const room = ROOMS[state.booking.roomId];
      dialogTotal.textContent = `${nights} 晚合计 ${yen(room.price * nights)}`;
    }
  }

  function applyBookingFromInputs(silent = false) {
    const result = validateBooking();
    if (!result) {
      if (!silent) updateAvailabilityUI();
      return false;
    }
    updateAvailabilityUI();
    if (state.booking.roomId) syncDialogTotal();
    return true;
  }

  function syncDialogTotal() {
    const el = $('#dialog-room-total');
    if (!el || !state.booking.roomId) return;
    const room = ROOMS[state.booking.roomId];
    el.textContent = `${state.booking.nights} 晚合计 ${yen(room.price * state.booking.nights)}`;
  }

  // ---------- Room dialog ----------
  let lastFocusedBeforeDialog = null;

  function openRoomDialog(id) {
    const room = ROOMS[id];
    if (!room) return;
    state.booking.roomId = id;
    const dialog = $('#room-dialog');
    $('#dialog-room-img').src = room.img;
    $('#dialog-room-img').alt = room.alt;
    $('#dialog-room-no').textContent = room.no;
    $('#dialog-room-name').textContent = room.name;
    $('#dialog-room-desc').textContent = room.longDesc;
    $('#dialog-room-size').textContent = room.size;
    $('#dialog-room-guests').textContent = room.guests;
    $('#dialog-room-price').textContent = `${yen(room.price)} / 晚`;
    const list = $('#dialog-room-amenities');
    list.innerHTML = '';
    for (const item of room.amenities) {
      const li = document.createElement('li');
      li.textContent = item;
      list.appendChild(li);
    }
    syncDialogTotal();
    lastFocusedBeforeDialog = document.activeElement;
    dialog.showModal();
    dialog.querySelector('.dialog-close')?.focus();
  }

  function closeDialog(dialog) {
    if (dialog.open) dialog.close();
  }

  function openBookingDialog() {
    const { checkIn, checkOut, guests, nights, roomId } = state.booking;
    const room = roomId ? ROOMS[roomId] : ROOMS[getAvailableRooms()[0] ?? 'mist'];
    const dialog = $('#book-dialog');
    const summary = $('#book-summary');
    const total = room.price * nights;
    summary.textContent = `${formatDateShort(checkIn)} 入住 · ${formatDateShort(checkOut)} 离店 · ${nights} 晚 · ${guests} 位嘉宾 · ${room.name} · ${yen(total)}`;
    // reset form/receipt state
    $('#receipt').hidden = true;
    $('#book-form').hidden = false;
    $('#book-form').reset();
    dialog.showModal();
    $('#book-name').focus();
  }

  // ---------- Tea tabs ----------
  function renderTea(index) {
    const tea = TEAS[index];
    if (!tea) return;
    state.activeTea = index;
    $('#tea-clock').textContent = tea.clock;
    $('#tea-tide').textContent = tea.tide;
    $('#tea-name').textContent = tea.name;
    $('#tea-poem').innerHTML = tea.poem; // hardcoded trusted copy
    $('#tea-pair').textContent = tea.pair;
    $$('[role="tab"][data-tea]').forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
    $('#tea-panel').setAttribute('aria-labelledby', `tea-tab-${index}`);
  }

  // ---------- Guest notes ----------
  function loadStoredNotes() {
    try {
      const raw = localStorage.getItem(STORAGE_NOTES);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((n) => n && typeof n.text === 'string' && typeof n.name === 'string')
        .slice(0, 6)
        .map((n) => ({
          id: String(n.id || `u-${Math.random().toString(36).slice(2, 8)}`),
          name: n.name.slice(0, 12),
          text: n.text.slice(0, 90),
          from: '你的手帖',
          tilt: typeof n.tilt === 'string' ? n.tilt : '0.6deg',
          mine: true,
        }));
    } catch {
      return [];
    }
  }

  function persistNotes() {
    try {
      const mine = state.notes.filter((n) => n.mine).map(({ id, name, text, tilt }) => ({ id, name, text, tilt }));
      localStorage.setItem(STORAGE_NOTES, JSON.stringify(mine));
    } catch {
      // Storage unavailable: continue in memory only.
    }
  }

  function renderNotes() {
    const wall = $('#notes-wall');
    if (!wall) return;
    wall.innerHTML = '';
    for (const note of state.notes) {
      const card = document.createElement('article');
      card.className = `note-card${note.mine ? ' is-mine' : ''}`;
      if (note.id === state.booking.roomId) card.classList.add('is-selected');
      card.style.setProperty('--tilt', note.tilt || '0deg');
      const quote = document.createElement('p');
      quote.className = 'note-quote';
      quote.textContent = `“${note.text}”`;
      const sig = document.createElement('p');
      sig.className = 'note-sig';
      const who = document.createElement('span');
      who.textContent = `— ${note.name}`;
      const from = document.createElement('b');
      from.textContent = note.from;
      sig.append(who, from);
      card.append(quote, sig);
      wall.appendChild(card);
    }
    const clearBtn = $('#note-clear');
    if (clearBtn) clearBtn.hidden = state.notes.filter((n) => n.mine).length === 0;
  }

  function seedNotes() {
    state.notes = [
      ...SEED_NOTES.map((n, i) => ({ ...n, id: `seed-${i}`, mine: false })),
      ...loadStoredNotes(),
    ];
  }

  // ---------- Mobile nav ----------
  function setupMobileNav() {
    const toggle = $('#menu-toggle');
    const nav = $('#site-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---------- Event bindings ----------
  function bindEvents() {
    // Slideshow controls
    $('#slide-prev')?.addEventListener('click', () => setSlide(state.activeSlide - 1));
    $('#slide-next')?.addEventListener('click', () => setSlide(state.activeSlide + 1));
    $$('.vr-dot').forEach((dot) => {
      dot.addEventListener('click', () => setSlide(Number(dot.dataset.slide)));
    });
    const frame = $('.img-frame');
    if (frame) {
      frame.tabIndex = 0;
      frame.setAttribute('role', 'group');
      frame.setAttribute('aria-label', '主视觉轮播，可用左右方向键切换');
      frame.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); setSlide(state.activeSlide - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); setSlide(state.activeSlide + 1); }
      });
    }

    // Booking form
    const bookingForm = $('#booking');
    const checkIn = $('#check-in');
    const checkOut = $('#check-out');
    const guests = $('#guests');
    if (checkIn) {
      checkIn.addEventListener('change', () => {
        syncDateMins();
        // if checkout no longer after checkin, bump checkout to checkin + 1 day
        if (nightsBetween(checkIn.value, checkOut.value) < 1 && parseDate(checkIn.value)) {
          const next = new Date(parseDate(checkIn.value).getTime() + 86400000);
          checkOut.value = `${next.getUTCFullYear()}-${pad2(next.getUTCMonth() + 1)}-${pad2(next.getUTCDate())}`;
        }
        applyBookingFromInputs(true);
      });
    }
    checkOut?.addEventListener('change', () => applyBookingFromInputs(true));
    guests?.addEventListener('change', () => applyBookingFromInputs(true));
    bookingForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = applyBookingFromInputs(false);
      if (!ok) {
        $('#booking-error')?.focus?.();
        return;
      }
      const available = getAvailableRooms();
      if (available.length === 0) return;
      if (!state.booking.roomId || !available.includes(state.booking.roomId)) {
        state.booking.roomId = available[0];
      }
      $('#rooms').scrollIntoView({ behavior: 'smooth', block: 'start' });
      const firstVisible = available[0];
      $('#availability-note').textContent =
        `已按 ${formatDateShort(state.booking.checkIn)}–${formatDateShort(state.booking.checkOut)} · ${state.booking.nights} 晚 · ${state.booking.guests} 位筛选：可选 ${available.length} 间`;
      $$('.room-card').forEach((card) => card.classList.remove('is-pulse'));
      const target = $(`.room-card[data-room="${firstVisible}"]`);
      target?.classList.add('is-pulse');
      setTimeout(() => target?.classList.remove('is-pulse'), 1400);
    });

    // Room detail buttons
    $$('[data-open-room]').forEach((btn) => {
      btn.addEventListener('click', () => openRoomDialog(btn.dataset.openRoom));
    });

    // Dialogs close interactions
    $$('.dialog').forEach((dialog) => {
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) closeDialog(dialog);
      });
      dialog.addEventListener('close', () => {
        if (lastFocusedBeforeDialog && typeof lastFocusedBeforeDialog.focus === 'function') {
          lastFocusedBeforeDialog.focus();
        }
      });
    });
    $$('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => closeDialog(btn.closest('dialog')));
    });

    // Select room from room dialog -> booking dialog
    $('#dialog-select-room')?.addEventListener('click', () => {
      const roomDialog = $('#room-dialog');
      closeDialog(roomDialog);
      openBookingDialog();
    });

    // Booking dialog form -> local receipt
    $('#book-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = $('#book-name');
      const contactInput = $('#book-contact');
      if (!nameInput.value.trim() || !contactInput.value.trim()) {
        nameInput.reportValidity?.();
        contactInput.reportValidity?.();
        return;
      }
      const { checkIn, checkOut, guests, nights, roomId } = state.booking;
      const room = ROOMS[roomId] ?? ROOMS.mist;
      const total = room.price * nights;
      const seed = `${checkIn}${checkOut}${roomId}`.replace(/\D/g, '');
      const code = `SF-${checkIn.replace(/-/g, '')}-${seed.slice(-4)}`;

      $('#receipt-title').textContent = `谢谢，${nameInput.value.trim()}。山海已为你留灯。`;
      const list = $('#receipt-list');
      list.innerHTML = '';
      const rows = [
        ['房型', room.name],
        ['入住', `${checkIn} · 14:00 后`],
        ['离店', `${checkOut} · 11:00 前`],
        ['时长', `${nights} 晚 · ${guests} 位`],
        ['合计', `${yen(total)}（到店支付 · 演示）`],
      ];
      for (const [k, v] of rows) {
        const wrap = document.createElement('div');
        const dt = document.createElement('dt');
        dt.textContent = k;
        const dd = document.createElement('dd');
        dd.textContent = v;
        wrap.append(dt, dd);
        list.appendChild(wrap);
      }
      $('#receipt-code').textContent = `回执编号 · ${code}`;
      $('#book-form').hidden = true;
      const receipt = $('#receipt');
      receipt.hidden = false;
      receipt.focus();
    });

    // Tea tabs: click + roving keyboard arrows
    const tabs = $$('[role="tab"][data-tea]');
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => renderTea(i));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
        e.preventDefault();
        let next = i;
        if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = tabs.length - 1;
        renderTea(next);
        tabs[next].focus();
      });
    });

    // Guest note form
    const noteText = $('#note-text');
    const noteCount = $('#note-count');
    const noteStatus = $('#note-status');
    noteText?.addEventListener('input', () => {
      if (noteCount) noteCount.textContent = `${noteText.value.length} / 90`;
    });
    $('#note-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = ($('#note-name').value.trim() || '无名旅人').slice(0, 12);
      const text = noteText.value.trim().slice(0, 90);
      if (!text) {
        noteText.focus();
        return;
      }
      const id = `u-${Date.now().toString(36)}`;
      const tilt = `${(Math.random() * 2 - 1).toFixed(1)}deg`;
      state.notes.unshift({ id, name, text, from: '你的手帖', tilt, mine: true });
      // keep only 2 of the user's notes to keep wall tidy
      const mine = state.notes.filter((n) => n.mine);
      if (mine.length > 2) {
        const oldest = mine[mine.length - 1];
        state.notes = state.notes.filter((n) => n.id !== oldest.id);
      }
      persistNotes();
      renderNotes();
      noteText.value = '';
      if (noteCount) noteCount.textContent = '0 / 90';
      if (noteStatus) noteStatus.textContent = '已贴上手帖 · 保存在本机浏览器';
      setTimeout(() => { if (noteStatus) noteStatus.textContent = ''; }, 3200);
    });
    $('#note-clear')?.addEventListener('click', () => {
      state.notes = state.notes.filter((n) => !n.mine);
      persistNotes();
      renderNotes();
      if (noteStatus) noteStatus.textContent = '已撕下你的手帖';
      setTimeout(() => { if (noteStatus) noteStatus.textContent = ''; }, 2400);
    });
  }

  // ---------- Boot ----------
  function init() {
    seedNotes();
    renderNotes();
    renderSlide();
    renderTea(0);
    syncDateMins();
    setupMobileNav();
    bindEvents();
    // initial booking state derived from default inputs
    applyBookingFromInputs(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
