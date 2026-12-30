(() => {
  "use strict";

  const stage = document.getElementById("spotlight-stage");
  const replayButton = document.getElementById("replay-button");
  const status = document.getElementById("stage-status");
  const coordinates = document.querySelector(".stage__coordinates");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!stage || !replayButton || !status || !coordinates) {
    return;
  }

  const state = {
    x: 0.68,
    y: 0.44,
    targetX: 0.68,
    targetY: 0.44,
    parallaxX: 0,
    parallaxY: 0,
    targetParallaxX: 0,
    targetParallaxY: 0,
    radius: 230,
    mode: "idle",
    frame: 0,
    lastFrame: 0,
    replayFrame: 0,
  };

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function announce(message) {
    status.textContent = message;
  }

  function updateCoordinates() {
    const x = String(Math.round(state.x * 100)).padStart(3, "0");
    const y = String(Math.round(state.y * 100)).padStart(3, "0");
    coordinates.innerHTML = `X ${x} <span>/</span> Y ${y}`;
  }

  function paint() {
    stage.style.setProperty("--spot-x", `${(state.x * 100).toFixed(3)}%`);
    stage.style.setProperty("--spot-y", `${(state.y * 100).toFixed(3)}%`);
    stage.style.setProperty("--spot-radius", `${state.radius.toFixed(1)}px`);
    stage.style.setProperty("--base-x", `${(state.parallaxX * -8).toFixed(2)}px`);
    stage.style.setProperty("--base-y", `${(state.parallaxY * -6).toFixed(2)}px`);
    stage.style.setProperty("--color-x", `${(state.parallaxX * 8).toFixed(2)}px`);
    stage.style.setProperty("--color-y", `${(state.parallaxY * 6).toFixed(2)}px`);
    updateCoordinates();
  }

  function tick(now) {
    state.frame = 0;
    const delta = state.lastFrame ? Math.min(now - state.lastFrame, 80) : 16.67;
    state.lastFrame = now;
    const ease = reducedMotionQuery.matches ? 1 : 1 - Math.pow(0.82, delta / 16.67);
    state.x += (state.targetX - state.x) * ease;
    state.y += (state.targetY - state.y) * ease;
    state.parallaxX += (state.targetParallaxX - state.parallaxX) * ease;
    state.parallaxY += (state.targetParallaxY - state.parallaxY) * ease;
    paint();

    const moving =
      Math.abs(state.targetX - state.x) > 0.0004 ||
      Math.abs(state.targetY - state.y) > 0.0004 ||
      Math.abs(state.targetParallaxX - state.parallaxX) > 0.001 ||
      Math.abs(state.targetParallaxY - state.parallaxY) > 0.001;

    if (moving) {
      state.frame = window.requestAnimationFrame(tick);
    } else {
      state.lastFrame = 0;
    }
  }

  function requestTick() {
    if (!state.frame) {
      state.frame = window.requestAnimationFrame(tick);
    }
  }

  function setActive(active) {
    stage.classList.toggle("is-active", active);
  }

  function updateRadius() {
    const rect = stage.getBoundingClientRect();
    state.radius = clamp(Math.min(rect.width, rect.height) * 0.37, 130, 285);
    paint();
  }

  function setPointer(event) {
    const rect = stage.getBoundingClientRect();
    state.targetX = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    state.targetY = clamp((event.clientY - rect.top) / rect.height, 0, 1);
    state.targetParallaxX = (state.targetX - 0.5) * 2;
    state.targetParallaxY = (state.targetY - 0.5) * 2;
    requestTick();
  }

  function cancelReplay() {
    if (state.replayFrame) {
      window.cancelAnimationFrame(state.replayFrame);
      state.replayFrame = 0;
    }
  }

  function takePointerControl() {
    cancelReplay();
    state.mode = "pointer";
    stage.classList.remove("is-keyboard");
    setActive(true);
  }

  stage.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && !reducedMotionQuery.matches) {
      takePointerControl();
      setPointer(event);
    }
  });

  stage.addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse" && !reducedMotionQuery.matches) {
      takePointerControl();
      setPointer(event);
    }
  });

  stage.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse" || state.mode === "keyboard" || state.mode === "replay") {
      return;
    }
    state.mode = "idle";
    state.targetParallaxX = 0;
    state.targetParallaxY = 0;
    setActive(false);
    requestTick();
  });

  stage.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" || reducedMotionQuery.matches) {
      return;
    }
    event.preventDefault();
    stage.focus({ preventScroll: true });
    takePointerControl();
    setPointer(event);
    announce("Touch reveal active. Tap another point to move the light.");
  });

  stage.addEventListener("focus", () => {
    if (!stage.matches(":focus-visible") || reducedMotionQuery.matches) {
      return;
    }
    cancelReplay();
    state.mode = "keyboard";
    stage.classList.add("is-keyboard");
    setActive(true);
    announce("Keyboard light active. Use the arrow keys to move it, or Enter to replay.");
  });

  stage.addEventListener("blur", () => {
    if (state.mode !== "keyboard") {
      return;
    }
    state.mode = "idle";
    stage.classList.remove("is-keyboard");
    setActive(false);
  });

  stage.addEventListener("keydown", (event) => {
    if (reducedMotionQuery.matches) {
      return;
    }

    const step = event.shiftKey ? 0.14 : 0.065;
    let handled = true;

    switch (event.key) {
      case "ArrowLeft":
        state.targetX = clamp(state.targetX - step, 0, 1);
        break;
      case "ArrowRight":
        state.targetX = clamp(state.targetX + step, 0, 1);
        break;
      case "ArrowUp":
        state.targetY = clamp(state.targetY - step, 0, 1);
        break;
      case "ArrowDown":
        state.targetY = clamp(state.targetY + step, 0, 1);
        break;
      case "Home":
        state.targetX = 0.5;
        state.targetY = 0.5;
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        replay();
        return;
      case "Escape":
        event.preventDefault();
        state.mode = "idle";
        stage.classList.remove("is-keyboard");
        setActive(false);
        stage.blur();
        announce("Spotlight hidden.");
        return;
      default:
        handled = false;
    }

    if (!handled) {
      return;
    }

    event.preventDefault();
    cancelReplay();
    state.mode = "keyboard";
    stage.classList.add("is-keyboard");
    setActive(true);
    state.targetParallaxX = (state.targetX - 0.5) * 1.2;
    state.targetParallaxY = (state.targetY - 0.5) * 1.2;
    requestTick();
  });

  function replay() {
    cancelReplay();

    if (reducedMotionQuery.matches) {
      stage.classList.add("is-revealed-all");
      announce("Reduced motion is on. The full colour plate is shown without animation.");
      return;
    }

    stage.classList.remove("is-revealed-all");
    state.mode = "replay";
    stage.classList.remove("is-keyboard");
    setActive(true);
    announce("Replaying the light across Casa Vela.");

    const duration = 2800;
    const start = performance.now();
    const startPoint = { x: 0.17, y: 0.58 };
    const controlPoint = { x: 0.48, y: 0.12 };
    const endPoint = { x: 0.83, y: 0.46 };

    function easeInOutCubic(value) {
      return value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;
    }

    function animate(now) {
      const progress = clamp((now - start) / duration, 0, 1);
      const eased = easeInOutCubic(progress);
      const inverse = 1 - eased;

      state.x = inverse * inverse * startPoint.x + 2 * inverse * eased * controlPoint.x + eased * eased * endPoint.x;
      state.y = inverse * inverse * startPoint.y + 2 * inverse * eased * controlPoint.y + eased * eased * endPoint.y;
      state.targetX = state.x;
      state.targetY = state.y;
      state.radius = clamp(Math.min(stage.clientWidth, stage.clientHeight) * (0.31 + Math.sin(progress * Math.PI) * 0.08), 130, 285);
      state.parallaxX = (state.x - 0.5) * 1.4;
      state.parallaxY = (state.y - 0.5) * 1.4;
      state.targetParallaxX = state.parallaxX;
      state.targetParallaxY = state.parallaxY;
      paint();

      if (progress < 1) {
        state.replayFrame = window.requestAnimationFrame(animate);
        return;
      }

      state.replayFrame = 0;
      state.mode = "idle";
      announce("Replay complete. Move the pointer or focus the plate to explore again.");
    }

    state.replayFrame = window.requestAnimationFrame(animate);
  }

  replayButton.addEventListener("click", replay);

  function syncReducedMotion() {
    cancelReplay();
    if (reducedMotionQuery.matches) {
      state.mode = "idle";
      stage.classList.remove("is-keyboard", "is-active");
      stage.classList.add("is-revealed-all");
      announce("Reduced motion is on. The full colour plate is shown without animation.");
      return;
    }

    stage.classList.remove("is-revealed-all", "is-active");
    state.mode = "idle";
    state.targetParallaxX = 0;
    state.targetParallaxY = 0;
    requestTick();
    announce("Spotlight ready. Move over the plate or focus it to begin.");
  }

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", syncReducedMotion);
  } else {
    reducedMotionQuery.addListener(syncReducedMotion);
  }

  window.addEventListener("resize", updateRadius, { passive: true });

  updateRadius();
  syncReducedMotion();
})();
