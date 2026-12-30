(() => {
  "use strict";

  const START_MINUTE = 6 * 60 + 42;
  const START_TIME = Date.UTC(2026, 11, 30, 6, 42);
  const SETPOINT = 17.8;
  const WINDOW_START_MINUTE = 4 * 60 + 45;
  const WINDOW_END_MINUTE = 9 * 60 + 18;
  const CHART_START_MINUTE = 0;
  const CHART_END_MINUTE = 12 * 60;

  const units = [
    {
      id: "01",
      name: "North crown",
      status: "generating",
      baseOutput: 3.2,
      rated: 3.4,
      pitch: 11.8,
      rotor: 7.9,
      bearing: 47.4,
      noteTitle: "Inside dispatch envelope",
      noteCopy: "Steady flood-tide load. Next inspection at 09:30 UTC.",
    },
    {
      id: "02",
      name: "North rib",
      status: "generating",
      baseOutput: 2.8,
      rated: 3.2,
      pitch: 10.9,
      rotor: 7.6,
      bearing: 46.8,
      noteTitle: "Comms retry cleared",
      noteCopy: "One missed poll recovered automatically. Telemetry is nominal.",
    },
    {
      id: "03",
      name: "Mid crown",
      status: "generating",
      baseOutput: 3.2,
      rated: 3.5,
      pitch: 12.1,
      rotor: 8,
      bearing: 47.9,
      noteTitle: "Hydraulic pressure nominal",
      noteCopy: "Pump pressure is holding at 186 bar. No action required.",
    },
    {
      id: "04",
      name: "West rib",
      status: "watch",
      baseOutput: 3.1,
      rated: 3.4,
      pitch: 12.4,
      rotor: 7.8,
      bearing: 48.2,
      noteTitle: "Pitch vibration watch",
      noteCopy: "Logged at 05:55. Within operating tolerance; recheck after slack water.",
    },
    {
      id: "05",
      name: "South crown",
      status: "generating",
      baseOutput: 2.9,
      rated: 3.3,
      pitch: 11.6,
      rotor: 7.7,
      bearing: 47.1,
      noteTitle: "Inside dispatch envelope",
      noteCopy: "Rotor pitch is tracking the flood-current setpoint.",
    },
    {
      id: "06",
      name: "South rib",
      status: "generating",
      baseOutput: 3.2,
      rated: 3.4,
      pitch: 12.8,
      rotor: 8.1,
      bearing: 48.7,
      noteTitle: "High-output run",
      noteCopy: "Unit is carrying the array peak. Review after 09:18 UTC.",
    },
  ];

  const initialTelemetry = new Map(
    units.map((unit) => [unit.id, { pitch: unit.pitch, rotor: unit.rotor, bearing: unit.bearing }]),
  );
  const unitById = new Map(units.map((unit) => [unit.id, unit]));
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const turbineButtons = Array.from(document.querySelectorAll(".turbine-button"));
  const buttonById = new Map(turbineButtons.map((button) => [button.dataset.unit, button]));
  const timelineEntries = Array.from(document.querySelectorAll("#timeline li"));
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const navLinks = Array.from(document.querySelectorAll(".primary-nav a"));

  const elements = {
    liveToggle: document.getElementById("live-toggle"),
    liveStatus: document.getElementById("live-status"),
    liveAction: document.getElementById("live-action"),
    phaseName: document.getElementById("phase-name"),
    phaseDetail: document.getElementById("phase-detail"),
    headerClock: document.getElementById("header-clock"),
    fleetOutput: document.getElementById("fleet-output"),
    fleetDelta: document.getElementById("fleet-delta"),
    tideHeight: document.getElementById("tide-height"),
    tideTrend: document.getElementById("tide-trend"),
    flowRate: document.getElementById("flow-rate"),
    flowCode: document.getElementById("flow-code"),
    flowTrend: document.getElementById("flow-trend"),
    availability: document.getElementById("availability"),
    co2Avoided: document.getElementById("co2-avoided"),
    unitStatus: document.getElementById("unit-status"),
    unitId: document.getElementById("unit-id"),
    unitTitle: document.getElementById("unit-title"),
    unitIndex: document.getElementById("unit-index"),
    unitOutput: document.getElementById("unit-output"),
    unitGaugeFill: document.getElementById("unit-gauge-fill"),
    unitPitch: document.getElementById("unit-pitch"),
    unitRotor: document.getElementById("unit-rotor"),
    unitBearing: document.getElementById("unit-bearing"),
    unitNote: document.getElementById("unit-note"),
    unitNoteTitle: document.getElementById("unit-note-title"),
    unitNoteCopy: document.getElementById("unit-note-copy"),
    noteMark: document.querySelector(".note-mark"),
    chart: document.getElementById("tide-chart"),
    chartDesc: document.getElementById("chart-desc"),
    predictedLine: document.getElementById("predicted-line"),
    predictedArea: document.querySelector(".predicted-area"),
    liveLine: document.getElementById("live-line"),
    chartMarker: document.getElementById("chart-marker"),
    chartMarkerDot: document.getElementById("chart-marker-dot"),
    windowBand: document.querySelector("[data-window-band]"),
    chartCaption: document.getElementById("chart-caption"),
    mapCurrent: document.getElementById("map-current"),
    chartGridLines: Array.from(document.querySelectorAll("[data-chart-grid] line")),
    axisOutputLabels: Array.from(document.querySelectorAll("[data-axis-output]")),
    axisTimeLabels: Array.from(document.querySelectorAll("[data-axis-time]")),
    timeline: document.getElementById("timeline"),
    logEmpty: document.getElementById("log-empty"),
    announcement: document.getElementById("selection-announcement"),
  };

  const state = {
    selectedId: "04",
    running: !reducedMotionQuery.matches,
    minute: START_MINUTE,
    completed: false,
    filter: "all",
    history: [],
    currentFleetOutput: 0,
  };

  const chartGeometry = {
    width: 760,
    height: 190,
    left: 34,
    right: 16,
    top: 18,
    bottom: 156,
    maxOutput: 20,
    startHour: CHART_START_MINUTE / 60,
    endHour: CHART_END_MINUTE / 60,
  };

  const predictedOutput = [
    0.9, 0.8, 0.9, 1.4, 2.8, 5.4, 8.9, 12.4, 15.6, 17.7, 18.6, 18.9, 18.4, 17.5,
    16.2, 14.7, 13.1, 11.5, 9.9, 8.4, 7, 5.7, 4.5, 3.5, 2.7,
  ];

  function clamp(value, minimum, maximum) {
    return Math.min(maximum, Math.max(minimum, value));
  }

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function xForHour(hour) {
    const plotWidth = chartGeometry.width - chartGeometry.left - chartGeometry.right;
    const hourFraction = (hour - chartGeometry.startHour) / (chartGeometry.endHour - chartGeometry.startHour);
    return chartGeometry.left + clamp(hourFraction, 0, 1) * plotWidth;
  }

  function yForOutput(output) {
    const plotHeight = chartGeometry.bottom - chartGeometry.top;
    return chartGeometry.bottom - (output / chartGeometry.maxOutput) * plotHeight;
  }

  function smoothPath(points) {
    if (points.length === 0) return "";
    if (points.length === 1) return `M${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

    let path = `M${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

    for (let index = 0; index < points.length - 1; index += 1) {
      const previous = points[index - 1] || points[index];
      const current = points[index];
      const next = points[index + 1];
      const following = points[index + 2] || next;
      const controlOneX = current.x + (next.x - previous.x) / 6;
      const controlOneY = current.y + (next.y - previous.y) / 6;
      const controlTwoX = next.x - (following.x - current.x) / 6;
      const controlTwoY = next.y - (following.y - current.y) / 6;

      path += ` C${controlOneX.toFixed(2)} ${controlOneY.toFixed(2)} ${controlTwoX.toFixed(2)} ${controlTwoY.toFixed(2)} ${next.x.toFixed(2)} ${next.y.toFixed(2)}`;
    }

    return path;
  }

  function updateChart() {
    const predictedPoints = predictedOutput.map((output, index) => ({
      x: xForHour(index / 2),
      y: yForOutput(output),
    }));
    const predictedPath = smoothPath(predictedPoints);
    const lastPoint = predictedPoints[predictedPoints.length - 1];
    const firstPoint = predictedPoints[0];

    elements.predictedLine.setAttribute("d", predictedPath);
    elements.predictedArea.setAttribute(
      "d",
      `${predictedPath} L${lastPoint.x.toFixed(2)} ${chartGeometry.bottom} L${firstPoint.x.toFixed(2)} ${chartGeometry.bottom} Z`,
    );

    const currentHour = (state.minute - CHART_START_MINUTE) / 60;
    const currentOutput = state.currentFleetOutput;
    const livePoints = state.history.map((sample) => ({
      x: xForHour((sample.minute - CHART_START_MINUTE) / 60),
      y: yForOutput(sample.output),
    }));

    if (livePoints.length === 0) {
      livePoints.push({ x: xForHour(currentHour), y: yForOutput(currentOutput) });
    }

    elements.liveLine.setAttribute("d", smoothPath(livePoints));
    elements.chartMarker.setAttribute("transform", `translate(${xForHour(currentHour).toFixed(2)} 0)`);
    elements.chartMarkerDot.setAttribute("cy", yForOutput(currentOutput).toFixed(2));

    const bandStart = xForHour(WINDOW_START_MINUTE / 60);
    const bandEnd = xForHour(WINDOW_END_MINUTE / 60);
    elements.windowBand.setAttribute("x", bandStart.toFixed(2));
    elements.windowBand.setAttribute("width", (bandEnd - bandStart).toFixed(2));

    for (const line of elements.chartGridLines) {
      const gridY = yForOutput(Number(line.dataset.gridOutput));
      line.setAttribute("y1", gridY.toFixed(2));
      line.setAttribute("y2", gridY.toFixed(2));
      line.setAttribute("x2", String(chartGeometry.width - chartGeometry.right));
    }

    for (const label of elements.axisOutputLabels) {
      const output = Number(label.dataset.axisOutput);
      label.setAttribute("y", (yForOutput(output) + 4).toFixed(2));
      label.textContent = String(output);
    }

    for (const label of elements.axisTimeLabels) {
      label.setAttribute("x", xForHour(Number(label.dataset.axisTime)).toFixed(2));
    }

    const windowStatus = state.completed
      ? "The generation window closed at 09:18 UTC."
      : "The generation window closes at 09:18 UTC.";
    elements.chartDesc.textContent = `The predicted curve peaks near 18.9 megawatts around 06:00 UTC. Live fleet history begins at 06:42 UTC and currently totals ${currentOutput.toFixed(1)} megawatts at ${formatTime(state.minute)} UTC. ${windowStatus}`;
  }

  function formatTime(minute) {
    const normalized = ((minute % 1440) + 1440) % 1440;
    return `${pad(Math.floor(normalized / 60))}:${pad(normalized % 60)}`;
  }

  function renderSelectedUnit(announce) {
    const unit = unitById.get(state.selectedId);
    const isWatch = unit.status === "watch";

    for (const button of turbineButtons) {
      const selected = button.dataset.unit === unit.id;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
      button.tabIndex = selected ? 0 : -1;
    }

    for (const entry of timelineEntries) {
      entry.classList.toggle("is-related", entry.dataset.unit === unit.id);
    }

    elements.unitStatus.classList.toggle("status--watch", isWatch);
    elements.unitStatus.querySelector("span").textContent = isWatch ? "Watch" : "Generating";
    elements.unitId.textContent = `TG–${unit.id}`;
    elements.unitTitle.textContent = unit.name;
    elements.unitIndex.textContent = `${unit.id} / 06`;
    elements.unitOutput.textContent = unit.output.toFixed(1);
    elements.unitGaugeFill.style.width = `${clamp((unit.output / unit.rated) * 100, 0, 100).toFixed(1)}%`;
    elements.unitGaugeFill.style.background = isWatch ? "var(--orange)" : "var(--cyan-deep)";
    elements.unitPitch.textContent = `${unit.pitch.toFixed(1)}°`;
    elements.unitRotor.textContent = `${unit.rotor.toFixed(1)} rpm`;
    elements.unitBearing.textContent = `${unit.bearing.toFixed(1)} °C`;
    elements.unitNote.classList.toggle("unit-note--ok", !isWatch);
    elements.unitNoteTitle.textContent = unit.noteTitle;
    elements.unitNoteCopy.textContent = unit.noteCopy;
    elements.noteMark.textContent = isWatch ? "!" : "✓";

    if (announce) {
      elements.announcement.textContent = `Selected TG-${unit.id}, ${unit.name}. ${isWatch ? "Watch" : "Generating"}, ${unit.output.toFixed(1)} megawatts.`;
    }
  }

  function updatePhase() {
    const closed = state.completed || state.minute >= WINDOW_END_MINUTE;

    elements.phaseName.textContent = closed ? "Slack water" : "Flood tide";
    elements.phaseDetail.textContent = closed ? "Window closed 09:18 UTC" : "Window closes 09:18 UTC";
    elements.chartCaption.textContent = closed ? "04:45–09:18 UTC · closed" : "04:45–09:18 UTC · flood tide";
    elements.flowCode.textContent = closed ? "kn / SLACK" : "kn / FLOOD";
    elements.flowTrend.textContent = closed ? "Window closed" : "East-northeast";
    elements.tideTrend.textContent = closed ? "High water" : "Rising steadily";
    elements.mapCurrent.textContent = closed
      ? "Slack water / 0.0 kn"
      : `Flood current / ${elements.flowRate.textContent} kn`;
  }

  function updateTelemetry(recordSample = false) {
    const elapsed = state.minute - START_MINUTE;
    const tideLift = Math.sin(elapsed * 0.05) * 0.04;
    const windowProgress = clamp(
      (state.minute - WINDOW_START_MINUTE) / (WINDOW_END_MINUTE - WINDOW_START_MINUTE),
      0,
      1,
    );
    const flowRate = 2.4 * Math.sin(windowProgress * Math.PI);
    const tidalFactor = Math.sin(windowProgress * Math.PI);

    units.forEach((unit, index) => {
      const initial = initialTelemetry.get(unit.id);
      const outputVariation = (Math.sin(elapsed * 0.32 + index * 1.4) - Math.sin(index * 1.4)) * 0.06;
      const pitchVariation = (Math.sin(elapsed * 0.18 + index) - Math.sin(index)) * 0.08;
      const rotorVariation = (Math.sin(elapsed * 0.24 + index * 0.8) - Math.sin(index * 0.8)) * 0.06;
      const bearingVariation = (Math.sin(elapsed * 0.12 + index * 1.1) - Math.sin(index * 1.1)) * 0.07;

      unit.output = clamp((unit.baseOutput + outputVariation + tideLift) * tidalFactor, 0, unit.rated);
      unit.pitch = Number((initial.pitch + pitchVariation).toFixed(1));
      unit.rotor = Number((initial.rotor + rotorVariation).toFixed(1));
      unit.bearing = Number((initial.bearing + bearingVariation).toFixed(1));

      const button = buttonById.get(unit.id);
      button.querySelector(".turbine-reading strong").textContent = unit.output.toFixed(1);
      button.setAttribute(
        "aria-label",
        `Inspect turbine TG-${unit.id}, ${unit.name}, ${unit.status}, ${unit.output.toFixed(1)} megawatts`,
      );
    });

    const fleetOutput = units.reduce((total, unit) => total + unit.output, 0);
    const delta = fleetOutput - SETPOINT;
    const simulatedDate = new Date(START_TIME + elapsed * 60_000);

    state.currentFleetOutput = fleetOutput;
    if (recordSample) {
      const lastSample = state.history[state.history.length - 1];
      if (!lastSample || lastSample.minute !== state.minute) {
        state.history.push({ minute: state.minute, output: fleetOutput });
      }
    }

    elements.fleetOutput.textContent = fleetOutput.toFixed(1);
    elements.fleetDelta.textContent = `${delta >= 0 ? "+" : ""}${delta.toFixed(1)} vs. setpoint`;
    elements.tideHeight.textContent = `+${(2.8 + elapsed * 0.018).toFixed(1)}`;
    elements.flowRate.textContent = flowRate.toFixed(1);
    elements.availability.textContent = "97.2";
    elements.co2Avoided.textContent = (41.6 + elapsed * 0.07).toFixed(1);
    elements.headerClock.textContent = `${formatTime(state.minute)} UTC`;
    elements.headerClock.dateTime = simulatedDate.toISOString();

    renderSelectedUnit(false);
    updatePhase();
    updateChart();
  }

  function setRunning(running, announce = true) {
    state.running = running;
    document.body.classList.toggle("is-paused", !running);
    const action = state.completed ? "Replay feed" : running ? "Pause feed" : "Resume feed";
    elements.liveStatus.textContent = state.completed ? "Simulation complete" : running ? "Live simulation" : "Simulation paused";
    elements.liveAction.textContent = action;

    if (!announce) return;
    elements.announcement.textContent = state.completed
      ? "Generation window closed at 09:18 UTC. Simulation stopped. Use Replay feed to restart."
      : running
        ? "Live simulation resumed."
        : "Live simulation paused. Telemetry is frozen.";
  }

  function resetSimulation() {
    state.minute = START_MINUTE;
    state.completed = false;
    state.history = [];
    updateTelemetry(true);
  }

  function sizeChart() {
    const width = Math.max(300, Math.round(elements.chart.clientWidth || chartGeometry.width));
    if (width === chartGeometry.width) return;
    chartGeometry.width = width;
    elements.chart.setAttribute("viewBox", `0 0 ${width} ${chartGeometry.height}`);
    updateChart();
  }

  for (const button of turbineButtons) {
    button.addEventListener("click", () => {
      state.selectedId = button.dataset.unit;
      renderSelectedUnit(true);
    });
  }

  document.querySelector(".turbine-grid").addEventListener("keydown", (event) => {
    const button = event.target.closest(".turbine-button");
    if (!button) return;

    const currentIndex = turbineButtons.indexOf(button);
    const columns = window.matchMedia("(max-width: 540px)").matches ? 2 : 3;
    let nextIndex = currentIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % turbineButtons.length;
        break;
      case "ArrowLeft":
        nextIndex = (currentIndex - 1 + turbineButtons.length) % turbineButtons.length;
        break;
      case "ArrowDown":
        nextIndex = (currentIndex + columns) % turbineButtons.length;
        break;
      case "ArrowUp":
        nextIndex = (currentIndex - columns + turbineButtons.length) % turbineButtons.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = turbineButtons.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    turbineButtons[nextIndex].focus();
    turbineButtons[nextIndex].click();
  });

  elements.liveToggle.addEventListener("click", () => {
    if (state.completed) {
      resetSimulation();
      setRunning(true);
      return;
    }

    setRunning(!state.running);
  });

  for (const button of filterButtons) {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;

      for (const filterButton of filterButtons) {
        filterButton.setAttribute("aria-pressed", String(filterButton === button));
      }

      let visibleCount = 0;
      for (const entry of timelineEntries) {
        const visible = state.filter === "all" || entry.dataset.category === state.filter;
        entry.hidden = !visible;
        if (visible) visibleCount += 1;
      }

      elements.logEmpty.hidden = visibleCount > 0;
      elements.announcement.textContent = `${visibleCount} station log ${visibleCount === 1 ? "entry" : "entries"} shown.`;
    });
  }

  for (const link of navLinks) {
    link.addEventListener("click", () => {
      for (const navLink of navLinks) {
        navLink.classList.toggle("is-active", navLink === link);
      }
    });
  }

  updateTelemetry(true);
  sizeChart();
  setRunning(state.running, false);

  if ("ResizeObserver" in window) {
    new ResizeObserver(sizeChart).observe(elements.chart);
  } else {
    window.addEventListener("resize", sizeChart, { passive: true });
  }

  window.setInterval(() => {
    if (!state.running || document.hidden) return;
    state.minute = Math.min(state.minute + 1, WINDOW_END_MINUTE);
    state.completed = state.minute >= WINDOW_END_MINUTE;
    updateTelemetry(true);
    if (state.completed) setRunning(false);
  }, 4000);

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", (event) => {
      if (event.matches && state.running) setRunning(false);
    });
  }
})();
