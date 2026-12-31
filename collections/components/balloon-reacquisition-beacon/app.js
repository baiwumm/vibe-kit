(() => {
  const button = document.querySelector("#acquireButton");
  if (!button) return;

  const scope = document.querySelector("#scope");
  const scopeState = document.querySelector("#scopeState");
  const signalBlock = document.querySelector("#signalBlock");
  const signalStrength = document.querySelector("#signalStrength");
  const progress = document.querySelector("#signalProgress");
  const message = document.querySelector("#signalMessage");
  const stateItems = Array.from(document.querySelectorAll(".state-sequence li"));
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const stateCopy = {
    idle: {
      label: "Standby",
      strength: "—",
      message: "Ready for a new sweep."
    },
    scanning: {
      label: "Scanning",
      strength: "Searching",
      message: "Sweeping the recovery sector."
    },
    weak: {
      label: "Weak signal",
      strength: "−84 dBm",
      message: "Weak carrier found at 247 degrees. Holding the sweep."
    },
    locked: {
      label: "Locked",
      strength: "−61 dBm",
      message: "Signal locked. Balloon B-17 is inside the recovery corridor."
    },
    lost: {
      label: "Lost",
      strength: "No carrier",
      message: "Signal lost. Try another sweep."
    }
  };

  let state = "idle";
  let acquiring = false;
  let attempt = 0;
  let pendingOutcome = "locked";
  let timers = [];

  function clearTimers() {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers = [];
  }

  function renderState(nextState, progressValue) {
    const copy = stateCopy[nextState];
    if (!copy) return;

    state = nextState;
    scope.dataset.state = nextState;
    scopeState.dataset.state = nextState;
    scopeState.textContent = copy.label;
    signalBlock.dataset.state = nextState;
    signalStrength.textContent = copy.strength;
    progress.value = progressValue;
    message.textContent = copy.message;

    stateItems.forEach((item) => {
      const current = item.dataset.state === nextState;
      item.classList.toggle("is-current", current);
      if (current) {
        item.setAttribute("aria-current", "step");
      } else {
        item.removeAttribute("aria-current");
      }
    });
  }

  function finishScan(outcome) {
    clearTimers();
    acquiring = false;
    scope.setAttribute("aria-busy", "false");
    button.setAttribute("aria-disabled", "false");
    button.textContent = outcome === "locked" ? "Reacquire again" : "Try again";
    renderState(outcome, 100);
  }

  function startScan() {
    if (acquiring) return;

    clearTimers();
    acquiring = true;
    attempt += 1;
    pendingOutcome = attempt % 2 === 1 ? "locked" : "lost";

    scope.setAttribute("aria-busy", "true");
    button.setAttribute("aria-disabled", "true");
    button.textContent = "Scanning…";
    renderState("scanning", 8);

    const reduceMotion = motionQuery.matches;
    const weakDelay = reduceMotion ? 160 : 850;
    const finalDelay = reduceMotion ? 520 : 2700;

    timers.push(window.setTimeout(() => {
      if (acquiring) {
        renderState("weak", 48);
      }
    }, weakDelay));

    timers.push(window.setTimeout(() => {
      finishScan(pendingOutcome);
    }, finalDelay));
  }

  button.addEventListener("click", startScan);

  motionQuery.addEventListener("change", () => {
    if (motionQuery.matches && acquiring) {
      finishScan(pendingOutcome);
    }
  });

  renderState("idle", 0);
})();
