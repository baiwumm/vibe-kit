(() => {
  "use strict";

  const root = document.documentElement;
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  const closeMenu = (returnFocus = false) => {
    if (!menuToggle || !mobileNav) return;
    const wasOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    mobileNav.hidden = true;
    header?.classList.remove("is-open");
    if (wasOpen && returnFocus) menuToggle.focus();
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      mobileNav.hidden = isOpen;
      header?.classList.toggle("is-open", !isOpen);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMenu(false));
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu(true);
  });

  window.matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
    if (event.matches) closeMenu(false);
  });

  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 18);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const reveals = Array.from(document.querySelectorAll(".reveal"));
  let revealObserver;

  if ("IntersectionObserver" in window && !motionPreference.matches) {
    root.classList.add("motion-ready");
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px" },
    );

    reveals.forEach((element) => revealObserver.observe(element));
  }

  motionPreference.addEventListener("change", (event) => {
    if (!event.matches) return;
    root.classList.remove("motion-ready");
    revealObserver?.disconnect();
    reveals.forEach((element) => element.classList.add("is-visible"));
  });

  const animateCounter = (element) => {
    const target = Number(element.dataset.counter);
    const suffix = element.dataset.suffix || "";
    if (!Number.isFinite(target)) return;
    if (motionPreference.matches) {
      element.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1250;
    let startTime;
    const step = (time) => {
      if (!startTime) startTime = time;
      const progress = Math.min(1, (time - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) window.requestAnimationFrame(step);
    };

    element.textContent = `0${suffix}`;
    window.requestAnimationFrame(step);
  };

  const heroCounters = Array.from(document.querySelectorAll("[data-counter]"));
  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 },
    );
    heroCounters.forEach((counter) => counterObserver.observe(counter));
  } else {
    heroCounters.forEach(animateCounter);
  }

  const initClimateModel = () => {
    const canvas = document.getElementById("climate-canvas");
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return { sync: () => {}, stop: () => {} };

    const scenarioButtons = Array.from(document.querySelectorAll("[data-scenario]"));
    const layerButtons = Array.from(document.querySelectorAll("[data-layer]"));
    const timeline = document.getElementById("model-timeline");
    const playButton = document.getElementById("play-model");
    const timelineOutput = document.getElementById("timeline-output");
    const yearLabel = document.getElementById("year-label");
    const scenarioLabel = document.getElementById("scenario-label");
    const tempMetric = document.getElementById("metric-temp");
    const seaMetric = document.getElementById("metric-sea");
    const carbonMetric = document.getElementById("metric-carbon");
    const tempNote = document.getElementById("metric-temp-note");
    const modelNote = document.getElementById("model-layer-note");
    const announcement = document.getElementById("model-announcement");

    const scenarios = {
      baseline: {
        name: "Baseline",
        endTemp: 1.72,
        endSea: 24,
        endCarbon: 86,
        iceEnd: 0.56,
        severity: 0,
      },
      moderate: {
        name: "+1.5°C pathway",
        endTemp: 2.4,
        endSea: 38,
        endCarbon: 69,
        iceEnd: 0.38,
        severity: 0.22,
      },
      high: {
        name: "+2.5°C pathway",
        endTemp: 3.9,
        endSea: 61,
        endCarbon: 51,
        iceEnd: 0.2,
        severity: 0.48,
      },
    };

    const layerLabels = {
      temperature: "Temperature layer",
      ocean: "Ocean heat layer",
      carbon: "Carbon flux layer",
    };

    let scenario = "baseline";
    let layer = "temperature";
    let yearFloat = 0;
    let playing = false;
    let lastDisplayedYear = -1;
    let elapsed = 0;
    let previousTime = 0;
    let frameId = 0;
    let width = 600;
    let height = 340;
    let inView = true;

    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    const easeInOut = (value) => value * value * (3 - 2 * value);

    const landMasses = [
      [
        [34, -166], [45, -158], [54, -149], [63, -140], [70, -128],
        [72, -111], [67, -96], [60, -85], [53, -77], [45, -66], [35, -59],
      ],
      [
        [59, -46], [67, -53], [77, -49], [82, -30], [76, -17],
        [68, -24], [61, -37],
      ],
      [
        [34, 27], [44, 36], [54, 44], [65, 55], [75, 73],
        [73, 101], [65, 132], [55, 161], [44, 179], [34, 172],
      ],
      [
        [63, -24], [66, -16], [64, -8], [61, -15],
      ],
      [
        [74, 82], [78, 96], [75, 113], [71, 102],
      ],
    ];

    let randomSeed = 4317;
    const seededRandom = () => {
      randomSeed = (randomSeed * 16807) % 2147483647;
      return (randomSeed - 1) / 2147483646;
    };

    const heatCells = Array.from({ length: 46 }, () => ({
      angle: seededRandom() * Math.PI * 2,
      radius: Math.sqrt(seededRandom()) * 0.88,
      size: 0.06 + seededRandom() * 0.15,
      phase: seededRandom() * Math.PI * 2,
    }));

    const projectPolar = (latitude, longitude, centerX, centerY, radius) => {
      const maxLatitude = 90;
      const minLatitude = 34;
      const boundedLatitude = clamp(latitude, minLatitude, maxLatitude);
      const radial =
        radius *
        Math.tan(((90 - boundedLatitude) * Math.PI) / 360) /
        Math.tan(((90 - minLatitude) * Math.PI) / 360);
      const angle = (longitude * Math.PI) / 180;
      return {
        x: centerX + radial * Math.sin(angle),
        y: centerY - radial * Math.cos(angle),
      };
    };

    const traceLand = (points, centerX, centerY, radius) => {
      context.beginPath();
      points.forEach(([latitude, longitude], index) => {
        const point = projectPolar(latitude, longitude, centerX, centerY, radius);
        if (index === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      });
      context.closePath();
    };

    const drawAurora = (canvasWidth, canvasHeight, time) => {
      context.save();
      context.globalCompositeOperation = "lighter";
      const drift = motionPreference.matches ? 0 : Math.sin(time * 0.23) * canvasWidth * 0.015;

      for (let ribbon = 0; ribbon < 3; ribbon += 1) {
        const baseY = canvasHeight * (0.16 + ribbon * 0.07);
        const gradient = context.createLinearGradient(0, 0, canvasWidth, 0);
        gradient.addColorStop(0, "rgba(80, 226, 239, 0)");
        gradient.addColorStop(0.2, ribbon === 1 ? "rgba(153, 119, 255, 0.2)" : "rgba(87, 228, 238, 0.24)");
        gradient.addColorStop(0.52, ribbon === 2 ? "rgba(115, 142, 255, 0.2)" : "rgba(140, 121, 255, 0.18)");
        gradient.addColorStop(0.82, "rgba(91, 224, 235, 0.13)");
        gradient.addColorStop(1, "rgba(91, 224, 235, 0)");
        context.beginPath();
        context.moveTo(-30 + drift, baseY);
        context.bezierCurveTo(
          canvasWidth * 0.2 + drift,
          baseY - 38 + ribbon * 11,
          canvasWidth * 0.34 + drift,
          baseY + 36 - ribbon * 8,
          canvasWidth * 0.53 + drift,
          baseY + 2,
        );
        context.bezierCurveTo(
          canvasWidth * 0.72 + drift,
          baseY - 30 + ribbon * 6,
          canvasWidth * 0.88 + drift,
          baseY + 22,
          canvasWidth + 30 + drift,
          baseY - 15,
        );
        context.strokeStyle = gradient;
        context.lineWidth = 15 + ribbon * 5;
        context.shadowColor = ribbon === 1 ? "rgba(142, 110, 255, 0.5)" : "rgba(80, 224, 239, 0.5)";
        context.shadowBlur = 28;
        context.stroke();
      }

      context.restore();
    };

    const draw = (time) => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      const background = context.createRadialGradient(
        width * 0.5,
        height * 0.58,
        0,
        width * 0.5,
        height * 0.58,
        width * 0.72,
      );
      background.addColorStop(0, layer === "carbon" ? "#10292b" : "#13283b");
      background.addColorStop(0.46, "#09111f");
      background.addColorStop(1, "#050912");
      context.fillStyle = background;
      context.fillRect(0, 0, width, height);

      drawAurora(width, height, time);

      const centerX = width * 0.5;
      const centerY = height * 0.58;
      const radius = Math.min(width * 0.37, height * 0.58);
      const progress = easeInOut(yearFloat);
      const current = scenarios[scenario];
      const pulse = motionPreference.matches ? 0 : Math.sin(time * 0.7) * 0.012;

      context.save();
      context.beginPath();
      context.arc(centerX, centerY, radius * 1.08 + radius * pulse, 0, Math.PI * 2);
      const halo = context.createRadialGradient(centerX, centerY, radius * 0.72, centerX, centerY, radius * 1.16);
      halo.addColorStop(0, "rgba(95, 156, 223, 0)");
      halo.addColorStop(0.65, layer === "carbon" ? "rgba(99, 226, 194, 0.06)" : "rgba(105, 182, 238, 0.08)");
      halo.addColorStop(1, "rgba(105, 182, 238, 0)");
      context.fillStyle = halo;
      context.fill();
      context.restore();

      context.save();
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.clip();

      const ocean = context.createRadialGradient(
        centerX - radius * 0.25,
        centerY - radius * 0.25,
        radius * 0.05,
        centerX,
        centerY,
        radius,
      );
      if (layer === "carbon") {
        ocean.addColorStop(0, "#153537");
        ocean.addColorStop(0.6, "#0a202a");
        ocean.addColorStop(1, "#07101c");
      } else if (layer === "ocean") {
        ocean.addColorStop(0, "#12374b");
        ocean.addColorStop(0.65, "#0a1d31");
        ocean.addColorStop(1, "#07101c");
      } else {
        ocean.addColorStop(0, "#1b2846");
        ocean.addColorStop(0.6, "#0d1a2f");
        ocean.addColorStop(1, "#07101c");
      }
      context.fillStyle = ocean;
      context.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

      context.fillStyle = layer === "carbon" ? "rgba(80, 142, 119, 0.18)" : "rgba(91, 111, 151, 0.17)";
      context.strokeStyle = layer === "carbon" ? "rgba(117, 190, 161, 0.2)" : "rgba(135, 157, 197, 0.2)";
      context.lineWidth = 0.8;
      landMasses.forEach((land) => {
        traceLand(land, centerX, centerY, radius);
        context.fill();
        context.stroke();
      });

      context.strokeStyle = "rgba(139, 165, 210, 0.13)";
      context.lineWidth = 0.7;
      [45, 60, 75, 88].forEach((latitude) => {
        context.beginPath();
        context.arc(
          centerX,
          centerY,
          (radius * Math.tan(((90 - latitude) * Math.PI) / 360)) /
            Math.tan((56 * Math.PI) / 360),
          0,
          Math.PI * 2,
        );
        context.stroke();
      });

      for (let spoke = 0; spoke < 12; spoke += 1) {
        const angle = (spoke / 12) * Math.PI * 2;
        context.beginPath();
        context.moveTo(centerX, centerY);
        context.lineTo(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius);
        context.stroke();
      }

      heatCells.forEach((cell, index) => {
        const angle = cell.angle + (motionPreference.matches ? 0 : time * 0.004 * (index % 2 ? 1 : -1));
        const cellRadius = cell.radius * radius;
        const x = centerX + Math.cos(angle) * cellRadius;
        const y = centerY + Math.sin(angle) * cellRadius;
        const size = cell.size * radius * (1 + current.severity * 0.3 + progress * 0.1);
        const strength = (0.24 + cell.radius * 0.32 + current.severity * 0.24 + progress * 0.13) *
          (motionPreference.matches ? 1 : 0.88 + Math.sin(time * 0.5 + cell.phase) * 0.12);
        const cellGradient = context.createRadialGradient(x, y, 0, x, y, size);
        if (layer === "ocean") {
          cellGradient.addColorStop(0, `rgba(78, 212, 255, ${strength})`);
          cellGradient.addColorStop(0.5, `rgba(67, 142, 255, ${strength * 0.48})`);
        } else if (layer === "carbon") {
          cellGradient.addColorStop(0, `rgba(113, 246, 194, ${strength * 0.82})`);
          cellGradient.addColorStop(0.5, `rgba(93, 175, 161, ${strength * 0.4})`);
        } else {
          cellGradient.addColorStop(0, `rgba(255, 183, 107, ${strength})`);
          cellGradient.addColorStop(0.45, `rgba(235, 113, 139, ${strength * 0.62})`);
          cellGradient.addColorStop(1, "rgba(136, 91, 229, 0)");
        }
        cellGradient.addColorStop(1, "rgba(50, 70, 130, 0)");
        context.fillStyle = cellGradient;
        context.beginPath();
        context.arc(x, y, size, 0, Math.PI * 2);
        context.fill();
      });

      const iceRadius = radius * (0.62 + (current.iceEnd - 0.62) * progress);
      context.beginPath();
      for (let point = 0; point <= 90; point += 1) {
        const angle = (point / 90) * Math.PI * 2;
        const irregularity =
          1 +
          Math.sin(angle * 5 + 0.6) * 0.035 +
          Math.sin(angle * 9 - 1.2) * 0.022 +
          Math.cos(angle * 3 + 0.2) * 0.018;
        const x = centerX + Math.cos(angle) * iceRadius * irregularity;
        const y = centerY + Math.sin(angle) * iceRadius * irregularity;
        if (point === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.closePath();
      const ice = context.createRadialGradient(
        centerX - iceRadius * 0.2,
        centerY - iceRadius * 0.3,
        0,
        centerX,
        centerY,
        iceRadius,
      );
      ice.addColorStop(0, layer === "carbon" ? "rgba(172, 241, 221, 0.52)" : "rgba(206, 241, 255, 0.68)");
      ice.addColorStop(0.5, layer === "carbon" ? "rgba(104, 211, 190, 0.34)" : "rgba(126, 206, 242, 0.4)");
      ice.addColorStop(1, layer === "carbon" ? "rgba(70, 150, 148, 0.24)" : "rgba(77, 143, 205, 0.2)");
      context.fillStyle = ice;
      context.fill();
      context.strokeStyle = "rgba(179, 237, 255, 0.54)";
      context.lineWidth = 1;
      context.stroke();

      context.save();
      context.clip();
      context.strokeStyle = "rgba(219, 246, 255, 0.2)";
      context.lineWidth = 0.8;
      for (let crack = 0; crack < 7; crack += 1) {
        const angle = crack * 1.7 + 0.4;
        const inner = iceRadius * (0.18 + (crack % 3) * 0.1);
        const outer = iceRadius * (0.72 + (crack % 2) * 0.13);
        context.beginPath();
        context.moveTo(centerX + Math.cos(angle) * inner, centerY + Math.sin(angle) * inner);
        context.quadraticCurveTo(
          centerX + Math.cos(angle + 0.22) * iceRadius * 0.52,
          centerY + Math.sin(angle + 0.22) * iceRadius * 0.52,
          centerX + Math.cos(angle + 0.06) * outer,
          centerY + Math.sin(angle + 0.06) * outer,
        );
        context.stroke();
      }
      context.restore();

      context.save();
      context.strokeStyle = layer === "carbon" ? "rgba(129, 246, 211, 0.22)" : "rgba(155, 216, 255, 0.2)";
      context.lineWidth = 0.9;
      context.setLineDash([4, 8]);
      context.lineDashOffset = motionPreference.matches ? 0 : -time * 7;
      for (let stream = 0; stream < 7; stream += 1) {
        const streamY = centerY - radius * 0.7 + stream * radius * 0.22;
        context.beginPath();
        context.ellipse(
          centerX,
          streamY,
          radius * (0.74 + (stream % 2) * 0.12),
          radius * 0.16,
          -0.12,
          Math.PI * 1.05,
          Math.PI * 1.95,
        );
        context.stroke();
      }
      context.restore();

      const edgeShade = context.createRadialGradient(
        centerX,
        centerY,
        radius * 0.58,
        centerX,
        centerY,
        radius,
      );
      edgeShade.addColorStop(0, "rgba(3, 7, 15, 0)");
      edgeShade.addColorStop(1, "rgba(3, 7, 15, 0.52)");
      context.fillStyle = edgeShade;
      context.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);
      context.restore();

      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.strokeStyle = "rgba(148, 207, 237, 0.34)";
      context.lineWidth = 1;
      context.stroke();

      context.beginPath();
      context.arc(centerX, centerY, radius + 5, 0, Math.PI * 2);
      context.strokeStyle = "rgba(150, 141, 226, 0.13)";
      context.lineWidth = 1;
      context.stroke();
    };

    const updateMetrics = () => {
      const current = scenarios[scenario];
      const progress = easeInOut(yearFloat);
      const temperature = 1.24 + (current.endTemp - 1.24) * progress;
      const seaLevel = current.endSea * Math.pow(yearFloat, 1.18);
      const carbon = 100 - (100 - current.endCarbon) * progress;
      const displayedYear = Math.round(2026 + yearFloat * 74);

      if (displayedYear !== lastDisplayedYear) {
        lastDisplayedYear = displayedYear;
        const yearText = String(displayedYear);
        if (yearLabel) yearLabel.textContent = yearText;
        if (timelineOutput) timelineOutput.textContent = yearText;
        if (timeline) {
          timeline.value = String(displayedYear);
          timeline.setAttribute(
            "aria-valuetext",
            `${yearText}, ${current.name} scenario, ${layer} layer`,
          );
        }
        canvas.setAttribute(
          "aria-label",
          `Stylized interactive polar climate model for ${current.name}, ${displayedYear}, showing the ${layer} layer. Use the scenario, layer, and projection controls below to change the view.`,
        );
      }

      if (tempMetric) tempMetric.textContent = `+${temperature.toFixed(1)}`;
      if (seaMetric) seaMetric.textContent = String(Math.round(seaLevel));
      if (carbonMetric) carbonMetric.textContent = String(Math.round(carbon));
      if (tempNote) tempNote.textContent = "vs. pre-industrial";
      if (modelNote) modelNote.textContent = `Illustrative ensemble · ${layerLabels[layer]} · Sample data, not a forecast`;
    };

    const sync = () => {
      updateMetrics();
      draw(elapsed);
    };

    const syncPlayButton = () => {
      if (!playButton) return;
      const icon = playButton.querySelector("use");
      if (motionPreference.matches) {
        const atEnd = yearFloat >= 1;
        playButton.removeAttribute("aria-pressed");
        playButton.setAttribute("aria-label", atEnd ? "Restart model projection at 2026" : "Advance model projection to the next year");
        playButton.dataset.tooltip = atEnd ? "Restart projection" : "Advance one year";
        icon?.setAttribute("href", "#icon-step");
        return;
      }
      playButton.setAttribute("aria-pressed", String(playing));
      playButton.setAttribute("aria-label", playing ? "Pause model timeline" : "Play model timeline");
      playButton.dataset.tooltip = playing ? "Pause" : "Play projection";
      icon?.setAttribute("href", playing ? "#icon-pause" : "#icon-play");
    };

    const setPlaying = (nextPlaying) => {
      playing = nextPlaying;
      syncPlayButton();
    };

    const stopFrame = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const frame = (time) => {
      frameId = 0;
      if (document.hidden || !inView || motionPreference.matches) return;

      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
      previousTime = time;
      elapsed += delta;

      if (playing) {
        yearFloat = Math.min(1, yearFloat + delta * 0.042);
        updateMetrics();
        if (yearFloat >= 1) setPlaying(false);
      }

      draw(elapsed);
      frameId = window.requestAnimationFrame(frame);
    };

    const startFrame = () => {
      if (frameId || motionPreference.matches || document.hidden || !inView) return;
      previousTime = 0;
      frameId = window.requestAnimationFrame(frame);
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width || 600);
      height = Math.max(1, bounds.height || 340);
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      draw(elapsed);
    };

    scenarioButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (!scenarios[button.dataset.scenario]) return;
        scenario = button.dataset.scenario;
        scenarioButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        if (scenarioLabel) scenarioLabel.textContent = scenarios[scenario].name;
        lastDisplayedYear = -1;
        sync();
        if (announcement) {
          announcement.textContent = `${scenarios[scenario].name} scenario selected for ${lastDisplayedYear}.`;
        }
      });
    });

    layerButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (!layerLabels[button.dataset.layer]) return;
        layer = button.dataset.layer;
        layerButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        lastDisplayedYear = -1;
        sync();
        if (announcement) {
          announcement.textContent = `${layer[0].toUpperCase()}${layer.slice(1)} layer selected for ${lastDisplayedYear}.`;
        }
      });
    });

    timeline?.addEventListener("input", () => {
      setPlaying(false);
      yearFloat = clamp((Number(timeline.value) - 2026) / 74, 0, 1);
      lastDisplayedYear = -1;
      sync();
      syncPlayButton();
    });

    timeline?.addEventListener("change", () => {
      if (!announcement) return;
      announcement.textContent = `Projection set to ${timeline.value}, ${scenarios[scenario].name}, ${layer} layer.`;
    });

    playButton?.addEventListener("click", () => {
      if (motionPreference.matches) {
        yearFloat = yearFloat >= 1 ? 0 : Math.min(1, yearFloat + 0.12);
        lastDisplayedYear = -1;
        sync();
        syncPlayButton();
        if (announcement) {
          announcement.textContent = `Projection set to ${lastDisplayedYear}. Automatic motion is disabled by your reduced-motion preference.`;
        }
        return;
      }

      if (!playing && yearFloat >= 1) {
        yearFloat = 0;
        lastDisplayedYear = -1;
      }
      setPlaying(!playing);
      startFrame();
    });

    if ("ResizeObserver" in window) {
      new ResizeObserver(resize).observe(canvas);
    } else {
      window.addEventListener("resize", resize, { passive: true });
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
          if (inView) startFrame();
          else stopFrame();
        },
        { threshold: 0.01 },
      ).observe(canvas);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopFrame();
      else startFrame();
    });

    motionPreference.addEventListener("change", (event) => {
      if (event.matches) {
        setPlaying(false);
        stopFrame();
        elapsed = 0;
        draw(0);
      } else {
        syncPlayButton();
        startFrame();
      }
    });

    resize();
    updateMetrics();
    syncPlayButton();
    startFrame();

    return {
      sync,
      stop: () => {
        setPlaying(false);
        stopFrame();
      },
    };
  };

  const climateModel = initClimateModel();

  const billingButtons = Array.from(document.querySelectorAll("[data-billing]"));
  const priceValues = Array.from(document.querySelectorAll("[data-monthly][data-annual]"));
  const billingNotes = Array.from(document.querySelectorAll("[data-billing-note]"));

  billingButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const billing = button.dataset.billing === "annual" ? "annual" : "monthly";
      billingButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      priceValues.forEach((price) => {
        const amount = Number(price.dataset[billing]);
        if (!Number.isFinite(amount)) return;
        price.textContent = amount === 0 ? "$0" : `$${amount}`;
      });

      billingNotes.forEach((note) => {
        note.textContent = billing === "annual" ? "per seat / mo, billed annually" : "billed monthly";
      });
    });
  });

  const planLinks = Array.from(document.querySelectorAll("[data-plan]"));
  const planSummary = document.getElementById("plan-summary");
  const selectedPlan = document.getElementById("selected-plan");

  const selectPlan = (plan) => {
    if (planSummary) planSummary.textContent = plan;
    if (selectedPlan) selectedPlan.value = plan;
  };

  planLinks.forEach((link) => {
    link.addEventListener("click", () => selectPlan(link.dataset.plan));
  });

  const form = document.getElementById("request-form");
  const emailInput = document.getElementById("research-email");
  const formFields = document.getElementById("form-fields");
  const formError = document.getElementById("form-error");
  const formSuccess = document.getElementById("form-success");
  const successEmail = document.getElementById("success-email");
  const successPlan = document.getElementById("success-plan");
  const resetButton = document.getElementById("reset-form");

  const showFormError = (message) => {
    if (!formError || !emailInput) return;
    formError.textContent = message;
    formError.hidden = false;
    emailInput.setAttribute("aria-invalid", "true");
    emailInput.focus();
  };

  const clearFormError = () => {
    if (!formError || !emailInput) return;
    formError.textContent = "";
    formError.hidden = true;
    emailInput.removeAttribute("aria-invalid");
  };

  emailInput?.addEventListener("input", clearFormError);

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!emailInput || !selectedPlan) return;
    const email = emailInput.value.trim();

    if (!email) {
      showFormError("Enter your research email to continue.");
      return;
    }

    if (!emailInput.validity.valid) {
      showFormError("Enter a complete email address, such as you@institute.example.");
      return;
    }

    clearFormError();
    if (successEmail) successEmail.textContent = email;
    if (successPlan) successPlan.textContent = selectedPlan.value;
    if (formFields) formFields.hidden = true;
    if (formSuccess) {
      formSuccess.hidden = false;
      formSuccess.setAttribute("tabindex", "-1");
      formSuccess.focus({ preventScroll: true });
    }
  });

  resetButton?.addEventListener("click", () => {
    if (!emailInput) return;
    emailInput.value = "";
    clearFormError();
    if (formSuccess) formSuccess.hidden = true;
    if (formFields) formFields.hidden = false;
    emailInput.focus({ preventScroll: true });
  });

  window.addEventListener("pagehide", () => {
    climateModel.stop();
  });
})();
