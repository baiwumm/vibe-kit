const zone = document.querySelector('#magneticZone');
const button = document.querySelector('#magneticButton');
const label = button.querySelector('.button-label');
const status = document.querySelector('#status');
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;
let scale = 1;
let targetScale = 1;
let frame = 0;
let confirmed = false;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function render() {
  currentX += (targetX - currentX) * 0.16;
  currentY += (targetY - currentY) * 0.16;
  scale += (targetScale - scale) * 0.22;

  button.style.setProperty('--x', `${currentX.toFixed(2)}px`);
  button.style.setProperty('--y', `${currentY.toFixed(2)}px`);
  button.style.setProperty('--scale', scale.toFixed(3));

  const moving =
    Math.abs(targetX - currentX) > 0.05 ||
    Math.abs(targetY - currentY) > 0.05 ||
    Math.abs(targetScale - scale) > 0.002;

  frame = moving ? window.requestAnimationFrame(render) : 0;
}

function requestRender() {
  if (!frame) frame = window.requestAnimationFrame(render);
}

function moveButton(event) {
  if (motionQuery.matches || event.pointerType === 'touch') return;

  const bounds = zone.getBoundingClientRect();
  const pointerX = event.clientX - bounds.left;
  const pointerY = event.clientY - bounds.top;
  const centerX = bounds.width / 2;
  const centerY = bounds.height / 2;

  targetX = clamp((pointerX - centerX) * 0.16, -34, 34);
  targetY = clamp((pointerY - centerY) * 0.16, -24, 24);

  const buttonBounds = button.getBoundingClientRect();
  const sheenX = clamp(((event.clientX - buttonBounds.left) / buttonBounds.width) * 100, 0, 100);
  const sheenY = clamp(((event.clientY - buttonBounds.top) / buttonBounds.height) * 100, 0, 100);
  button.style.setProperty('--sheen-x', `${sheenX}%`);
  button.style.setProperty('--sheen-y', `${sheenY}%`);
  requestRender();
}

function resetButton() {
  targetX = 0;
  targetY = 0;
  requestRender();
}

zone.addEventListener('pointermove', moveButton);
zone.addEventListener('pointerleave', resetButton);

button.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'touch') return;
  targetScale = 0.96;
  requestRender();
});

window.addEventListener('pointerup', () => {
  targetScale = 1;
  requestRender();
});

button.addEventListener('blur', resetButton);

button.addEventListener('click', () => {
  confirmed = !confirmed;
  button.classList.toggle('is-confirmed', confirmed);
  label.textContent = confirmed ? "You're on the list" : 'Get your pass';
  status.textContent = confirmed
    ? 'Pass reserved. See you under the lights.'
    : 'Ready when you are.';
});

motionQuery.addEventListener('change', () => {
  targetX = 0;
  targetY = 0;
  targetScale = 1;
  requestRender();
});
