(() => {
  'use strict';

  const slides = Array.from(document.querySelectorAll('.slide'));
  const slideTargets = Array.from(document.querySelectorAll('[data-slide-target]'));
  const previousButton = document.getElementById('previous-button');
  const nextButton = document.getElementById('next-button');
  const counter = document.getElementById('slide-counter');
  const status = document.getElementById('deck-status');
  const stage = document.getElementById('stage');
  const runButton = document.getElementById('run-button');
  const runLongLabel = runButton.querySelector('.run-button__long');
  const runShortLabel = runButton.querySelector('.run-button__short');
  const indexButton = document.getElementById('index-button');
  const indexDialog = document.getElementById('index-dialog');
  const closeIndexButton = document.getElementById('close-index');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let currentIndex = 0;
  let runTimer = null;
  let isRunning = false;
  let pointerStart = null;
  let programmaticFocus = false;

  function updateHash(id) {
    try {
      window.history.replaceState(null, '', `#${id}`);
    } catch {
      // Some file-based browsers restrict History API writes; navigation still works.
    }
  }

  function showSlide(index, options = {}) {
    const { updateUrl = true, announce = true, focusSlide = false } = options;
    const nextIndex = Math.max(0, Math.min(slides.length - 1, index));
    const activeElement = document.activeElement;
    const focusWasInHiddenSlide = slides.some(
      (slide, slideIndex) => slideIndex !== nextIndex && slide.contains(activeElement)
    );

    slides.forEach((slide, slideIndex) => {
      const isCurrent = slideIndex === nextIndex;
      slide.hidden = !isCurrent;
      slide.classList.toggle('is-active', isCurrent);
    });

    slideTargets.forEach((target) => {
      if (Number(target.dataset.slideTarget) === nextIndex) {
        target.setAttribute('aria-current', 'step');
      } else {
        target.removeAttribute('aria-current');
      }
    });

    currentIndex = nextIndex;
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === slides.length - 1;
    counter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;

    if (updateUrl) updateHash(slides[currentIndex].id);
    if (announce) {
      status.textContent = `Slide ${currentIndex + 1} of ${slides.length}: ${slides[currentIndex].dataset.title}`;
    }
    if (focusSlide || focusWasInHiddenSlide) {
      programmaticFocus = true;
      slides[currentIndex].focus({ preventScroll: true });
      programmaticFocus = false;
    }
  }

  function setRunState(active) {
    isRunning = active;
    runLongLabel.textContent = active ? 'Pause ascent' : 'Launch sonde';
    runShortLabel.textContent = active ? 'Pause' : 'Launch';
  }

  function stopRun() {
    if (runTimer !== null) {
      window.clearTimeout(runTimer);
      runTimer = null;
    }
    setRunState(false);
  }

  function scheduleRunStep() {
    runTimer = window.setTimeout(() => {
      runTimer = null;
      if (!isRunning) return;
      if (currentIndex >= slides.length - 1) {
        stopRun();
        status.textContent = 'Briefing complete. Use the index or previous button to revisit a slide.';
        return;
      }

      showSlide(currentIndex + 1, { announce: false });
      if (!isRunning) return;
      status.textContent = `Briefing running. Slide ${currentIndex + 1} of ${slides.length}: ${slides[currentIndex].dataset.title}`;
      scheduleRunStep();
    }, 2600);
  }

  function startRun() {
    stopRun();

    if (reducedMotion.matches) {
      showSlide(0);
      status.textContent = 'Reduced motion is enabled. The briefing opened at the cover; use Next to explore without timed transitions.';
      return;
    }

    showSlide(0, { announce: false });
    setRunState(true);
    status.textContent = 'Briefing running. Slide 1 of 5: Mission 07 ready for ascent.';
    scheduleRunStep();
  }

  function goToSlide(index) {
    stopRun();
    showSlide(index);
  }

  function openIndex() {
    stopRun();
    if (typeof indexDialog.showModal === 'function') {
      if (!indexDialog.open) indexDialog.showModal();
    } else {
      indexDialog.setAttribute('open', '');
    }
  }

  function closeIndex() {
    if (typeof indexDialog.close === 'function') {
      indexDialog.close();
    } else {
      indexDialog.removeAttribute('open');
      indexButton.focus();
    }
  }

  previousButton.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextButton.addEventListener('click', () => goToSlide(currentIndex + 1));
  indexButton.addEventListener('click', openIndex);
  closeIndexButton.addEventListener('click', closeIndex);
  runButton.addEventListener('click', () => {
    if (isRunning) {
      stopRun();
      status.textContent = `Briefing paused on slide ${currentIndex + 1} of ${slides.length}.`;
    } else {
      startRun();
    }
  });

  slideTargets.forEach((target) => {
    target.addEventListener('click', () => {
      const index = Number(target.dataset.slideTarget);
      if (indexDialog.open) closeIndex();
      goToSlide(index);
    });
  });

  document.querySelectorAll('[data-go]').forEach((button) => {
    button.addEventListener('click', () => goToSlide(Number(button.dataset.go)));
  });

  document.querySelectorAll('[data-run]').forEach((button) => {
    button.addEventListener('click', startRun);
  });

  indexDialog.addEventListener('click', (event) => {
    if (event.target === indexDialog) closeIndex();
  });

  document.addEventListener('keydown', (event) => {
    if (indexDialog.open) return;

    const target = event.target;
    const isEditable = target instanceof HTMLElement && Boolean(target.closest('input, select, textarea, [contenteditable="true"]'));
    if (isEditable) return;

    if (event.key.toLowerCase() === 'i') {
      event.preventDefault();
      openIndex();
      return;
    }

    if (event.key.toLowerCase() === 'r') {
      event.preventDefault();
      if (isRunning) {
        stopRun();
        status.textContent = `Briefing paused on slide ${currentIndex + 1} of ${slides.length}.`;
      } else {
        startRun();
      }
      return;
    }

    if (event.key === 'ArrowRight' || event.key === 'PageDown') {
      event.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToSlide(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToSlide(slides.length - 1);
    } else if (event.key === ' ' && !(target instanceof HTMLElement && target.closest('button, a'))) {
      event.preventDefault();
      goToSlide(currentIndex + 1);
    }
  });

  stage.addEventListener('focusin', () => {
    if (isRunning && !programmaticFocus) {
      stopRun();
      status.textContent = `Playback paused while you explore slide ${currentIndex + 1} of ${slides.length}.`;
    }
  });

  stage.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary) return;
    const target = event.target;
    if (target instanceof Element && target.closest('button, a, input, select, textarea, label')) return;
    pointerStart = { x: event.clientX, y: event.clientY };
  });

  stage.addEventListener('pointerup', (event) => {
    if (!pointerStart) return;
    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = null;

    if (Math.abs(deltaX) < 52 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;
    goToSlide(currentIndex + (deltaX < 0 ? 1 : -1));
  });

  stage.addEventListener('pointercancel', () => {
    pointerStart = null;
  });

  const instrumentData = {
    pressure: {
      name: 'Pressure sensor',
      copy: 'A tiny sealed diaphragm flexes as the atmosphere thins, turning air pressure into a radio reading.',
      reading: '8.7 hPa at ceiling',
      purpose: 'Reveals the shape of the ascent and helps calibrate the other two sensors.',
    },
    temperature: {
      name: 'Temperature bead',
      copy: 'A glass-bead thermometer hangs in a shaded housing so sunlight cannot flatter the reading.',
      reading: '−56.4°C at ceiling',
      purpose: 'Tracks the steep cooling that marks the top of the lower atmosphere.',
    },
    humidity: {
      name: 'Humidity chip',
      copy: 'A thin polymer film absorbs water molecules and changes its electrical resistance.',
      reading: '18% RH moisture pocket',
      purpose: 'Finds the narrow layer where a hidden pocket of moisture lingers near 21 km.',
    },
  };

  const instrumentName = document.getElementById('instrument-name');
  const instrumentCopy = document.getElementById('instrument-copy');
  const instrumentReading = document.getElementById('instrument-reading');
  const instrumentPurpose = document.getElementById('instrument-purpose');

  document.querySelectorAll('[data-instrument]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.instrument;
      const data = instrumentData[key];
      document.querySelectorAll('[data-instrument]').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      document.querySelectorAll('[data-module]').forEach((module) => {
        module.classList.toggle('is-selected', module.dataset.module === key);
      });
      instrumentName.textContent = data.name;
      instrumentCopy.textContent = data.copy;
      instrumentReading.textContent = data.reading;
      instrumentPurpose.textContent = data.purpose;
    });
  });

  const bandData = {
    boundary: {
      name: 'Boundary layer',
      copy: 'Warm, busy air. The balloon lifts slowly through the weather we know from the ground.',
    },
    middle: {
      name: 'Middle sky',
      copy: 'The air is thin and dry. Pressure falls quickly while the temperature settles into a long decline.',
    },
    upper: {
      name: 'Upper sky',
      copy: 'Near the ceiling, a narrow moisture pocket appears before the sonde enters the cold, sparse upper air.',
    },
  };

  const altitudeStops = [
    { altitude: 0, temperature: 15, pressure: 1013, humidity: 70 },
    { altitude: 6, temperature: -12.4, pressure: 472, humidity: 62 },
    { altitude: 12, temperature: -40.2, pressure: 226, humidity: 38 },
    { altitude: 18, temperature: -47.2, pressure: 128, humidity: 24 },
    { altitude: 24, temperature: -53.8, pressure: 72, humidity: 12 },
    { altitude: 28, temperature: -55.4, pressure: 38, humidity: 18 },
    { altitude: 32, temperature: -56.4, pressure: 8.7, humidity: 9 },
  ];

  const altitudeStage = document.getElementById('altitude-stage');
  const altitudeControl = document.getElementById('altitude-control');
  const altitudeOutput = document.getElementById('altitude-output');
  const markerAltitude = document.getElementById('marker-altitude');
  const bandName = document.getElementById('band-name');
  const bandCopy = document.getElementById('band-copy');
  const telemetryTemperature = document.getElementById('telemetry-temperature');
  const telemetryPressure = document.getElementById('telemetry-pressure');
  const telemetryHumidity = document.getElementById('telemetry-humidity');
  const bandButtons = Array.from(document.querySelectorAll('[data-altitude]'));

  function getBandKey(altitude) {
    if (altitude <= 12) return 'boundary';
    if (altitude <= 24) return 'middle';
    return 'upper';
  }

  function interpolateAltitude(altitude) {
    const upperIndex = altitudeStops.findIndex((stop) => stop.altitude >= altitude);
    if (upperIndex <= 0) return altitudeStops[0];

    const lower = altitudeStops[upperIndex - 1];
    const upper = altitudeStops[upperIndex];
    const span = upper.altitude - lower.altitude;
    const ratio = span === 0 ? 0 : (altitude - lower.altitude) / span;

    return {
      temperature: lower.temperature + (upper.temperature - lower.temperature) * ratio,
      pressure: lower.pressure + (upper.pressure - lower.pressure) * ratio,
      humidity: lower.humidity + (upper.humidity - lower.humidity) * ratio,
    };
  }

  function formatTemperature(value) {
    return `${value < 0 ? '−' : ''}${Math.abs(value).toFixed(1)}°C`;
  }

  function updateAltitude(altitude) {
    const safeAltitude = Math.max(0, Math.min(32, Number(altitude)));
    const reading = interpolateAltitude(safeAltitude);
    const bandKey = getBandKey(safeAltitude);
    const band = bandData[bandKey];

    altitudeStage.style.setProperty('--altitude-ratio', String(safeAltitude / 32));
    altitudeControl.value = String(safeAltitude);
    altitudeOutput.textContent = `${safeAltitude} km`;
    markerAltitude.textContent = `${safeAltitude} km`;
    bandName.textContent = band.name;
    bandCopy.textContent = band.copy;
    telemetryTemperature.textContent = formatTemperature(reading.temperature);
    telemetryPressure.textContent = `${Math.round(reading.pressure)} hPa`;
    telemetryHumidity.textContent = `${Math.round(reading.humidity)}% RH`;

    bandButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(getBandKey(Number(button.dataset.altitude)) === bandKey));
    });
  }

  altitudeControl.addEventListener('input', (event) => updateAltitude(event.currentTarget.value));
  altitudeControl.addEventListener('change', (event) => {
    const altitude = Number(event.currentTarget.value);
    status.textContent = `Altitude ${altitude} kilometres. ${bandData[getBandKey(altitude)].name}.`;
  });

  bandButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const altitude = Number(button.dataset.altitude);
      updateAltitude(altitude);
      status.textContent = `Altitude ${altitude} kilometres. ${bandData[getBandKey(altitude)].name}.`;
    });
  });

  const findingData = {
    temperature: {
      title: 'The air got colder, faster.',
      stat: '−56.4°C at 32 km',
      copy: 'The boundary layer was warmer than the forecast. Above 12 km, the temperature trace steepened quickly.',
      line: 'M44 50C130 70 206 116 292 154s154 60 240 32',
      area: 'M44 50C130 70 206 116 292 154s154 60 240 32v32H44Z',
      points: [[44, 50], [292, 154], [532, 186]],
      labels: ['−10°', '−30°', '−50°', '−70°'],
      chartTitle: 'Temperature by altitude',
      chartDescription: 'A descending line shows temperature falling as altitude increases.',
    },
    pressure: {
      title: 'The atmosphere falls away.',
      stat: '8.7 hPa at ceiling',
      copy: 'Pressure dropped exponentially. Most of the air was already below the balloon by the time it reached 12 km.',
      line: 'M44 36C116 42 166 72 232 112s112 62 300 74',
      area: 'M44 36C116 42 166 72 232 112s112 62 300 74v32H44Z',
      points: [[44, 36], [232, 112], [532, 186]],
      labels: ['1000', '300', '70', '10'],
      chartTitle: 'Pressure by altitude',
      chartDescription: 'A steep curved line shows atmospheric pressure decreasing with altitude.',
    },
    humidity: {
      title: 'A hidden pocket of moisture.',
      stat: '18% RH at 21 km',
      copy: 'Humidity was expected to keep falling. Instead, a narrow rise near 21 km revealed a pocket of moisture worth another flight.',
      line: 'M44 170C110 176 174 182 238 176s112-44 174-38 82 22 120 48',
      area: 'M44 170C110 176 174 182 238 176s112-44 174-38 82 22 120 48v32H44Z',
      points: [[44, 170], [238, 176], [412, 138], [532, 186]],
      labels: ['70%', '45%', '25%', '5%'],
      chartTitle: 'Humidity by altitude',
      chartDescription: 'A mostly falling line rises briefly near 21 km, showing a hidden moisture pocket.',
    },
  };

  const findingTitle = document.getElementById('finding-title');
  const findingStat = document.getElementById('finding-stat');
  const findingCopy = document.getElementById('finding-copy');
  const findingLine = document.getElementById('finding-line');
  const findingArea = document.getElementById('finding-area');
  const chartPoints = document.getElementById('chart-points');
  const chartTitle = document.getElementById('chart-title');
  const chartDescription = document.getElementById('chart-desc');
  const chartLabels = [
    document.getElementById('chart-label-top'),
    document.getElementById('chart-label-mid'),
    document.getElementById('chart-label-low'),
    document.getElementById('chart-label-bottom'),
  ];
  const traceLabel = document.getElementById('trace-label');
  const svgNamespace = 'http://www.w3.org/2000/svg';

  document.querySelectorAll('[data-finding]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.finding;
      const data = findingData[key];
      const traceIndex = Array.from(document.querySelectorAll('[data-finding]')).indexOf(button) + 1;

      document.querySelectorAll('[data-finding]').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      findingTitle.textContent = data.title;
      findingStat.textContent = data.stat;
      findingCopy.textContent = data.copy;
      findingLine.setAttribute('d', data.line);
      findingArea.setAttribute('d', data.area);
      chartTitle.textContent = data.chartTitle;
      chartDescription.textContent = data.chartDescription;
      chartLabels.forEach((label, index) => {
        label.textContent = data.labels[index];
      });
      traceLabel.textContent = `Trace 0${traceIndex} / 03`;

      const circles = data.points.map(([cx, cy]) => {
        const circle = document.createElementNS(svgNamespace, 'circle');
        circle.setAttribute('cx', String(cx));
        circle.setAttribute('cy', String(cy));
        circle.setAttribute('r', '5');
        return circle;
      });
      chartPoints.replaceChildren(...circles);
    });
  });

  const watchForm = document.getElementById('watch-form');
  const watchOutput = document.getElementById('watch-output');

  watchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const site = watchForm.elements.namedItem('watch-site').value;
    const kit = Array.from(watchForm.querySelectorAll('input[name="kit"]:checked')).map((input) => input.value);
    const kitLabel = kit.length > 0 ? kit.join(', ') : 'no extras';
    watchOutput.textContent = `${site} · ${kitLabel}. Your plan stays on this page; nothing was sent or stored.`;
  });

  function syncFromHash() {
    const id = window.location.hash.slice(1);
    const index = slides.findIndex((slide) => slide.id === id);
    showSlide(index >= 0 ? index : 0, { updateUrl: false, announce: false });
  }

  window.addEventListener('hashchange', syncFromHash);

  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches && isRunning) {
        stopRun();
        status.textContent = 'Reduced motion enabled. Timed briefing playback stopped.';
      }
    });
  }

  updateAltitude(6);
  syncFromHash();
})();
