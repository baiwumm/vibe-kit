(() => {
  "use strict";

  const stage = document.querySelector(".stage");
  const track = document.querySelector(".scroll-track");
  const chapters = Array.from(document.querySelectorAll(".chapter"));
  const chapterLinks = Array.from(document.querySelectorAll("[data-chapter-link]"));
  const pauseButton = document.querySelector("#pause-button");
  const pauseLabel = document.querySelector("#pause-label");
  const replayButton = document.querySelector("#replay-button");
  const currentNumber = document.querySelector("#current-number");
  const announcement = document.querySelector("#chapter-announcement");
  const motionStatus = document.querySelector("#motion-status");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!stage || !track || chapters.length === 0) return;

  const chapterNames = ["Headwaters", "Pine pass", "Reed meadow", "Heron marsh", "Tidal reach"];
  const palettes = {
    skyTop: ["#f4eedf", "#ece9d8", "#f2e9cf", "#eadcc7", "#e7d5c7"],
    skyBottom: ["#e8dfc9", "#d8ddca", "#e5d9b7", "#d8c6ae", "#cbb6ad"],
    sun: ["#d4a14f", "#c8a05a", "#d3a047", "#c98753", "#b96f50"],
  };

  const toRgb = (hex) => [
    Number.parseInt(hex.slice(1, 3), 16),
    Number.parseInt(hex.slice(3, 5), 16),
    Number.parseInt(hex.slice(5, 7), 16),
  ];

  const colorStops = {
    skyTop: palettes.skyTop.map(toRgb),
    skyBottom: palettes.skyBottom.map(toRgb),
    sun: palettes.sun.map(toRgb),
  };

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const colorAt = (stops, progress) => {
    const position = clamp(progress, 0, 1) * (stops.length - 1);
    const index = Math.min(Math.floor(position), stops.length - 2);
    const amount = position - index;
    const from = stops[index];
    const to = stops[index + 1];
    const red = Math.round(from[0] + (to[0] - from[0]) * amount);
    const green = Math.round(from[1] + (to[1] - from[1]) * amount);
    const blue = Math.round(from[2] + (to[2] - from[2]) * amount);
    return `rgb(${red} ${green} ${blue})`;
  };

  let teardown = () => {};

  const initJourney = () => {
    if (motionPreference.matches) return;

    let trackTop = 0;
    let scrollRange = 1;
    let targetProgress = 0;
    let currentProgress = 0;
    let activeChapter = -1;
    let frameId = 0;
    let lastFrameTime = 0;
    let paused = false;

    const measure = () => {
      const rect = track.getBoundingClientRect();
      trackTop = rect.top + window.scrollY;
      scrollRange = Math.max(1, track.offsetHeight - window.innerHeight);
    };

    const readProgress = () => clamp((window.scrollY - trackTop) / scrollRange, 0, 1);

    const setChapter = (index) => {
      if (index === activeChapter) return;

      const previous = activeChapter;
      activeChapter = index;

      if (previous >= 0) chapters[previous].classList.remove("is-active");
      chapters[index].classList.add("is-active");

      for (let linkIndex = 0; linkIndex < chapterLinks.length; linkIndex += 1) {
        if (linkIndex === index) {
          chapterLinks[linkIndex].setAttribute("aria-current", "step");
        } else {
          chapterLinks[linkIndex].removeAttribute("aria-current");
        }
      }

      currentNumber.textContent = String(index + 1).padStart(2, "0");
      stage.dataset.chapter = String(index + 1);
      announcement.textContent = `Chapter ${index + 1} of ${chapters.length}: ${chapterNames[index]}.`;
    };

    const render = (progress) => {
      stage.style.setProperty("--progress", progress.toFixed(5));
      stage.style.setProperty("--sky-top", colorAt(colorStops.skyTop, progress));
      stage.style.setProperty("--sky-bottom", colorAt(colorStops.skyBottom, progress));
      stage.style.setProperty("--sun-color", colorAt(colorStops.sun, progress));
      setChapter(Math.min(chapters.length - 1, Math.floor(progress * chapters.length)));
    };

    const tick = (time) => {
      frameId = 0;
      const elapsed = lastFrameTime ? Math.min(time - lastFrameTime, 64) : 16.67;
      const blend = 1 - Math.pow(0.84, elapsed / 16.67);
      lastFrameTime = time;
      currentProgress += (targetProgress - currentProgress) * blend;

      if (Math.abs(targetProgress - currentProgress) < 0.00015) {
        currentProgress = targetProgress;
      }

      render(currentProgress);

      if (currentProgress !== targetProgress) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        lastFrameTime = 0;
      }
    };

    const requestTick = () => {
      if (!frameId) frameId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (paused) return;
      targetProgress = readProgress();
      requestTick();
    };

    const onResize = () => {
      measure();
      if (!paused) {
        targetProgress = readProgress();
        requestTick();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        lastFrameTime = 0;
      } else if (!paused) {
        targetProgress = readProgress();
        requestTick();
      }
    };

    const setPaused = (nextPaused) => {
      paused = nextPaused;
      stage.classList.toggle("is-paused", paused);
      pauseButton.setAttribute("aria-pressed", String(paused));
      pauseButton.setAttribute("aria-label", paused ? "Resume scene animation" : "Pause scene animation");
      pauseLabel.textContent = paused ? "Resume" : "Pause";
      motionStatus.textContent = paused ? "Scene animation paused. You can still scroll the page." : "Scene animation resumed.";

      if (paused) {
        targetProgress = currentProgress;
      } else {
        targetProgress = readProgress();
        requestTick();
      }
    };

    const onPauseClick = () => setPaused(!paused);

    const onReplayClick = () => {
      if (paused) setPaused(false);
      window.scrollTo({ top: trackTop, behavior: "smooth" });
    };

    const onChapterClick = (event) => {
      const button = event.currentTarget;
      const index = Number(button.dataset.chapterLink);
      if (!Number.isInteger(index) || index < 0 || index >= chapters.length) return;
      if (paused) setPaused(false);
      const destination = Math.ceil(trackTop + (index / chapters.length) * scrollRange);
      window.scrollTo({ top: destination, behavior: "smooth" });
    };

    measure();
    targetProgress = readProgress();
    currentProgress = targetProgress;
    render(currentProgress);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    pauseButton.addEventListener("click", onPauseClick);
    replayButton.addEventListener("click", onReplayClick);
    chapterLinks.forEach((button) => button.addEventListener("click", onChapterClick));

    teardown = () => {
      window.cancelAnimationFrame(frameId);
      stage.classList.remove("is-paused");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      pauseButton.removeEventListener("click", onPauseClick);
      replayButton.removeEventListener("click", onReplayClick);
      chapterLinks.forEach((button) => button.removeEventListener("click", onChapterClick));
      teardown = () => {};
    };
  };

  const onMotionPreferenceChange = () => {
    teardown();
    initJourney();
  };

  initJourney();
  motionPreference.addEventListener("change", onMotionPreferenceChange);
})();
