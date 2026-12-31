(() => {
  "use strict";

  const RANGE_DATA = {
    "30d": {
      label: "November 2026",
      caption: "Nov 1–30, 2026",
      intervalNoun: "weeks",
      intervalSingular: "week",
      totalRevenue: 48260,
      metrics: {
        revenue: 48260,
        margin: 64.8,
        partners: 18,
        leads: 32
      },
      trends: {
        revenue: "+17.0%",
        margin: "+3.6 pts",
        partners: "+3",
        leads: "+6"
      },
      sparks: {
        revenue: [28, 36, 31, 48, 43, 58, 52, 71, 66, 92],
        margin: [42, 45, 43, 51, 49, 57, 55, 63, 68, 74],
        partners: [30, 30, 38, 38, 46, 46, 54, 62, 70, 78],
        leads: [22, 31, 27, 42, 38, 51, 47, 63, 58, 76]
      },
      chart: {
        labels: ["Nov 1", "Nov 8", "Nov 15", "Nov 22", "Nov 30"],
        values: [7.8, 9.4, 9.8, 10.2, 11.06],
        previous: [6.9, 7.6, 8.1, 8.7, 9.94]
      },
      channels: [
        { name: "Referral", detail: "Founder introductions", revenue: 20480, pipeline: 68000, conversion: 31.2, trend: "+18.4%" },
        { name: "Editorial", detail: "Journals & publications", revenue: 12640, pipeline: 42000, conversion: 24.8, trend: "+12.1%" },
        { name: "Partner", detail: "Studio collaborations", revenue: 9680, pipeline: 38000, conversion: 28.4, trend: "+26.8%" },
        { name: "Outbound", detail: "Considered outreach", revenue: 5460, pipeline: 26000, conversion: 16.9, trend: "−4.2%" }
      ],
      activities: [
        { brand: "Aster & Vale", action: "Brand system approved", meta: "$12,000 booked", time: "2h" },
        { brand: "Lowland Press", action: "Annual retainer renewed", meta: "12-month agreement", time: "1d" },
        { brand: "Goodmeasure", action: "Proposal accepted", meta: "$8,400 engagement", time: "2d" },
        { brand: "Stillform", action: "Discovery completed", meta: "Q1 pipeline", time: "4d" }
      ],
      referralShare: 42,
      note: "Referral work is doing the heavy lifting this month, while editorial introductions are opening better-fit conversations.",
      pulse: "Three new conversations and one renewal this month.",
      chartNote: "Steady growth, with a strong final week."
    },
    "90d": {
      label: "October–December 2026",
      caption: "Oct 3–Dec 30, 2026",
      intervalNoun: "weeks",
      intervalSingular: "week",
      totalRevenue: 132840,
      metrics: {
        revenue: 132840,
        margin: 66.1,
        partners: 22,
        leads: 79
      },
      trends: {
        revenue: "+15.6%",
        margin: "+4.2 pts",
        partners: "+5",
        leads: "+14"
      },
      sparks: {
        revenue: [24, 32, 29, 41, 38, 52, 48, 63, 59, 84],
        margin: [40, 44, 42, 48, 51, 54, 58, 62, 66, 71],
        partners: [25, 31, 37, 37, 44, 50, 56, 62, 69, 81],
        leads: [20, 28, 25, 39, 35, 48, 44, 57, 66, 88]
      },
      chart: {
        labels: ["Oct 3", "Oct 10", "Oct 17", "Oct 24", "Oct 31", "Nov 7", "Nov 14", "Nov 21", "Nov 28", "Dec 5", "Dec 12", "Dec 19", "Dec 26"],
        values: [6.4, 7, 7.6, 8.2, 8.8, 9.4, 10, 10.6, 11.2, 12, 12.8, 13.6, 15.24],
        previous: [6.4, 6.8, 7.2, 7.6, 8, 8.4, 8.8, 9.2, 9.6, 10, 10.4, 10.8, 11.7]
      },
      channels: [
        { name: "Referral", detail: "Founder introductions", revenue: 54240, pipeline: 182000, conversion: 33, trend: "+21.2%" },
        { name: "Editorial", detail: "Journals & publications", revenue: 33760, pipeline: 114000, conversion: 26.2, trend: "+9.7%" },
        { name: "Partner", detail: "Studio collaborations", revenue: 28960, pipeline: 98000, conversion: 29.8, trend: "+24.6%" },
        { name: "Outbound", detail: "Considered outreach", revenue: 15880, pipeline: 62000, conversion: 17.4, trend: "+2.8%" }
      ],
      activities: [
        { brand: "Fablework", action: "Identity program launched", meta: "$18,500 phase one", time: "Dec 28" },
        { brand: "Common Day", action: "Retainer expanded", meta: "+$3,200 / month", time: "Dec 19" },
        { brand: "Aster & Vale", action: "Packaging direction approved", meta: "$12,000 booked", time: "Dec 11" },
        { brand: "Northline", action: "New partnership opened", meta: "Shared prospect list", time: "Nov 30" }
      ],
      referralShare: 41,
      note: "Partner collaborations are becoming a reliable second engine, with stronger proposals and less time spent chasing cold leads.",
      pulse: "Four active collaborations and two expanded retainers this quarter.",
      chartNote: "Momentum built every week, ending with the strongest period."
    },
    "12m": {
      label: "January–December 2026",
      caption: "Jan 1–Dec 30, 2026",
      intervalNoun: "months",
      intervalSingular: "month",
      totalRevenue: 466400,
      metrics: {
        revenue: 466400,
        margin: 67.4,
        partners: 26,
        leads: 184
      },
      trends: {
        revenue: "+18.9%",
        margin: "+5.1 pts",
        partners: "+9",
        leads: "+41"
      },
      sparks: {
        revenue: [22, 28, 26, 38, 43, 48, 45, 59, 64, 72, 81, 96],
        margin: [38, 41, 44, 43, 49, 52, 55, 58, 61, 65, 69, 76],
        partners: [18, 24, 29, 34, 39, 44, 49, 55, 61, 68, 76, 88],
        leads: [16, 23, 29, 34, 31, 43, 49, 55, 63, 70, 79, 94]
      },
      chart: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        values: [24.5, 26.2, 29.8, 31.4, 34.6, 36.8, 35.2, 41.6, 44.8, 47.2, 52.6, 61.7],
        previous: [26.5, 28, 29.4, 30.6, 31.8, 32.5, 33.2, 34.1, 35, 36.4, 37.2, 37.4]
      },
      channels: [
        { name: "Referral", detail: "Founder introductions", revenue: 191200, pipeline: 620000, conversion: 34.1, trend: "+23.8%" },
        { name: "Editorial", detail: "Journals & publications", revenue: 128600, pipeline: 410000, conversion: 27.4, trend: "+11.5%" },
        { name: "Partner", detail: "Studio collaborations", revenue: 101800, pipeline: 350000, conversion: 31.2, trend: "+28.1%" },
        { name: "Outbound", detail: "Considered outreach", revenue: 44800, pipeline: 220000, conversion: 18.6, trend: "+6.4%" }
      ],
      activities: [
        { brand: "Lowland Press", action: "Annual retainer renewed", meta: "12-month agreement", time: "Dec 22" },
        { brand: "Goodmeasure", action: "Second engagement signed", meta: "$16,200 program", time: "Dec 11" },
        { brand: "Stillform", action: "Studio partnership formed", meta: "Joint winter series", time: "Nov 26" },
        { brand: "Fablework", action: "Identity program launched", meta: "$18,500 phase one", time: "Nov 08" }
      ],
      referralShare: 41,
      note: "A year of careful positioning compounded: referral now leads the mix, and the studio can be more selective about new work.",
      pulse: "Nine new partners joined the roster over the year.",
      chartNote: "A calm, compounding year with a decisive second-half lift."
    }
  };

  const CHANNELS = ["Referral", "Editorial", "Partner", "Outbound"];
  const currencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  });
  const integerFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const state = {
    range: "30d",
    displayed: { revenue: 0, margin: 0, partners: 0, leads: 0 },
    chartValues: null,
    chartPrevious: null,
    chartScale: 10,
    chartPoints: [],
    chartFrame: 0,
    channelFrames: new Map(),
    metricFrames: new Map(),
    width: 0,
    height: 0,
    activeIndex: 0,
    reduceMotion: motionQuery.matches
  };

  const elements = {
    stage: document.getElementById("chart-stage"),
    svg: document.getElementById("revenue-chart"),
    grid: document.getElementById("chart-grid"),
    line: document.getElementById("revenue-line"),
    area: document.getElementById("revenue-area"),
    comparison: document.getElementById("comparison-path"),
    dots: document.getElementById("chart-dots"),
    activeGuide: document.getElementById("active-guide"),
    activeDot: document.getElementById("active-dot"),
    tooltip: document.getElementById("chart-tooltip"),
    tooltipLabel: document.querySelector("#chart-tooltip .tooltip-label"),
    tooltipValue: document.querySelector("#chart-tooltip strong"),
    tooltipComparison: document.querySelector("#chart-tooltip .tooltip-comparison"),
    chartTitle: document.getElementById("chart-title"),
    chartDescription: document.getElementById("chart-description"),
    chartTotal: document.getElementById("chart-total"),
    chartInterval: document.getElementById("chart-interval"),
    chartNote: document.getElementById("chart-note"),
    periodCaption: document.getElementById("period-caption"),
    activityList: document.getElementById("activity-list"),
    activityCount: document.getElementById("activity-count"),
    activitySummary: document.getElementById("activity-summary"),
    channelRows: document.getElementById("channel-rows"),
    insightCopy: document.getElementById("insight-copy"),
    insightValue: document.getElementById("insight-value"),
    liveRegion: document.getElementById("live-region")
  };

  const easeOutCubic = (progress) => 1 - Math.pow(1 - progress, 3);
  const clamp = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, value));

  function formatCurrency(value) {
    return currencyFormatter.format(value);
  }

  function formatAxisCurrency(value) {
    if (value === 0) return "$0";
    if (value >= 1) return `$${Number(value.toFixed(1))}k`;
    return `$${Math.round(value * 1000)}`;
  }

  function formatMetric(key, value) {
    if (key === "margin") return value.toFixed(1);
    return integerFormatter.format(Math.round(value));
  }

  function niceMaximum(value) {
    if (value <= 0) return 10;
    const magnitude = Math.pow(10, Math.floor(Math.log10(value)));
    const fraction = value / magnitude;
    const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
    const step = steps.find((candidate) => fraction <= candidate) || 10;
    return step * magnitude;
  }

  function resample(values, targetLength) {
    if (!values || values.length === 0) return Array(targetLength).fill(0);
    if (values.length === targetLength) return [...values];
    if (values.length === 1) return Array(targetLength).fill(values[0]);
    return Array.from({ length: targetLength }, (_, index) => {
      const position = (index / (targetLength - 1)) * (values.length - 1);
      const lower = Math.floor(position);
      const upper = Math.min(values.length - 1, lower + 1);
      const mix = position - lower;
      return values[lower] + (values[upper] - values[lower]) * mix;
    });
  }

  function smoothPath(points) {
    if (points.length === 0) return "";
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
    let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
    for (let index = 0; index < points.length - 1; index += 1) {
      const before = points[index - 1] || points[index];
      const start = points[index];
      const end = points[index + 1];
      const after = points[index + 2] || end;
      const controlOneX = start.x + (end.x - before.x) / 6;
      const controlOneY = start.y + (end.y - before.y) / 6;
      const controlTwoX = end.x - (after.x - start.x) / 6;
      const controlTwoY = end.y - (after.y - start.y) / 6;
      path += ` C ${controlOneX.toFixed(2)} ${controlOneY.toFixed(2)}, ${controlTwoX.toFixed(2)} ${controlTwoY.toFixed(2)}, ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
    }
    return path;
  }

  function chartPadding() {
    return {
      left: state.width < 420 ? 40 : 48,
      right: state.width < 420 ? 10 : 14,
      top: 18,
      bottom: 35
    };
  }

  function pointsFor(values) {
    const padding = chartPadding();
    const usableWidth = Math.max(1, state.width - padding.left - padding.right);
    const usableHeight = Math.max(1, state.height - padding.top - padding.bottom);
    return values.map((value, index) => ({
      x: padding.left + (index / Math.max(1, values.length - 1)) * usableWidth,
      y: padding.top + (1 - value / state.chartScale) * usableHeight
    }));
  }

  function renderGrid(data) {
    const padding = chartPadding();
    const baseline = state.height - padding.bottom;
    const labelIndices = Array.from(new Set([
      0,
      Math.round((data.chart.labels.length - 1) * 0.25),
      Math.round((data.chart.labels.length - 1) * 0.5),
      Math.round((data.chart.labels.length - 1) * 0.75),
      data.chart.labels.length - 1
    ]));
    let markup = "";

    for (let index = 0; index <= 4; index += 1) {
      const value = (state.chartScale / 4) * index;
      const y = padding.top + (1 - index / 4) * (baseline - padding.top);
      markup += `<line x1="${padding.left}" y1="${y.toFixed(2)}" x2="${state.width - padding.right}" y2="${y.toFixed(2)}" data-baseline="${index === 0}"></line>`;
      markup += `<text x="${padding.left - 10}" y="${(y + 3).toFixed(2)}" text-anchor="end">${formatAxisCurrency(value)}</text>`;
    }

    labelIndices.forEach((labelIndex) => {
      const x = padding.left + (labelIndex / Math.max(1, data.chart.labels.length - 1)) * (state.width - padding.left - padding.right);
      const anchor = labelIndex === 0 ? "start" : labelIndex === data.chart.labels.length - 1 ? "end" : "middle";
      markup += `<text x="${x.toFixed(2)}" y="${state.height - 9}" text-anchor="${anchor}">${data.chart.labels[labelIndex]}</text>`;
    });

    elements.grid.innerHTML = markup;
  }

  function drawChart() {
    if (!state.chartValues || !state.chartPrevious || state.width === 0) return;
    const points = pointsFor(state.chartValues);
    const previousPoints = pointsFor(state.chartPrevious);
    const padding = chartPadding();
    const baseline = state.height - padding.bottom;
    const linePath = smoothPath(points);
    const areaPath = points.length > 1
      ? `${linePath} L ${points[points.length - 1].x.toFixed(2)} ${baseline.toFixed(2)} L ${points[0].x.toFixed(2)} ${baseline.toFixed(2)} Z`
      : "";

    state.chartPoints = points;
    elements.line.setAttribute("d", linePath);
    elements.area.setAttribute("d", areaPath);
    elements.comparison.setAttribute("d", smoothPath(previousPoints));
    elements.dots.innerHTML = points.map((point, index) => (
      `<circle cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="${state.width < 420 ? 2.6 : 3.2}" fill="#fbfaf6" stroke="#284dff" stroke-width="2"></circle>`
    )).join("");
    updateActiveVisual(false);
  }

  function animateChartTo(targetValues, targetPrevious, duration = 720) {
    window.cancelAnimationFrame(state.chartFrame);
    const startValues = resample(state.chartValues || targetValues.map(() => 0), targetValues.length);
    const startPrevious = resample(state.chartPrevious || targetPrevious.map(() => 0), targetPrevious.length);
    const startTime = performance.now();

    function frame(now) {
      const progress = clamp((now - startTime) / duration, 0, 1);
      const eased = easeOutCubic(progress);
      state.chartValues = startValues.map((value, index) => value + (targetValues[index] - value) * eased);
      state.chartPrevious = startPrevious.map((value, index) => value + (targetPrevious[index] - value) * eased);
      drawChart();
      if (progress < 1) {
        state.chartFrame = window.requestAnimationFrame(frame);
      } else {
        state.chartValues = [...targetValues];
        state.chartPrevious = [...targetPrevious];
        drawChart();
      }
    }

    state.chartFrame = window.requestAnimationFrame(frame);
  }

  function setChartData(data, initial, animate) {
    state.width = elements.stage.clientWidth;
    state.height = elements.stage.clientHeight;
    if (state.width === 0 || state.height === 0) return;

    elements.svg.setAttribute("viewBox", `0 0 ${state.width} ${state.height}`);
    state.chartScale = niceMaximum(Math.max(...data.chart.values, ...data.chart.previous));
    state.activeIndex = data.chart.values.length - 1;
    hideTooltip();
    renderGrid(data);

    window.cancelAnimationFrame(state.chartFrame);
    if (initial || !animate || state.reduceMotion) {
      state.chartValues = initial && animate && !state.reduceMotion
        ? data.chart.values.map(() => 0)
        : [...data.chart.values];
      state.chartPrevious = initial && animate && !state.reduceMotion
        ? data.chart.previous.map(() => 0)
        : [...data.chart.previous];
      drawChart();
      if (initial && animate && !state.reduceMotion) {
        animateChartTo(data.chart.values, data.chart.previous, 900);
      }
    } else {
      animateChartTo(data.chart.values, data.chart.previous);
    }
  }

  function resizeChart() {
    const width = elements.stage.clientWidth;
    const height = elements.stage.clientHeight;
    if (width === state.width && height === state.height) return;
    window.cancelAnimationFrame(state.chartFrame);
    state.width = width;
    state.height = height;
    if (!width || !height) return;
    const data = RANGE_DATA[state.range];
    state.chartValues = [...data.chart.values];
    state.chartPrevious = [...data.chart.previous];
    state.chartScale = niceMaximum(Math.max(...data.chart.values, ...data.chart.previous));
    state.activeIndex = Math.min(state.activeIndex, data.chart.values.length - 1);
    elements.svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    renderGrid(data);
    drawChart();
    if (document.activeElement === elements.stage) showTooltip();
  }

  function nearestPoint(event) {
    const bounds = elements.stage.getBoundingClientRect();
    const pointerX = clamp(event.clientX - bounds.left, 0, bounds.width);
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    state.chartPoints.forEach((point, index) => {
      const distance = Math.abs(point.x - pointerX);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    return nearestIndex;
  }

  function updateActiveVisual(visible) {
    const point = state.chartPoints[state.activeIndex];
    if (!point) return;
    const padding = chartPadding();
    elements.activeDot.setAttribute("cx", point.x.toFixed(2));
    elements.activeDot.setAttribute("cy", point.y.toFixed(2));
    elements.activeDot.setAttribute("visibility", visible ? "visible" : "hidden");
    elements.activeGuide.setAttribute("x1", point.x.toFixed(2));
    elements.activeGuide.setAttribute("x2", point.x.toFixed(2));
    elements.activeGuide.setAttribute("y1", padding.top);
    elements.activeGuide.setAttribute("y2", state.height - padding.bottom);
    elements.activeGuide.setAttribute("visibility", visible ? "visible" : "hidden");
  }

  function showTooltip() {
    if (!state.chartPoints.length) return;
    const data = RANGE_DATA[state.range];
    const point = state.chartPoints[state.activeIndex];
    const value = data.chart.values[state.activeIndex] * 1000;
    const previous = data.chart.previous[state.activeIndex] * 1000;
    const difference = previous > 0 ? ((value - previous) / previous) * 100 : 0;
    const sign = difference >= 0 ? "+" : "−";
    const label = data.chart.labels[state.activeIndex];
    const halfTooltip = window.innerWidth <= 480 ? 82 : 92;
    const tooltipX = clamp(point.x, halfTooltip, Math.max(halfTooltip, state.width - halfTooltip));

    updateActiveVisual(true);
    elements.tooltipLabel.textContent = data.intervalSingular === "month" ? label : `Week of ${label}`;
    elements.tooltipValue.textContent = formatCurrency(value);
    elements.tooltipComparison.textContent = `${sign}${Math.abs(difference).toFixed(1)}% vs previous`;
    elements.tooltip.style.setProperty("--tooltip-x", `${tooltipX}px`);
    elements.tooltip.style.setProperty("--tooltip-y", `${point.y}px`);
    elements.tooltip.classList.toggle("is-below", point.y < 105);
    elements.tooltip.hidden = false;
  }

  function hideTooltip() {
    elements.tooltip.hidden = true;
    updateActiveVisual(false);
  }

  function setActivePoint(index, options = {}) {
    const { visible = true, announce = false } = options;
    state.activeIndex = clamp(index, 0, state.chartPoints.length - 1);
    if (visible) showTooltip();
    if (announce) {
      const data = RANGE_DATA[state.range];
      const value = data.chart.values[state.activeIndex] * 1000;
      const previous = data.chart.previous[state.activeIndex] * 1000;
      const difference = previous > 0 ? ((value - previous) / previous) * 100 : 0;
      elements.liveRegion.textContent = `${data.chart.labels[state.activeIndex]}: ${formatCurrency(value)}, ${difference >= 0 ? "up" : "down"} ${Math.abs(difference).toFixed(1)} percent from the previous period.`;
    }
  }

  function animateMetric(key, target, animate) {
    const element = document.querySelector(`[data-counter="${key}"]`);
    const from = state.displayed[key] || 0;
    window.cancelAnimationFrame(state.metricFrames.get(key));

    if (!animate || state.reduceMotion) {
      state.displayed[key] = target;
      element.textContent = formatMetric(key, target);
      return;
    }

    const startTime = performance.now();
    const duration = 760;
    function frame(now) {
      const progress = clamp((now - startTime) / duration, 0, 1);
      const value = from + (target - from) * easeOutCubic(progress);
      state.displayed[key] = value;
      element.textContent = formatMetric(key, value);
      if (progress < 1) {
        state.metricFrames.set(key, window.requestAnimationFrame(frame));
      } else {
        state.displayed[key] = target;
        element.textContent = formatMetric(key, target);
      }
    }
    state.metricFrames.set(key, window.requestAnimationFrame(frame));
  }

  function prepareSparklines() {
    document.querySelectorAll("[data-spark]").forEach((sparkline) => {
      if (sparkline.childElementCount > 0) return;
      for (let index = 0; index < 10; index += 1) {
        sparkline.appendChild(document.createElement("span"));
      }
    });
  }

  function renderSparklines(data) {
    Object.entries(data.sparks).forEach(([key, values]) => {
      const sparkline = document.querySelector(`[data-spark="${key}"]`);
      const minimum = Math.min(...values);
      const maximum = Math.max(...values);
      const spread = Math.max(1, maximum - minimum);
      Array.from(sparkline.children).forEach((bar, index) => {
        const normalized = (values[index] - minimum) / spread;
        bar.style.setProperty("--bar-height", `${18 + normalized * 82}%`);
      });
    });
  }

  function buildChannelRows() {
    elements.channelRows.innerHTML = CHANNELS.map((channel, index) => `
      <tr>
        <th scope="row">
          <span class="channel-name">
            <span class="channel-index" aria-hidden="true">0${index + 1}</span>
            <span class="channel-name-text">${channel}<small>${RANGE_DATA["30d"].channels[index].detail}</small></span>
          </span>
        </th>
        <td class="numeric channel-revenue" data-channel-revenue="${index}">$0</td>
        <td class="numeric channel-pipeline column-pipeline" data-channel-pipeline="${index}">$0</td>
        <td class="numeric column-conversion"><span class="conversion-pill" data-channel-conversion="${index}">0.0%</span></td>
        <td class="numeric"><span class="channel-trend" data-channel-trend="${index}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6"></path></svg><span>0.0%</span></span></td>
      </tr>
    `).join("");
  }

  function animateChannelValue(element, target, formatter, animate) {
    const key = element.dataset.channelRevenue !== undefined
      ? `revenue-${element.dataset.channelRevenue}`
      : `pipeline-${element.dataset.channelPipeline}`;
    window.cancelAnimationFrame(state.channelFrames.get(key));
    const from = Number(element.dataset.currentValue || 0);

    if (!animate || state.reduceMotion) {
      element.textContent = formatter(target);
      element.dataset.currentValue = String(target);
      return;
    }

    const startTime = performance.now();
    const duration = 680;
    function frame(now) {
      const progress = clamp((now - startTime) / duration, 0, 1);
      const value = from + (target - from) * easeOutCubic(progress);
      element.textContent = formatter(value);
      element.dataset.currentValue = String(value);
      if (progress < 1) {
        state.channelFrames.set(key, window.requestAnimationFrame(frame));
      } else {
        element.textContent = formatter(target);
        element.dataset.currentValue = String(target);
      }
    }
    state.channelFrames.set(key, window.requestAnimationFrame(frame));
  }

  function renderChannels(data, animate) {
    data.channels.forEach((channel, index) => {
      animateChannelValue(document.querySelector(`[data-channel-revenue="${index}"]`), channel.revenue, formatCurrency, animate);
      animateChannelValue(document.querySelector(`[data-channel-pipeline="${index}"]`), channel.pipeline, formatCurrency, animate);
      document.querySelector(`[data-channel-conversion="${index}"]`).textContent = `${channel.conversion.toFixed(1)}%`;
      const trend = document.querySelector(`[data-channel-trend="${index}"]`);
      trend.querySelector("span").textContent = channel.trend;
      trend.classList.toggle("is-negative", channel.trend.startsWith("−"));
    });
  }

  function renderActivities(data) {
    elements.activityList.innerHTML = data.activities.map((activity, index) => `
      <li class="activity-item" style="--delay: ${index * 55}ms">
        <span class="activity-dot" aria-hidden="true"></span>
        <div class="activity-body">
          <span class="activity-brand">${activity.brand}</span>
          <span class="activity-action">${activity.action}</span>
          <span class="activity-meta">${activity.meta}</span>
        </div>
        <span class="activity-time">${activity.time}</span>
      </li>
    `).join("");
    elements.activityCount.textContent = String(data.activities.length).padStart(2, "0");
    elements.activitySummary.textContent = data.pulse;
  }

  function updateDashboard({ initial = false, animate = true, announce = true } = {}) {
    const data = RANGE_DATA[state.range];
    document.querySelectorAll("[data-range]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.range === state.range));
    });

    elements.periodCaption.textContent = data.caption;
    elements.chartTotal.textContent = formatCurrency(data.totalRevenue);
    elements.chartInterval.textContent = `across ${data.chart.values.length} ${data.intervalNoun}`;
    elements.chartNote.textContent = data.chartNote;
    elements.chartTitle.textContent = `Revenue by ${data.intervalSingular} for ${data.label}`;
    elements.chartDescription.textContent = `${data.label} revenue totals ${formatCurrency(data.totalRevenue)} across ${data.chart.values.length} ${data.intervalNoun}. The solid cobalt line shows the current period and the dashed line shows the previous period.`;

    Object.entries(data.metrics).forEach(([key, value]) => animateMetric(key, value, animate));
    Object.entries(data.trends).forEach(([key, value]) => {
      document.querySelector(`[data-trend="${key}"] span`).textContent = value;
    });

    renderSparklines(data);
    renderChannels(data, animate);
    renderActivities(data);
    elements.insightCopy.textContent = data.note;
    elements.insightValue.textContent = `${data.referralShare}%`;
    setChartData(data, initial, animate);

    if (!initial) {
      elements.stage.classList.remove("is-drawing");
    } else if (animate && !state.reduceMotion) {
      elements.stage.classList.add("is-drawing");
    }

    if (announce && !initial) {
      elements.liveRegion.textContent = `Showing ${data.label}. Total revenue ${formatCurrency(data.totalRevenue)}. ${data.chartNote}`;
    }
  }

  document.querySelectorAll("[data-range]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.range === state.range) return;
      state.range = button.dataset.range;
      updateDashboard();
    });
  });

  elements.stage.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    setActivePoint(nearestPoint(event));
  });

  elements.stage.addEventListener("pointerleave", () => {
    if (document.activeElement !== elements.stage) hideTooltip();
  });

  elements.stage.addEventListener("pointerdown", (event) => {
    setActivePoint(nearestPoint(event), { announce: true });
    if (event.pointerType !== "mouse") {
      elements.stage.focus({ preventScroll: true });
    }
  });

  elements.stage.addEventListener("focus", showTooltip);
  elements.stage.addEventListener("blur", hideTooltip);

  elements.stage.addEventListener("keydown", (event) => {
    const lastIndex = state.chartPoints.length - 1;
    let nextIndex = state.activeIndex;
    if (event.key === "ArrowLeft") nextIndex -= 1;
    else if (event.key === "ArrowRight") nextIndex += 1;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = lastIndex;
    else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActivePoint(state.activeIndex, { announce: true });
      return;
    } else if (event.key === "Escape") {
      hideTooltip();
      return;
    } else {
      return;
    }
    event.preventDefault();
    setActivePoint(nextIndex, { announce: true });
  });

  motionQuery.addEventListener("change", (event) => {
    state.reduceMotion = event.matches;
    if (state.reduceMotion) {
      state.metricFrames.forEach((frame) => window.cancelAnimationFrame(frame));
      state.channelFrames.forEach((frame) => window.cancelAnimationFrame(frame));
      window.cancelAnimationFrame(state.chartFrame);
      elements.stage.classList.remove("is-drawing");
      updateDashboard({ animate: false, announce: false });
    }
  });

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(resizeChart);
    resizeObserver.observe(elements.stage);
  } else {
    window.addEventListener("resize", resizeChart);
  }

  prepareSparklines();
  buildChannelRows();
  updateDashboard({ initial: true, animate: true, announce: false });
})();
