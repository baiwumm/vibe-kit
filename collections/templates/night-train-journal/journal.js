const storageKey = 'night-train-journal:stop:v1';
const route = document.querySelector('#route');
const stops = [...route.querySelectorAll('a')];
const articles = stops.map(stop => document.querySelector(stop.hash));
const pass = document.querySelector('#pass');
const board = document.querySelector('.board');
const previous = document.querySelector('.previous');
const next = document.querySelector('.next');
const number = index => String(index + 1).padStart(2, '0');
const station = index => stops[index].querySelector('span').textContent;
const findStop = hash => stops.findIndex(stop => stop.hash === hash);

function storageUnavailable() {
  pass.querySelector('#memory').textContent = '本次阅读仍可换站，关闭页面后车票不会保留。';
}

let saved = -1;
try {
  saved = findStop(localStorage.getItem(storageKey));
} catch {
  storageUnavailable();
}

function select(index, remember) {
  const current = stops[index];
  stops.forEach((stop, i) => {
    articles[i].hidden = i !== index;
    if (i === index) stop.setAttribute('aria-current', 'step');
    else stop.removeAttribute('aria-current');
  });

  const last = index === stops.length - 1;
  previous.href = index ? stops[index - 1].hash : '#cover';
  previous.querySelector('span').textContent = index ? `上一站 · ${station(index - 1)}` : '本期封面';
  next.href = last ? '#cover' : stops[index + 1].hash;
  next.querySelector('span').textContent = last ? '旅程结束 · 回封面' : `下一站 · ${station(index + 1)}`;
  const position = `${number(index)} / ${number(stops.length - 1)}`;
  document.querySelector('.folio').textContent = position;
  pass.querySelector('#station').textContent = station(index);
  pass.querySelector('#clock').textContent = current.querySelector('time').textContent;
  pass.querySelector('#number').textContent = position;

  if (remember && index !== saved) {
    saved = index;
    try {
      localStorage.setItem(storageKey, current.hash);
    } catch {
      storageUnavailable();
    }
  }
  if (saved >= 0) board.querySelector('span').textContent = '继续阅读';
}

function readStop(index, focusTitle) {
  select(index, true);
  const target = focusTitle ? articles[index].querySelector('h2') : stops[index];
  target.focus({ preventScroll: true });
  route.scrollIntoView();
}

// Preserve ordinary links (including open-in-new-tab) and browser history.
for (const link of [...stops, previous, next, board, pass.querySelector('.continue'), document.querySelector('.contents a[href="#route"]')]) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.hash === '#cover') return;
    event.preventDefault();
    if (pass.open) pass.close();
    const index = link.hash === '#route' ? Math.max(0, saved) : findStop(link.hash);
    const hash = stops[index].hash;
    if (hash !== location.hash) history.pushState(null, '', hash);
    readStop(index, !route.contains(link));
  });
}

function restore() {
  const index = findStop(location.hash);
  if (index < 0) select(Math.max(0, saved), false);
  else select(index, true);
}
restore();
window.addEventListener('hashchange', restore);

route.addEventListener('keydown', event => {
  const index = stops.indexOf(event.target);
  if (index < 0 || event.altKey || event.ctrlKey || event.metaKey) return;
  const destinations = {
    ArrowLeft: Math.max(0, index - 1),
    ArrowRight: Math.min(stops.length - 1, index + 1),
    Home: 0,
    End: stops.length - 1,
  };
  if (!Object.hasOwn(destinations, event.key)) return;
  event.preventDefault();
  stops[destinations[event.key]].focus();
});

for (const button of document.querySelectorAll('[data-open]')) {
  const dialog = document.getElementById(button.dataset.open);
  button.addEventListener('click', () => dialog.showModal());
}
