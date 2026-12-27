'use strict';

// The order of the films is also the screen number, starting at one.
const films = [
  {
    name: 'Solar Drift', art: 'orbit', genre: 'Sci-Fi', minutes: 118, start: 14 * 60,
    plot: 'An astronaut wakes up on the wrong side of the sun. The only voice on the radio is her own, calling from three days ahead.',
  },
  {
    name: 'Blue Hour', art: 'blue', genre: 'Mystery', minutes: 104, start: 14 * 60 + 30,
    plot: 'A photographer finds the same stranger in every picture she takes after dusk. A neon sign leads her to a hotel that closed in 1968.',
  },
  {
    name: 'Citrus Club', art: 'citrus', genre: 'Animation', minutes: 92, start: 13 * 60 + 15,
    plot: 'Pip, a retired alley cat, has one summer to save the neighborhood juice bar. His first hire is a mouse with a head for business.',
  },
  {
    name: 'Velvet Motel', art: 'velvet', genre: 'Drama', minutes: 109, start: 15 * 60,
    plot: 'Two sisters take their father’s pink coupe on one last drive. At a motel in the desert, a clerk hands them a key with their names on it.',
  },
];
const weekdays = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
const offsets = [0, -30, 15, 60, 30, 45, -15];
const rows = 'ABCDEFG';
const columns = 8;
const capacity = rows.length * columns;
const price = 12;
const limit = 6;
const storageKey = 'night-reel:summer-2027:v1';
const sandboxPreview = window.origin === 'null' && window.self !== window.top;
const byId = id => document.getElementById(id);
const dateLabel = day => `${weekdays[day]}, Jun ${18 + day}`;
const seatLabel = seat => `${rows[Math.floor(seat / columns)]}${seat % columns + 1}`;
const seatNames = seats => seats.map(seatLabel).join(', ');
const screening = (film, day, slot) => {
  const minutes = films[film].start + offsets[day] + slot * 180;
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
};

const booking = byId('booking');
const programme = byId('programme');
const wallet = byId('wallet');
const selected = new Set();
let currentDay = 2;
let currentFilm = 0;
let currentSlot = 0;
let persistent = true;
let tickets = readTickets();

function readTickets() {
  try {
    const records = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(records)) return [];
    return records.filter(ticket => ticket && Number.isInteger(ticket.film) && films[ticket.film]
      && Number.isInteger(ticket.day) && weekdays[ticket.day]
      && Number.isInteger(ticket.slot) && ticket.slot >= 0 && ticket.slot < 3
      && Array.isArray(ticket.seats) && ticket.seats.length > 0 && ticket.seats.length <= limit
      && ticket.seats.every(seat => Number.isInteger(seat) && seat >= 0 && seat < capacity));
  } catch {
    // The gallery's sandbox and private browsing can disable origin storage.
    persistent = false;
    return [];
  }
}

function show(dialog) {
  document.querySelector('dialog[open]')?.close();
  dialog.showModal();
  dialog.scrollTop = 0;
}

for (const dialog of document.querySelectorAll('dialog')) {
  for (const button of dialog.querySelectorAll('.dismiss')) {
    button.addEventListener('click', () => dialog.close());
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

function timeButtons(container, choose) {
  for (let slot = 0; slot < 3; slot++) {
    const button = document.createElement('button');
    button.addEventListener('click', () => choose(slot));
    container.append(button);
  }
}

const cards = films.map((film, index) => {
  const card = byId('film').content.firstElementChild.cloneNode(true);
  card.querySelector('.poster').src = `./${film.art}.webp`;
  card.querySelector('.film-name span').textContent = film.name;
  card.querySelector('.film').addEventListener('click', () => openBooking(index, 0));
  card.querySelector('.details span:first-child').textContent = film.genre;
  card.querySelector('.details span:last-child').textContent = `${film.minutes} min`;
  const times = card.querySelector('.times');
  times.setAttribute('aria-label', `${film.name} showtimes`);
  timeButtons(times, slot => openBooking(index, slot));
  byId('films').append(card);
  return card;
});

const dates = weekdays.map((weekday, day) => {
  const button = document.createElement('button');
  button.textContent = `${weekday}\nJun ${18 + day}`;
  button.setAttribute('aria-label', dateLabel(day));
  button.addEventListener('click', () => setDay(day));
  byId('dates').append(button);
  for (const id of ['day', 'book-day']) byId(id).add(new Option(`${dateLabel(day)}, 2027`, day));
  return button;
});

function setDay(day) {
  currentDay = day;
  const first = Math.max(0, Math.min(day - 2, weekdays.length - 5));
  dates.forEach((button, index) => {
    button.hidden = index < first || index >= first + 5;
    button.setAttribute('aria-pressed', index === day);
  });
  byId('prev').disabled = day === 0;
  byId('next').disabled = day === weekdays.length - 1;
  byId('day').value = day;
  byId('book-day').value = day;
  cards.forEach((card, film) => {
    card.querySelectorAll('.times button').forEach((button, slot) => {
      const time = screening(film, day, slot);
      button.textContent = time;
      button.setAttribute('aria-label', `${films[film].name}, ${dateLabel(day)} at ${time}`);
    });
  });
}

function showSchedule() {
  const shows = films.flatMap((film, index) => [0, 1, 2].map(slot => ({
    ...film, index, slot, time: screening(index, currentDay, slot),
  })));
  shows.sort((a, b) => a.time.localeCompare(b.time));
  const list = byId('list');
  list.replaceChildren();
  for (const film of shows) {
    const button = document.createElement('button');
    button.className = 'listing';
    button.innerHTML = `<img alt="" src="./${film.art}.webp" width="42" height="59">
      <strong>${film.name}<small>Screen ${film.index + 1} · ${film.minutes} min</small></strong>
      <time>${film.time}</time>`;
    button.addEventListener('click', () => openBooking(film.index, film.slot));
    list.append(button);
  }
}

byId('prev').addEventListener('click', () => setDay(currentDay - 1));
byId('next').addEventListener('click', () => setDay(currentDay + 1));
byId('about-link').addEventListener('click', () => show(byId('cinema')));
byId('schedule-link').addEventListener('click', () => {
  showSchedule();
  show(programme);
});
byId('day').addEventListener('change', event => {
  setDay(Number(event.target.value));
  showSchedule();
});
setDay(currentDay);

function openBooking(index, slot) {
  currentFilm = index;
  selected.clear();
  const film = films[index];
  byId('name').textContent = film.name;
  byId('plot').textContent = film.plot;
  byId('small-poster').src = `./${film.art}.webp`;
  byId('facts').textContent = `${film.genre} · ${film.minutes} min · $${price} per seat`;
  byId('screen').textContent = `Screen ${index + 1}`;
  switchShow(slot);
  show(booking);
}

function occupiedSeats() {
  // Each screening starts with the same small set of fictional reservations on every visit.
  const occupied = new Set();
  const seed = currentFilm * 23 + currentDay * 13 + currentSlot * 7;
  for (let seat = 0; seat < capacity; seat++) {
    if ((seed + seat * 17 + Math.floor(seat / 4) * 31) % 53 < 12) occupied.add(seat);
  }
  for (const ticket of tickets) {
    if (ticket.film === currentFilm && ticket.day === currentDay && ticket.slot === currentSlot) {
      for (const seat of ticket.seats) occupied.add(seat);
    }
  }
  return occupied;
}

const seatButtons = [];
const map = byId('seats');
for (let seat = 0; seat < capacity; seat++) {
  const button = document.createElement('button');
  const col = seat % columns;
  const row = Math.floor(seat / columns);
  button.style.gridColumn = col + (col < columns / 2 ? 2 : 3);
  button.style.gridRow = row + 1;
  button.dataset.seat = seat;
  button.addEventListener('click', () => toggleSeat(seat));
  button.addEventListener('focus', () => {
    for (const other of seatButtons) other.tabIndex = other === button ? 0 : -1;
  });
  seatButtons.push(button);
  map.append(button);
  if (col === 0 || col === columns - 1) {
    const label = document.createElement('span');
    label.setAttribute('aria-hidden', 'true');
    label.textContent = rows[row];
    label.style.gridRow = row + 1;
    label.style.gridColumn = col === 0 ? 1 : -2;
    map.append(label);
  }
}

map.addEventListener('keydown', event => {
  const step = { ArrowUp: -columns, ArrowDown: columns, ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!step) return;
  event.preventDefault();
  const from = Number(event.target.dataset.seat);
  for (let to = from + step; to >= 0 && to < capacity; to += step) {
    if (Math.abs(step) === 1 && Math.floor(from / columns) !== Math.floor(to / columns)) break;
    if (!seatButtons[to].disabled) {
      seatButtons[to].focus();
      break;
    }
  }
});

function switchShow(slot) {
  const reset = selected.size > 0;
  currentSlot = slot;
  selected.clear();
  byId('showtimes').querySelectorAll('button').forEach((button, index) => {
    button.textContent = screening(currentFilm, currentDay, index);
    button.setAttribute('aria-pressed', index === slot);
  });
  const occupied = occupiedSeats();
  const first = seatButtons.findIndex((_, seat) => !occupied.has(seat));
  seatButtons.forEach((button, seat) => {
    const taken = occupied.has(seat);
    button.disabled = taken;
    button.tabIndex = seat === first ? 0 : -1;
    button.textContent = taken ? '' : seat % columns + 1;
    button.setAttribute('aria-label', `Seat ${seatLabel(seat)}${taken ? ', taken' : ''}`);
    button.setAttribute('aria-pressed', 'false');
  });
  updateTotal();
  if (reset) byId('notice').textContent = 'Screening changed. Please choose seats again.';
  if (first < 0) byId('notice').textContent = 'Sold out. Try a different date or time.';
}

function toggleSeat(seat) {
  if (selected.has(seat)) selected.delete(seat);
  else if (selected.size < limit) selected.add(seat);
  else {
    byId('notice').textContent = `Only ${limit} seats per ticket. Deselect a seat first.`;
    return;
  }
  seatButtons[seat].setAttribute('aria-pressed', selected.has(seat));
  updateTotal();
}

function orderedSeats() {
  return [...selected].sort((a, b) => a - b);
}

function updateTotal() {
  const count = selected.size;
  byId('notice').textContent = `Select up to ${limit} seats · Demo only`;
  byId('total').textContent = `${count} seat${count === 1 ? '' : 's'} · $${price * count}`;
  byId('selected').textContent = count ? seatNames(orderedSeats()) : 'No seats selected';
  byId('issue').disabled = count === 0;
}

timeButtons(byId('showtimes'), slot => {
  if (slot !== currentSlot) switchShow(slot);
});
byId('book-day').addEventListener('change', event => {
  setDay(Number(event.target.value));
  switchShow(currentSlot);
});

// Render just the ticket on view, not a separate bitmap for every stored entry.
function printStub(ticket) {
  const { film, day, slot, seats } = ticket;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 520;
  const ctx = canvas.getContext('2d');
  const ink = '#221c18';
  const paper = '#fff4d8';
  const red = '#ee4e2d';
  const type = (text, font, x, y, width) => {
    ctx.font = font;
    ctx.fillText(text, x, y, width);
  };
  const circle = (x, y, radius) => {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  };
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.roundRect(0, 0, 1200, 520, 30);
  ctx.fill();
  ctx.fillStyle = paper;
  ctx.beginPath();
  ctx.roundRect(6, 6, 1188, 508, 24);
  ctx.fill();
  ctx.fillStyle = red;
  ctx.beginPath();
  ctx.roundRect(1040, 6, 154, 508, [0, 24, 24, 0]);
  ctx.fill();
  ctx.fillStyle = ink;
  ctx.fillRect(34, 34, 324, 452);
  const poster = cards[film].querySelector('.poster');
  // File URLs and opaque origins can taint a canvas. Use a drawn reel there instead.
  if (window.origin !== 'null' && location.protocol !== 'file:' && poster.complete && poster.naturalWidth) {
    ctx.drawImage(poster, 38, 38, 316, 444);
  } else {
    ctx.fillStyle = ['#fd7b3e', '#69c6d4', '#ffd052', '#ff79a4'][film];
    ctx.fillRect(38, 38, 316, 444);
    ctx.fillStyle = ink;
    circle(196, 260, 130);
    ctx.fillStyle = paper;
    circle(196, 260, 15);
    for (let i = 0; i < 5; i++) {
      const angle = i * 2 * Math.PI / 5;
      circle(196 + 78 * Math.sin(angle), 260 - 78 * Math.cos(angle), 33);
    }
  }
  ctx.fillStyle = ink;
  type('NIGHT REEL CINEMA    ★    SUMMER WEEK', 'bold 26px Arial', 398, 74, 599);
  ctx.fillRect(398, 98, 600, 4);
  type(films[film].name, 'bold 92px Georgia, serif', 394, 203, 604);
  type(`${dateLabel(day)}, 2027`, 'bold 39px Arial', 398, 275, 372);
  type(screening(film, day, slot), 'bold 50px Arial', 835, 275, 160);
  ctx.fillRect(398, 309, 600, 4);
  type('SCREEN', 'bold 24px Arial', 398, 358, 119);
  type('SEATS', 'bold 24px Arial', 563, 358, 111);
  type(String(film + 1).padStart(2, '0'), 'bold 48px Arial', 398, 415, 110);
  type(seatNames(seats), 'bold 48px Arial', 563, 415, 430);
  type(`SOUVENIR ONLY    /    NOT VALID FOR ENTRY    /    $${price * seats.length}`, 'bold 22px Arial', 398, 480, 598);
  for (let y = 15; y < 506; y += 24) ctx.fillRect(1037, y, 6, 13);
  for (const y of [0, 520]) {
    circle(1040, y, 32);
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    circle(1040, y, 26);
    ctx.restore();
  }
  ctx.translate(1118, 260);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  type(`★  ADMIT ${seats.length}  ★`, 'bold 55px Georgia, serif', 0, 17, 455);
  return canvas.toDataURL('image/png');
}

let ticketIndex = 0;
function displayTicket(index) {
  const ticket = tickets[index];
  const film = films[ticket.film];
  const time = screening(ticket.film, ticket.day, ticket.slot);
  const png = printStub(ticket);
  ticketIndex = index;
  const stub = byId('stub');
  stub.src = png;
  stub.alt = `${film.name}, ${dateLabel(ticket.day)}, 2027 at ${time}, screen ${ticket.film + 1}, seats ${seatNames(ticket.seats)}, $${ticket.seats.length * price}. Souvenir only.`;
  const link = byId('save');
  link.href = png;
  link.download = `night-reel-${film.art}-jun-${18 + ticket.day}-${time.replace(':', '')}-${seatLabel(ticket.seats[0])}.png`;
  byId('ticket-number').textContent = `Ticket ${index + 1} of ${tickets.length}`;
  byId('newer').disabled = index === 0;
  byId('older').disabled = index === tickets.length - 1;
}

function openWallet() {
  const empty = tickets.length === 0;
  byId('empty').hidden = !empty;
  byId('collection').hidden = empty;
  byId('save').hidden = sandboxPreview;
  byId('ticket-nav').hidden = tickets.length < 2;
  if (!empty) displayTicket(0);
  byId('storage-note').textContent = empty ? 'Choose a movie and a seat to start your collection.'
    : sandboxPreview ? 'Open the full demo to create and download tickets outside the gallery preview.'
    : persistent ? 'Souvenir tickets are saved in this browser only.'
      : 'Storage unavailable. Save your ticket before leaving this page.';
  show(wallet);
}

byId('issue').addEventListener('click', () => {
  if (!selected.size) return;
  if (persistent) {
    // Another tab may have issued a ticket since this seat map was opened.
    tickets = readTickets();
    const taken = occupiedSeats();
    if ([...selected].some(seat => taken.has(seat))) {
      switchShow(currentSlot);
      byId('notice').textContent = 'Seats changed in another tab. Please choose again.';
      return;
    }
  }
  tickets.unshift({ film: currentFilm, day: currentDay, slot: currentSlot, seats: orderedSeats() });
  if (persistent) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tickets));
    } catch {
      persistent = false;
    }
  }
  openWallet();
});
byId('wallet-link').addEventListener('click', openWallet);
byId('newer').addEventListener('click', () => displayTicket(ticketIndex - 1));
byId('older').addEventListener('click', () => displayTicket(ticketIndex + 1));
