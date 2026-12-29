/* ==========================================================================
   Lanchao Tide Desk — Blueprint Ephemeris Watch
   Original harmonic tide & spherical-astronomy model. Zero dependencies.
   All stations, coordinates and observations are fictional.
   ========================================================================== */

(() => {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const DEG = Math.PI / 180;
  const STORAGE_KEY = 'lanchao-tide-desk:v1';
  const DATE_TEXT = '2026-12-29';
  const NOW_MIN = 22 * 60 + 30; // Night watch epoch 22:30 UTC+8

  // Shared solar & lunar ephemeris reference (fictional orbital elements for 2026-12-29)
  const SUN_DECL = -23.12; // degrees
  const MOON_DECL = 17.6; // degrees (high northern declination of the night)
  const MOON_PHASE_ANGLE = 141.5; // degrees -> waxing gibbous
  const MOON_ILLUM = (1 - Math.cos(MOON_PHASE_ANGLE * DEG)) / 2;

  const STATIONS = {
    lanchao: {
      id: 'lanchao',
      code: 'LC-01',
      shortName: 'Lanchao Cape',
      zhName: '澜汐岬主站',
      lat: 31.405,
      lon: 121.978,
      coordText: '31°24′18″N · 121°58′42″E',
      gaugeText: 'HARMONIC·SONAR',
      msl: 1.48, // mean sea level above chart datum (m)
      solarNoon: 11.86, // solar transit in local hours
      moonTransit: 22.15, // lunar upper transit in local hours (24.84h lunar day)
      // Harmonic constituents: [angular period (h), amplitude (m), phase lag (h)]
      constituents: [
        [12.4206, 1.54, 2.1], // M2 principal lunar semidiurnal
        [12.0, 0.42, 3.4], // S2 principal solar semidiurnal
        [23.9345, 0.31, 5.2], // K1 lunisolar diurnal
        [25.8193, 0.21, 7.6], // O1 lunar diurnal
        [6.2103, 0.12, 1.3], // M4 shallow-water quarter-diurnal
      ],
      windBase: 15,
      windDir: 42, // degrees NE monsoon
      surgeEvents: [
        { min: 85, amp: 0.28, sigma: 95 },
        { min: 765, amp: -0.22, sigma: 110 },
        { min: 1235, amp: 0.24, sigma: 90 },
      ],
      events: [
        { min: 85, code: 'SURGE-04', cat: 'storm', text: 'Positive meteorological surge on ebb crest', residual: 0.34, state: 'Surge' },
        { min: 240, code: 'GAU-11', cat: 'gauge', text: 'Acoustic beam echo compensation applied', residual: -0.04, state: 'Gauge' },
        { min: 385, code: 'RES-09', cat: 'watch', text: 'Spring tide peak exceeds synodic envelope', residual: 0.22, state: 'Watch' },
        { min: 585, code: 'GAU-15', cat: 'gauge', text: 'Staff gauge stilling-well drift check ±2 cm', residual: 0.02, state: 'Gauge' },
        { min: 765, code: 'SURGE-07', cat: 'storm', text: 'Negative pressure-drawdown trough residual', residual: -0.29, state: 'Surge' },
        { min: 985, code: 'RES-19', cat: 'watch', text: 'Shallow-water overtide M4 phase advance', residual: -0.21, state: 'Watch' },
        { min: 1235, code: 'SURGE-12', cat: 'storm', text: 'Squall line set-up along outer sill', residual: 0.26, state: 'Surge' },
      ],
      defaultNote: '',
    },
    heiyu: {
      id: 'heiyu',
      code: 'HY-02',
      shortName: 'Heiyu Reef',
      zhName: '黑屿礁外海站',
      lat: 30.872,
      lon: 122.614,
      coordText: '30°52′19″N · 122°36′50″E',
      gaugeText: 'RADAR·GNSS',
      msl: 1.72,
      solarNoon: 11.82,
      moonTransit: 21.72,
      constituents: [
        [12.4206, 1.78, 1.35],
        [12.0, 0.36, 2.5],
        [23.9345, 0.24, 4.4],
        [25.8193, 0.18, 6.9],
        [6.2103, 0.15, 2.2],
      ],
      windBase: 19,
      windDir: 58,
      surgeEvents: [
        { min: 315, amp: 0.29, sigma: 100 },
        { min: 980, amp: 0.32, sigma: 105 },
      ],
      events: [
        { min: 120, code: 'GAU-03', cat: 'gauge', text: 'GNSS tide gauge baseline re-zeroed', residual: 0.03, state: 'Gauge' },
        { min: 315, code: 'SURGE-02', cat: 'storm', text: 'Swell group set-up on windward reef shelf', residual: 0.29, state: 'Surge' },
        { min: 495, code: 'RES-06', cat: 'watch', text: 'Low water slack shorter than harmonic model', residual: -0.22, state: 'Watch' },
        { min: 720, code: 'GAU-08', cat: 'gauge', text: 'Radar wave ranger vertical drift 1.8 cm', residual: -0.018, state: 'Gauge' },
        { min: 980, code: 'SURGE-11', cat: 'storm', text: 'Outer bar resonance amplitude gain', residual: 0.36, state: 'Surge' },
        { min: 1190, code: 'RES-14', cat: 'watch', text: 'Diurnal inequality above nightly median', residual: 0.19, state: 'Watch' },
      ],
      defaultNote: '',
    },
    shuangyu: {
      id: 'shuangyu',
      code: 'SY-03',
      shortName: 'Shuangyu Pier',
      zhName: '双鱼埠河口站',
      lat: 31.118,
      lon: 121.552,
      coordText: '31°07′05″N · 121°33′07″E',
      gaugeText: 'BUBBLER·RADAR',
      msl: 1.35,
      solarNoon: 11.91,
      moonTransit: 22.58,
      constituents: [
        [12.4206, 1.31, 3.55],
        [12.0, 0.39, 4.3],
        [23.9345, 0.36, 3.1],
        [25.8193, 0.24, 8.4],
        [6.2103, 0.19, 0.8],
      ],
      windBase: 11,
      windDir: 25,
      surgeEvents: [
        { min: 445, amp: -0.27, sigma: 95 },
        { min: 1110, amp: 0.31, sigma: 110 },
      ],
      events: [
        { min: 160, code: 'RES-02', cat: 'watch', text: 'Estuarine river discharge offset on flood', residual: -0.2, state: 'Watch' },
        { min: 310, code: 'GAU-05', cat: 'gauge', text: 'Bubbler purge cycle completed nominal', residual: -0.015, state: 'Gauge' },
        { min: 445, code: 'SURGE-06', cat: 'storm', text: 'Freshwater head depresses tide gauge head', residual: -0.27, state: 'Surge' },
        { min: 670, code: 'RES-10', cat: 'watch', text: 'Tidal bore front arrival 11 min early', residual: 0.23, state: 'Watch' },
        { min: 915, code: 'GAU-13', cat: 'gauge', text: 'Sensor housing bio-fouling inspection due', residual: 0.035, state: 'Gauge' },
        { min: 1110, code: 'SURGE-16', cat: 'storm', text: 'Local wind set-up against inner training wall', residual: 0.31, state: 'Surge' },
      ],
      defaultNote: '',
    },
  };

  // ---------- Math helpers ----------

  const mod = (n, m) => ((n % m) + m) % m;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  function fmtTime(minutes) {
    const total = Math.round(mod(minutes, 1440));
    const h = Math.floor(total / 60);
    const m = total % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  function fmtDuration(mins) {
    const abs = Math.round(Math.abs(mins));
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    if (h === 0) return `${m}m`;
    if (m === 0) return `${h}h`;
    return `${h}h ${String(m).padStart(2, '0')}m`;
  }

  function fmtSigned(value, digits = 2) {
    const s = Math.abs(value).toFixed(digits);
    return `${value >= 0 ? '+' : '−'}${s}`;
  }

  // Harmonic tide in metres relative to chart datum (m)
  function tideAt(station, tMin) {
    const hours = mod(tMin, 1440) / 60;
    let h = station.msl;
    for (const [period, amp, lag] of station.constituents) {
      h += amp * Math.cos(((hours - lag) * 2 * Math.PI) / period);
    }
    for (const ev of station.surgeEvents) {
      const d = (mod(tMin - ev.min + 720, 1440) - 720) / ev.sigma;
      h += ev.amp * Math.exp(-0.5 * d * d);
    }
    return h;
  }

  // Spherical astronomy: altitude (deg) and azimuth (deg clockwise from North)
  // Hour angle is kept continuous (no modulo folding) so pre-transit times stay negative.
  function bodyPosition(station, tMin, isSun) {
    const transitMin = (isSun ? station.solarNoon : station.moonTransit) * 60;
    const dayLength = isSun ? 1440 : 24.84 * 60;
    const haRad = ((tMin - transitMin) / dayLength) * 2 * Math.PI;
    const phi = station.lat * DEG;
    const dec = (isSun ? SUN_DECL : MOON_DECL) * DEG;

    const sinAlt = Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(haRad);
    const alt = Math.asin(clamp(sinAlt, -1, 1)) / DEG;

    // Azimuth measured clockwise from true North
    const azRad = Math.atan2(
      Math.sin(haRad),
      Math.cos(haRad) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi),
    );
    const az = mod(azRad / DEG + 180, 360);
    return { alt, az };
  }

  // Find roots of f(t) = target over 0..1440 (step 2 min + bisection)
  function findCrossings(fn, target = 0) {
    const roots = [];
    const step = 2;
    let prevT = 0;
    let prevF = fn(0) - target;
    for (let t = step; t <= 1440; t += step) {
      const f = fn(t) - target;
      if ((prevF <= 0 && f > 0) || (prevF >= 0 && f < 0)) {
        let a = prevT;
        let b = t;
        let fa = prevF;
        for (let i = 0; i < 20; i += 1) {
          const mid = (a + b) / 2;
          const fm = fn(mid) - target;
          if ((fa <= 0 && fm <= 0) || (fa >= 0 && fm >= 0)) {
            a = mid;
            fa = fm;
          } else {
            b = mid;
          }
        }
        roots.push((a + b) / 2);
      }
      prevT = t;
      prevF = f;
    }
    return roots;
  }

  // Extract twilight intervals from solar altitude thresholds
  function computeSolarIntervals(station) {
    const sunFn = (t) => bodyPosition(station, t, true).alt;
    const astro = findCrossings(sunFn, -18);
    const naut = findCrossings(sunFn, -12);
    const civil = findCrossings(sunFn, -6);
    const horizon = findCrossings(sunFn, 0);

    // Build sun altitude samples on a 5-minute grid to classify sky states
    const intervals = [];
    let segStart = 0;
    let segType = classifySky(sunFn(0));
    for (let t = 5; t <= 1440; t += 5) {
      const type = classifySky(sunFn(t));
      if (type !== segType) {
        intervals.push({ start: segStart, end: t, type: segType });
        segStart = t;
        segType = type;
      }
    }
    intervals.push({ start: segStart, end: 1440, type: segType });

    const isDay = (t) => sunFn(t) > 0;
    const rises = horizon.filter((t) => {
      const after = sunFn(Math.min(1440, t + 6));
      return after > 0 || (!isDay(Math.max(0, t - 6)) && isDay(t + 6));
    });
    const sets = horizon.filter((t) => {
      const before = sunFn(Math.max(0, t - 6));
      return before > 0 && !isDay(t + 6);
    });

    return { intervals, astro, naut, civil, sunrise: rises[0] ?? null, sunset: sets[0] ?? null };
  }

  function classifySky(alt) {
    if (alt >= 0) return 'day';
    if (alt >= -6) return 'civil';
    if (alt >= -12) return 'naut';
    if (alt >= -18) return 'astro';
    return 'night';
  }

  function computeTideExtrema(station) {
    const extrema = [];
    for (let m = 1; m < 1439; m += 1) {
      const a = tideAt(station, m - 1);
      const b = tideAt(station, m);
      const c = tideAt(station, m + 1);
      if (b > a && b >= c) extrema.push({ min: m, height: b, type: 'HW' });
      if (b < a && b <= c) extrema.push({ min: m, height: b, type: 'LW' });
    }
    return extrema;
  }

  function moonEvents(station) {
    // Scan a 48h window and report the nearest rise/set events relative to local day (may cross midnight)
    const altFn = (t) => bodyPosition(station, t, false).alt;
    const roots = findCrossingsRange(altFn, 0, -360, 1800);
    let rise = null;
    let set = null;
    const rises = [];
    const sets = [];
    for (const r of roots) {
      if (altFn(r + 10) > altFn(r - 10)) rises.push(r);
      else sets.push(r);
    }
    rise = rises.length ? rises.find((r) => r >= 0 && r <= 1440) ?? rises[0] : null;
    set = sets.length ? sets.find((r) => r >= 0 && r <= 1440) ?? sets[0] : null;
    return { rise, set };
  }

  function findCrossingsRange(fn, target, startMin, endMin) {
    const roots = [];
    const step = 2;
    let prevT = startMin;
    let prevF = fn(prevT) - target;
    for (let t = startMin + step; t <= endMin; t += step) {
      const f = fn(t) - target;
      if ((prevF <= 0 && f > 0) || (prevF >= 0 && f < 0)) {
        let a = prevT;
        let b = t;
        let fa = prevF;
        for (let i = 0; i < 20; i += 1) {
          const mid = (a + b) / 2;
          const fm = fn(mid) - target;
          if ((fa <= 0 && fm <= 0) || (fa >= 0 && fm >= 0)) {
            a = mid;
            fa = fm;
          } else {
            b = mid;
          }
        }
        roots.push((a + b) / 2);
      }
      prevT = t;
      prevF = f;
    }
    return roots;
  }

  function windAt(station, tMin) {
    const h = mod(tMin, 1440) / 60;
    const speed =
      station.windBase +
      4.2 * Math.sin((h / 24) * Math.PI * 4 + 0.7) +
      2.3 * Math.cos((h / 24) * Math.PI * 9);
    const dir = mod(station.windDir + 22 * Math.sin((h / 24) * Math.PI * 2 - 0.4), 360);
    return { speed, dir };
  }

  function cloudAt(station, tMin) {
    const h = mod(tMin, 1440) / 60;
    const base = station.id === 'heiyu' ? 58 : station.id === 'shuangyu' ? 52 : 42;
    const v =
      base +
      24 * Math.sin((h / 24) * Math.PI * 3 - 0.9) +
      12 * Math.cos((h / 24) * Math.PI * 7 + 1.2);
    return clamp(Math.round(v), 4, 98);
  }

  // ---------- SVG helpers ----------

  function svgEl(tag, attrs = {}, parent = null) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      el.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(el);
    return el;
  }

  function svgText(parent, x, y, text, attrs = {}) {
    const el = svgEl('text', { x, y, ...attrs }, parent);
    el.textContent = text;
    return el;
  }

  function pathFromPoints(points) {
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ');
  }

  // ---------- Application state ----------

  const DEFAULT_LAYERS = Object.freeze({
    tide: true,
    lunar: true,
    solar: true,
    wind: false,
    cloud: false,
    twilight: true,
  });

  const state = {
    stationId: 'lanchao',
    cursorA: NOW_MIN, // 22:30
    cursorB: null,
    layers: { ...DEFAULT_LAYERS },
    bodies: { moon: true, sun: true },
    filter: 'all',
    selectedEvent: null,
    notes: {},
  };

  function loadPersisted() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object') return;
      if (saved.stationId && STATIONS[saved.stationId]) state.stationId = saved.stationId;
      if (saved.layers && typeof saved.layers === 'object') {
        for (const k of Object.keys(DEFAULT_LAYERS)) {
          if (typeof saved.layers[k] === 'boolean') state.layers[k] = saved.layers[k];
        }
      }
      if (saved.bodies && typeof saved.bodies === 'object') {
        if (typeof saved.bodies.moon === 'boolean') state.bodies.moon = saved.bodies.moon;
        if (typeof saved.bodies.sun === 'boolean') state.bodies.sun = saved.bodies.sun;
      }
      if (saved.notes && typeof saved.notes === 'object') {
        for (const [k, v] of Object.entries(saved.notes)) {
          if (STATIONS[k] && typeof v === 'string') state.notes[k] = v.slice(0, 180);
        }
      }
    } catch {
      // Local storage may be unavailable (private mode / sandbox); run in memory.
    }
  }

  function persist() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          stationId: state.stationId,
          layers: state.layers,
          bodies: state.bodies,
          notes: state.notes,
        }),
      );
    } catch {
      // Ignore storage failures silently.
    }
  }

  const $ = (id) => document.getElementById(id);

  // Chart geometry in viewBox units (1000 x 372)
  // y=2..23 cursor plates; y=24..40 vernier dimension bracket; PLOT y=52..316; axis labels y=335 / 349
  const PLOT = Object.freeze({ L: 58, R: 946, T: 52, B: 316, tideMin: -1, tideMax: 4.5, altMin: -30, altMax: 90 });

  const xOf = (min) => PLOT.L + (clamp(min, 0, 1440) / 1440) * (PLOT.R - PLOT.L);
  const yTide = (h) => PLOT.B - ((h - PLOT.tideMin) / (PLOT.tideMax - PLOT.tideMin)) * (PLOT.B - PLOT.T);
  const yAlt = (a) => PLOT.B - ((a - PLOT.altMin) / (PLOT.altMax - PLOT.altMin)) * (PLOT.B - PLOT.T);

  let stationCache = {};

  function getStationData(station) {
    if (!stationCache[station.id]) {
      stationCache[station.id] = {
        solar: computeSolarIntervals(station),
        extrema: computeTideExtrema(station),
        moon: moonEvents(station),
      };
    }
    return stationCache[station.id];
  }

  // ---------- Main ephemeris chart ----------

  function renderChart(station, data) {
    const root = $('svg-root');
    root.replaceChildren();

    // Plot clip path
    const defs = svgEl('defs', {}, root);
    const clip = svgEl('clipPath', { id: 'plot-clip-dynamic' }, defs);
    svgEl('rect', { x: PLOT.L, y: PLOT.T, width: PLOT.R - PLOT.L, height: PLOT.B - PLOT.T }, clip);

    // Backing plate & coordinate grid (blueprint millimeter grid)
    svgEl('rect', { x: PLOT.L, y: PLOT.T, width: PLOT.R - PLOT.L, height: PLOT.B - PLOT.T, fill: '#0b315d' }, root);
    svgEl('rect', { x: PLOT.L, y: PLOT.T, width: PLOT.R - PLOT.L, height: PLOT.B - PLOT.T, fill: 'url(#grid-minor)' }, root);
    svgEl('rect', { x: PLOT.L, y: PLOT.T, width: PLOT.R - PLOT.L, height: PLOT.B - PLOT.T, fill: 'url(#grid-major)' }, root);

    // 1. Twilight bands: subtle tint inside plot + dedicated labelled sky ribbon ABOVE the frame
    if (state.layers.twilight) {
      const skyGroup = svgEl('g', { 'aria-hidden': 'true' }, root);
      const bandStyle = {
        day: { fill: 'rgba(246, 181, 68, 0.08)', chip: 'rgba(246, 181, 68, 0.45)', label: 'DAYLIGHT' },
        civil: { fill: 'rgba(246, 181, 68, 0.04)', chip: 'rgba(246, 181, 68, 0.24)', label: 'CIVIL' },
        naut: { fill: 'url(#hatch-sky)', chip: 'url(#hatch-sky)', label: 'NAUTICAL' },
        astro: { fill: 'rgba(3, 17, 36, 0.22)', chip: 'rgba(20, 60, 105, 0.85)', label: 'ASTRON.' },
        night: { fill: 'rgba(2, 13, 29, 0.28)', chip: 'rgba(3, 18, 38, 0.95)', label: 'NIGHT' },
      };
      for (const seg of data.solar.intervals) {
        const x1 = xOf(seg.start);
        const x2 = seg.end >= 1440 ? PLOT.R : xOf(seg.end);
        if (x2 - x1 < 1) continue;
        const st = bandStyle[seg.type];
        svgEl('rect', { x: x1, y: PLOT.T, width: x2 - x1, height: PLOT.B - PLOT.T, fill: st.fill }, skyGroup);
        svgEl('rect', {
          x: x1, y: PLOT.T - 24, width: x2 - x1, height: 14,
          fill: st.chip, stroke: 'rgba(152, 214, 255, 0.28)', 'stroke-width': 0.6,
        }, skyGroup);
        if (x2 - x1 > 34) {
          svgText(skyGroup, (x1 + x2) / 2, PLOT.T - 14, st.label, {
            class: 'svg-axis-title',
            'text-anchor': 'middle',
            'font-size': 8.5,
            style: 'fill:#dcefff',
          });
        }
      }
      // Civil/nautical twilight boundary ticks inside plot
      for (const t of [...data.solar.astro, ...data.solar.naut, ...data.solar.civil]) {
        const x = xOf(t);
        svgEl('line', {
          x1: x, y1: PLOT.T, x2: x, y2: PLOT.B,
          stroke: 'rgba(246, 181, 68, 0.2)', 'stroke-width': 0.8, 'stroke-dasharray': '2 5',
        }, skyGroup);
      }
    }

    // 2. Grid lines & dual axes (tide left, altitude right)
    const axes = svgEl('g', { 'aria-hidden': 'true' }, root);
    for (let m = 0; m <= 1440; m += 60) {
      const x = xOf(m);
      const isMajor = m % 120 === 0;
      if (m > 0 && m < 1440) {
        svgEl('line', {
          x1: x, y1: PLOT.T, x2: x, y2: PLOT.B,
          stroke: isMajor ? 'rgba(165, 220, 255, 0.34)' : 'rgba(140, 205, 250, 0.16)',
          'stroke-width': isMajor ? 1 : 0.7,
        }, axes);
      }
      if (isMajor || m === 1440) {
        const label = m === 1440 ? '24:00' : fmtTime(m);
        svgText(axes, x, PLOT.B + 19, label, { class: 'svg-axis-label', 'text-anchor': 'middle' });
        if (m % 240 === 0 && m < 1440) {
          const subLabels = { 0: '子夜 MID', 240: '丑时', 480: '辰时', 720: '午正 NOON', 960: '申时', 1200: '戌时' };
          if (subLabels[m]) {
            svgText(axes, x, PLOT.B + 32, subLabels[m], {
              class: 'svg-cn-label', 'text-anchor': 'middle', opacity: 0.72, 'font-size': 9,
            });
          }
        }
      } else {
        svgEl('line', { x1: x, y1: PLOT.B, x2: x, y2: PLOT.B + 4, stroke: 'rgba(165, 220, 255, 0.45)', 'stroke-width': 1 }, axes);
      }
    }

    // Tide horizontal graduations (left axis)
    for (let h = PLOT.tideMin; h <= PLOT.tideMax + 0.001; h += 0.5) {
      const y = yTide(h);
      const major = Math.abs(h - Math.round(h)) < 0.001;
      svgEl('line', {
        x1: PLOT.L, y1: y, x2: PLOT.R, y2: y,
        stroke: Math.abs(h) < 0.001 ? 'rgba(238, 246, 255, 0.5)' : major ? 'rgba(99, 216, 255, 0.22)' : 'rgba(99, 216, 255, 0.1)',
        'stroke-width': Math.abs(h) < 0.001 ? 1.1 : 0.8,
        'stroke-dasharray': Math.abs(h) < 0.001 ? '6 3' : major ? undefined : '2 4',
      }, axes);
      if (major || h === 4.5 || h === -1) {
        svgText(axes, PLOT.L - 8, y + 3.5, h === PLOT.tideMax ? `${h.toFixed(1)} m` : h.toFixed(1), {
          class: 'svg-axis-label',
          'text-anchor': 'end',
          fill: '#7fe0ff',
          style: 'fill:#7fe0ff',
        });
      }
      svgEl('line', { x1: PLOT.L - (major ? 5 : 2.5), y1: y, x2: PLOT.L, y2: y, stroke: 'rgba(127, 224, 255, 0.6)', 'stroke-width': 1 }, axes);
    }

    // Altitude graduations (right axis)
    for (let a = -30; a <= 90; a += 15) {
      const y = yAlt(a);
      const major = a % 30 === 0;
      svgEl('line', {
        x1: PLOT.L, y1: y, x2: PLOT.R, y2: y,
        stroke: a === 0 ? 'rgba(238, 246, 255, 0.42)' : 'transparent',
        'stroke-width': a === 0 ? 1.2 : 0,
      }, axes);
      if (major || a === -30) {
        svgText(axes, PLOT.R + 8, y + 3.5, a === 0 ? '0° HOR' : `${a}°`, {
          class: 'svg-axis-label',
          'text-anchor': 'start',
        });
      }
      svgEl('line', { x1: PLOT.R, y1: y, x2: PLOT.R + (major ? 5 : 2.5), y2: y, stroke: 'rgba(165, 220, 255, 0.55)', 'stroke-width': 1 }, axes);
    }

    // Plot frame
    svgEl('rect', {
      x: PLOT.L, y: PLOT.T, width: PLOT.R - PLOT.L, height: PLOT.B - PLOT.T,
      fill: 'none', stroke: 'rgba(204, 234, 255, 0.62)', 'stroke-width': 1.2,
    }, axes);

    // Clipped data curves group
    const curves = svgEl('g', { 'clip-path': 'url(#plot-clip-dynamic)' }, root);
    const placedBoxes = [];
    const overlapsPlaced = (box, pad = 4) =>
      placedBoxes.some((b) => !(box.x + box.w + pad < b.x || box.x > b.x + b.w + pad || box.y + box.h + pad < b.y || box.y > b.y + b.h + pad));

    // Cloud cover strip inside top of plot
    if (state.layers.cloud) {
      const cloudG = svgEl('g', {}, curves);
      const stripH = 30;
      svgEl('rect', {
        x: PLOT.L, y: PLOT.T, width: PLOT.R - PLOT.L, height: stripH,
        fill: 'rgba(5, 28, 58, 0.78)',
      }, cloudG);
      svgEl('line', {
        x1: PLOT.L, y1: PLOT.T + stripH, x2: PLOT.R, y2: PLOT.T + stripH,
        stroke: 'rgba(180, 225, 255, 0.35)', 'stroke-dasharray': '3 3',
      }, cloudG);
      const pts = [];
      for (let t = 0; t <= 1440; t += 20) {
        const c = cloudAt(station, t) / 100;
        pts.push([xOf(t), PLOT.T + stripH - c * (stripH - 3)]);
      }
      const area = `${pathFromPoints(pts)} L${xOf(1440)},${PLOT.T + stripH} L${xOf(0)},${PLOT.T + stripH} Z`;
      svgEl('path', { d: area, fill: 'rgba(184, 224, 255, 0.32)' }, cloudG);
      svgEl('path', { d: pathFromPoints(pts), fill: 'none', stroke: '#cdeaff', 'stroke-width': 1.2 }, cloudG);
      const ct = `CLOUD COVER ${cloudAt(station, state.cursorA)}%`;
      const cw = ct.length * 6.1 + 14;
      const cxBox = PLOT.L + 8;
      svgEl('rect', { x: cxBox, y: PLOT.T + 5, width: cw, height: 16, fill: 'rgba(5, 28, 58, 0.9)', stroke: 'rgba(205, 234, 255, 0.45)', 'stroke-width': 0.8 }, cloudG);
      svgText(cloudG, cxBox + cw / 2, PLOT.T + 16.5, ct, {
        class: 'svg-axis-title', 'text-anchor': 'middle', style: 'fill:#dcefff', 'font-size': 9.5,
      });
      placedBoxes.push({ x: cxBox, y: PLOT.T + 5, w: cw, h: 16 });
    }

    // Solar altitude curve
    if (state.layers.solar) {
      const pts = [];
      for (let t = 0; t <= 1440; t += 4) {
        pts.push([xOf(t), yAlt(bodyPosition(station, t, true).alt)]);
      }
      svgEl('path', {
        d: pathFromPoints(pts),
        fill: 'none', stroke: '#f6b544', 'stroke-width': 2, 'stroke-dasharray': '7 4',
        opacity: 0.95, 'stroke-linejoin': 'round',
      }, curves);
    }

    // Lunar altitude curve
    if (state.layers.lunar) {
      const pts = [];
      for (let t = 0; t <= 1440; t += 3) {
        pts.push([xOf(t), yAlt(bodyPosition(station, t, false).alt)]);
      }
      // Subtle blueprint glow underlay
      svgEl('path', {
        d: pathFromPoints(pts), fill: 'none', stroke: 'rgba(7, 32, 64, 0.85)', 'stroke-width': 5.5,
      }, curves);
      svgEl('path', {
        d: pathFromPoints(pts), fill: 'none', stroke: '#eef6ff', 'stroke-width': 2.2, 'stroke-linejoin': 'round',
      }, curves);

      // Horizon crossings on lunar curve (collision-aware callouts)
      const mRoots = findCrossings((t) => bodyPosition(station, t, false).alt, 0);
      for (const rt of mRoots) {
        const x = xOf(rt);
        const y = yAlt(0);
        svgEl('circle', { cx: x, cy: y, r: 3.6, fill: '#0b315d', stroke: '#eef6ff', 'stroke-width': 1.6 }, root);
        drawSmartCallout(root, placedBoxes, overlapsPlaced, {
          anchorX: x, anchorY: y,
          text: `MOON ${fmtTime(rt)}`,
          candidates: [
            [x - 42, y + 12], [x - 42, y - 32], [x + 48, y + 12], [x + 48, y - 32], [x - 42, y + 34],
          ],
          minY: PLOT.T + (state.layers.cloud ? 40 : 10), maxY: PLOT.B - 16,
          border: 'rgba(238, 246, 255, 0.36)', color: '#d8efff', fontSize: 9,
        });
      }
    }

    // Harmonic tide curve + area hatch
    if (state.layers.tide) {
      const pts = [];
      for (let t = 0; t <= 1440; t += 2) {
        pts.push([xOf(t), yTide(tideAt(station, t))]);
      }
      const baseline = yTide(Math.max(PLOT.tideMin, -0.65));
      const area = `${pathFromPoints(pts)} L${xOf(1440)},${baseline} L${xOf(0)},${baseline} Z`;
      svgEl('path', { d: area, fill: 'url(#hatch-tide)', opacity: 0.9 }, curves);
      svgEl('path', {
        d: pathFromPoints(pts), fill: 'none', stroke: 'rgba(6, 28, 56, 0.9)', 'stroke-width': 6.5,
      }, curves);
      svgEl('path', {
        d: pathFromPoints(pts), fill: 'none', stroke: '#63d8ff', 'stroke-width': 3, 'stroke-linejoin': 'round',
      }, curves);

      // Mean sea level reference dashed line
      const yMsl = yTide(station.msl);
      svgEl('line', {
        x1: PLOT.L, y1: yMsl, x2: PLOT.R, y2: yMsl,
        stroke: 'rgba(99, 216, 255, 0.42)', 'stroke-dasharray': '8 5', 'stroke-width': 1,
      }, root);
      const mslLabel = `MSL +${station.msl.toFixed(2)} m`;
      const mslW = mslLabel.length * 5.9 + 12;
      svgEl('rect', {
        x: PLOT.L + 4, y: yMsl - 16, width: mslW, height: 14,
        fill: 'rgba(11, 49, 93, 0.94)', stroke: 'rgba(99, 216, 255, 0.3)', 'stroke-width': 0.7,
      }, root);
      svgText(root, PLOT.L + 4 + mslW / 2, yMsl - 6, mslLabel, {
        class: 'svg-axis-title', 'text-anchor': 'middle', style: 'fill:#7fe0ff', 'font-size': 9,
      });

      // High water / low water extrema callouts (collision-aware)
      for (const ext of data.extrema) {
        const x = xOf(ext.min);
        const y = yTide(ext.height);
        const isHW = ext.type === 'HW';
        svgEl('circle', { cx: x, cy: y, r: 4.2, fill: '#08294f', stroke: '#63d8ff', 'stroke-width': 2 }, root);
        const text = `${ext.type} ${fmtTime(ext.min)} · ${ext.height.toFixed(2)}m`;
        const aboveY = isHW ? y - 32 : y + 10;
        const belowY = isHW ? y + 10 : y - 32;
        drawSmartCallout(root, placedBoxes, overlapsPlaced, {
          anchorX: x, anchorY: y,
          text,
          candidates: [
            [x - 16, aboveY], [x - 16, belowY], [x - 90, aboveY], [x + 62, aboveY],
            [x - 90, belowY], [x + 62, belowY], [x - 16, aboveY - 26], [x - 16, belowY + 26],
          ],
          minY: PLOT.T + (state.layers.cloud ? 40 : 10), maxY: PLOT.B - 16,
          border: 'rgba(99, 216, 255, 0.48)', color: '#bdf0ff', fontSize: 9.5,
        });
      }
    }

    // Anomaly markers along top of plot (link to ledger)
    const marks = svgEl('g', {}, root);
    for (const ev of station.events) {
      const x = xOf(ev.min);
      const y = PLOT.B - 5;
      const col = ev.cat === 'storm' ? '#ff9d7e' : ev.cat === 'watch' ? '#f6b544' : '#8de0c2';
      svgEl('path', {
        d: `M${x},${y - 7} L${x + 4.5},${y} L${x},${y + 7} L${x - 4.5},${y} Z`,
        fill: col, opacity: state.filter === 'all' || state.filter === ev.cat ? 0.9 : 0.22,
      }, marks);
    }

    // Wind barbs layer (meteorological convention: 1 half-stroke = 2 m/s, 1 full stroke = 4 m/s)
    if (state.layers.wind) {
      const windG = svgEl('g', {}, root);
      const yLine = PLOT.B - 36;
      svgEl('line', {
        x1: PLOT.L, y1: yLine, x2: PLOT.R, y2: yLine,
        stroke: 'rgba(184, 176, 255, 0.3)', 'stroke-dasharray': '2 4',
      }, windG);
      // Draw barbs first, collect label placements to avoid label-label collisions
      const windItems = [];
      for (let m = 120; m < 1440; m += 120) {
        const x = xOf(m);
        const w = windAt(station, m);
        drawWindBarb(windG, x, yLine, w.dir, w.speed);
        placedBoxes.push({ x: x - 3, y: yLine - 26, w: 18, h: 28 });
        windItems.push({ x, text: `${w.speed.toFixed(0)}m/s` });
      }
      windItems.forEach((it, idx) => {
        drawSmartCallout(windG, placedBoxes, overlapsPlaced, {
          anchorX: it.x, anchorY: yLine + 4,
          text: it.text,
          candidates: [
            [it.x + (idx % 2 === 0 ? 24 : -36), yLine + 8],
            [it.x + (idx % 2 === 0 ? -36 : 24), yLine - 44],
            [it.x + 24, yLine + 8], [it.x - 36, yLine + 8],
          ],
          minY: PLOT.T + (state.layers.cloud ? 40 : 10), maxY: PLOT.B - 16,
          border: 'rgba(184, 176, 255, 0.3)', color: '#d9d3ff', fontSize: 8.5, stem: false,
        });
      });
    }

    // Dual-vernier dimension bracket first (so cursor tags sit on the topmost layer)
    if (state.cursorB !== null) {
      drawVernierDimension(root, station, placedBoxes, overlapsPlaced);
    }

    // Cursors: draw lines/markers first, then place tags with A priority and horizontal offset for B
    TOP_TAG_BOXES.clear();
    drawCursor(root, station, state.cursorA, 'A', '#eef6ff', false);
    if (state.cursorB !== null) {
      drawCursor(root, station, state.cursorB, 'B', '#f6b544', true);
    }
  }

  function drawSmartCallout(parent, placedBoxes, overlapsPlaced, opts) {
    const {
      anchorX, anchorY, text, candidates, minY, maxY,
      border = 'rgba(99, 216, 255, 0.45)', color = '#bdf0ff', fontSize = 9.5, stem = true,
      bg = 'rgba(7, 37, 74, 0.94)',
    } = opts;
    const w = text.length * (fontSize * 0.62) + 12;
    const h = fontSize + 7;
    let chosen = null;
    for (const [cx, topY] of candidates) {
      const bx = clamp(cx - w / 2, PLOT.L + 2, PLOT.R - w - 2);
      const by = clamp(topY, minY, maxY - h);
      const box = { x: bx, y: by, w, h };
      if (!overlapsPlaced(box, 4)) {
        chosen = box;
        break;
      }
    }
    if (!chosen) {
      // Deterministic grid search fallback: scan several vertical bands and horizontal offsets
      const [cx0, topY0] = candidates[0];
      outer: for (const yOff of [0, 28, -28, 56, -56, 84, -84]) {
        const by = clamp(topY0 + yOff, minY, maxY - h);
        for (let offset = -260; offset <= 260; offset += 20) {
          const bx = clamp(cx0 + offset - w / 2, PLOT.L + 2, PLOT.R - w - 2);
          const box = { x: bx, y: by, w, h };
          if (!overlapsPlaced(box, 4)) {
            chosen = box;
            break outer;
          }
        }
      }
      if (!chosen) {
        const bx = clamp(cx0 - w / 2, PLOT.L + 2, PLOT.R - w - 2);
        chosen = { x: bx, y: by, w, h };
      }
    }
    placedBoxes.push(chosen);
    if (stem) {
      const attachX = clamp(anchorX, chosen.x + 4, chosen.x + chosen.w - 4);
      const attachY = anchorY < chosen.y ? chosen.y : chosen.y + chosen.h;
      svgEl('line', {
        x1: anchorX, y1: anchorY, x2: attachX, y2: attachY,
        stroke: border, 'stroke-width': 0.9, opacity: 0.8,
      }, parent);
    }
    svgEl('rect', {
      x: chosen.x, y: chosen.y, width: chosen.w, height: chosen.h, rx: 0,
      fill: bg, stroke: border, 'stroke-width': 0.85,
    }, parent);
    svgText(parent, chosen.x + chosen.w / 2, chosen.y + h - 4.2, text, {
      class: 'svg-axis-label', 'text-anchor': 'middle', 'font-size': fontSize, style: `fill:${color}`,
    });
  }

  function drawWindBarb(parent, x, y, dirFrom, speedMs) {
    const rad = dirFrom * DEG;
    const len = 24;
    const tipX = x + Math.sin(rad) * len;
    const tipY = y - Math.cos(rad) * len;
    svgEl('line', {
      x1: x, y1: y, x2: tipX, y2: tipY,
      stroke: '#cfc8ff', 'stroke-width': 1.4,
    }, parent);
    svgEl('circle', { cx: x, cy: y, r: 1.8, fill: '#cfc8ff' }, parent);
    // Barbs along shaft from tip
    let remaining = Math.round(speedMs / 2) * 2; // nearest 2 m/s
    const ux = (tipX - x) / len;
    const uy = (tipY - y) / len;
    // perpendicular pointing right of shaft
    const px = -uy;
    const py = ux;
    let dist = 0;
    while (remaining >= 4) {
      const bx = tipX - ux * dist;
      const by = tipY - uy * dist;
      const ex = bx - ux * 6 + px * 8;
      const ey = by - uy * 6 + py * 8;
      svgEl('path', {
        d: `M${bx},${by} L${ex},${ey} L${tipX - ux * (dist + 4)},${tipY - uy * (dist + 4)} Z`,
        fill: '#cfc8ff',
      }, parent);
      dist += 4.5;
      remaining -= 4;
    }
    if (remaining >= 2) {
      const bx = tipX - ux * dist;
      const by = tipY - uy * dist;
      svgEl('line', {
        x1: bx, y1: by, x2: bx - ux * 4 + px * 7, y2: by - uy * 4 + py * 7,
        stroke: '#cfc8ff', 'stroke-width': 1.3,
      }, parent);
    }
  }

  const TOP_TAG_BOXES = new Map();

  function drawCursor(root, station, minutes, label, color, isB) {
    const x = xOf(minutes);
    const g = svgEl('g', { class: `cursor-${label}` }, root);
    svgEl('line', {
      x1: x, y1: PLOT.T - 7, x2: x, y2: PLOT.B + 5,
      stroke: color, 'stroke-width': isB ? 1.6 : 1.8,
      'stroke-dasharray': isB ? '5 3' : undefined,
    }, g);

    // Tide intersection marker
    if (state.layers.tide) {
      const h = tideAt(station, minutes);
      const y = yTide(h);
      svgEl('line', {
        x1: PLOT.L, y1: y, x2: x, y2: y,
        stroke: color, 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.45,
      }, g);
      svgEl('circle', { cx: x, cy: y, r: 5, fill: '#072449', stroke: color, 'stroke-width': 2.4 }, g);
    }

    // Lunar intersection marker
    if (state.layers.lunar) {
      const ma = bodyPosition(station, minutes, false).alt;
      if (ma >= PLOT.altMin && ma <= PLOT.altMax) {
        const ym = yAlt(ma);
        svgEl('rect', {
          x: x - 3.5, y: ym - 3.5, width: 7, height: 7,
          fill: '#072449', stroke: color, 'stroke-width': 1.8, transform: `rotate(45 ${x} ${ym})`,
        }, g);
      }
    }

    // Handle plate at top band (y = 0..19), horizontally separated from the other tag if needed
    const text = `${label} ${fmtTime(minutes)}`;
    const w = text.length * 7.2 + 14;
    let bx = clamp(x - w / 2, PLOT.L - 4, PLOT.R - w + 4);
    const otherBox = !isB && TOP_TAG_BOXES.has('B') ? TOP_TAG_BOXES.get('B') : isB && TOP_TAG_BOXES.has('A') ? TOP_TAG_BOXES.get('A') : null;
    if (otherBox && bx < otherBox.x + otherBox.w + 6 && bx + w + 6 > otherBox.x) {
      const pushRight = otherBox.x + otherBox.w + 6;
      const pushLeft = otherBox.x - w - 6;
      const fitsRight = pushRight + w <= PLOT.R + 4;
      const fitsLeft = pushLeft >= PLOT.L - 4;
      if (isB) {
        // Prefer placing B on the outer side away from A
        if (x >= otherBox.x && fitsRight) bx = pushRight;
        else if (fitsLeft) bx = pushLeft;
        else if (fitsRight) bx = pushRight;
      } else {
        if (fitsLeft) bx = pushLeft;
        else if (fitsRight) bx = pushRight;
      }
    }
    TOP_TAG_BOXES.set(label, { x: bx, y: 0, w, h: 19 });
    // Leader tick connecting offset tag back to its cursor line
    if (Math.abs(bx + w / 2 - x) > w / 2) {
      svgEl('line', {
        x1: x, y1: 19, x2: x, y2: PLOT.T - 25,
        stroke: color, 'stroke-width': 1.2,
      }, g);
    }
    svgEl('rect', {
      x: bx, y: 0, width: w, height: 19, rx: 0,
      fill: color, stroke: '#051d38', 'stroke-width': 1,
    }, g);
    svgText(g, bx + w / 2, 13.5, text, {
      'text-anchor': 'middle',
      'font-family': 'IBM Plex Mono, monospace',
      'font-weight': 600,
      'font-size': 11,
      fill: '#062344',
    });
  }

  function drawVernierDimension(root, station, placedBoxes, overlapsPlaced) {
    const a = state.cursorA;
    const b = state.cursorB;
    const leftMin = Math.min(a, b);
    const rightMin = Math.max(a, b);
    const x1 = xOf(leftMin);
    const x2 = xOf(rightMin);
    const yDim = state.layers.wind ? PLOT.B - 108 : PLOT.B - 82;
    const dt = rightMin - leftMin;
    const dh = tideAt(station, rightMin) - tideAt(station, leftMin);
    const g = svgEl('g', { class: 'vernier-dim', 'aria-hidden': 'true' }, root);

    // Shaded band around bracket
    svgEl('rect', {
      x: x1, y: yDim - 22, width: Math.max(1, x2 - x1), height: 48,
      fill: 'rgba(246, 181, 68, 0.06)',
    }, g);

    svgEl('line', { x1, y1: yDim - 9, x2: x1, y2: yDim + 9, stroke: '#f6b544', 'stroke-width': 1.2 }, g);
    svgEl('line', { x1: x2, y1: yDim - 9, x2: x2, y2: yDim + 9, stroke: '#f6b544', 'stroke-width': 1.2 }, g);

    if (x2 - x1 > 36) {
      svgEl('line', { x1: x1, y1: yDim, x2: x2, y2: yDim, stroke: '#f6b544', 'stroke-width': 1.3 }, g);
      svgEl('path', { d: `M${x1},${yDim} l7,-3 l0,6 Z`, fill: '#f6b544' }, g);
      svgEl('path', { d: `M${x2},${yDim} l-7,-3 l0,6 Z`, fill: '#f6b544' }, g);
    } else {
      svgEl('line', { x1: x1 - 22, y1: yDim, x2: x2 + 22, y2: yDim, stroke: '#f6b544', 'stroke-width': 1.3 }, g);
      svgEl('path', { d: `M${x1},${yDim} l-7,-3 l0,6 Z`, fill: '#f6b544' }, g);
      svgEl('path', { d: `M${x2},${yDim} l7,-3 l0,6 Z`, fill: '#f6b544' }, g);
    }

    const midX = (x1 + x2) / 2;
    drawSmartCallout(g, placedBoxes, overlapsPlaced, {
      anchorX: midX, anchorY: yDim - 2,
      text: `Δt ${fmtDuration(dt)} · Δh ${fmtSigned(dh)} m`,
      candidates: [
        [midX, yDim - 28], [midX, yDim + 8], [x1 - 20, yDim - 28], [x2 + 20, yDim - 28],
        [midX, yDim - 56],
      ],
      minY: PLOT.T + 36, maxY: PLOT.B - 24,
      border: '#f6b544', color: '#f6b544', fontSize: 10, bg: 'rgba(8, 41, 79, 0.96)',
    });
  }

  // ---------- Polar azimuth compass & moon phase ----------

  function renderCompass(station, data) {
    const svg = $('compass-svg');
    svg.replaceChildren();
    const cx = 170;
    const cy = 170;
    const rHorizon = 122;
    const rAlt = (alt) => rHorizon * (1 - clamp(alt, 0, 90) / 90);
    const polar = (az, r) => {
      const rad = (az - 90) * DEG;
      return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
    };

    const defs = svgEl('defs', {}, svg);
    const clip = svgEl('clipPath', { id: 'compass-horizon-clip' }, defs);
    svgEl('circle', { cx, cy, r: rHorizon }, clip);

    svgEl('circle', { cx, cy, r: 150, fill: 'rgba(4, 23, 47, 0.45)', stroke: 'rgba(204, 234, 255, 0.6)', 'stroke-width': 1.2 }, svg);
    svgEl('circle', { cx, cy, r: rHorizon, fill: 'rgba(99, 216, 255, 0.04)', stroke: 'rgba(204, 234, 255, 0.85)', 'stroke-width': 1.5 }, svg);

    // Degree ticks (every 2 deg minor, 10 deg major, 30 deg numbered)
    const ticks = svgEl('g', {}, svg);
    for (let deg = 0; deg < 360; deg += 2) {
      const major10 = deg % 10 === 0;
      const rOuter = 150;
      const rInner = deg % 30 === 0 ? 139 : major10 ? 143 : 146;
      const [x1, y1] = polar(deg, rInner);
      const [x2, y2] = polar(deg, rOuter);
      svgEl('line', {
        x1, y1, x2, y2,
        stroke: major10 ? 'rgba(220, 240, 255, 0.85)' : 'rgba(152, 214, 255, 0.42)',
        'stroke-width': deg % 30 === 0 ? 1.4 : major10 ? 1 : 0.7,
      }, ticks);
      if (deg % 30 === 0 && deg % 90 !== 0) {
        const [lx, ly] = polar(deg, 131.5);
        svgText(ticks, lx, ly + 3.2, String(deg).padStart(3, '0'), {
          class: 'svg-axis-label', 'text-anchor': 'middle', 'font-size': 8.5, style: 'fill:#a7d4f4',
        });
      }
    }

    // Altitude rings: 30° and 60°
    for (const altDeg of [30, 60]) {
      const r = rAlt(altDeg);
      svgEl('circle', {
        cx, cy, r, fill: 'none', stroke: 'rgba(152, 214, 255, 0.38)', 'stroke-width': 1, 'stroke-dasharray': '3 3',
      }, svg);
      svgText(svg, cx + 3, cy - r + 10, `ALT ${altDeg}°`, { class: 'svg-axis-title', 'font-size': 8, opacity: 0.75 });
    }

    // Azimuth grid spokes every 30 deg
    for (let az = 0; az < 360; az += 30) {
      const [x2, y2] = polar(az, rHorizon);
      svgEl('line', {
        x1: cx, y1: cy, x2, y2,
        stroke: az % 90 === 0 ? 'rgba(204, 234, 255, 0.3)' : 'rgba(152, 214, 255, 0.15)',
        'stroke-width': az % 90 === 0 ? 1 : 0.8,
      }, svg);
    }

    // 8-point drafting compass rose star
    const starG = svgEl('g', {}, svg);
    for (let i = 0; i < 8; i += 1) {
      const ang = i * 45;
      const rTip = i % 2 === 0 ? 34 : 21;
      const [tx, ty] = polar(ang, rTip);
      const [l1x, l1y] = polar(ang - 11, 8);
      const [l2x, l2y] = polar(ang + 11, 8);
      svgEl('path', {
        d: `M${l1x},${l1y} L${tx},${ty} L${cx},${cy} Z`,
        fill: i === 0 ? '#f6b544' : i % 2 === 0 ? 'rgba(238, 246, 255, 0.8)' : 'rgba(152, 214, 255, 0.45)',
      }, starG);
      svgEl('path', {
        d: `M${cx},${cy} L${tx},${ty} L${l2x},${l2y} Z`,
        fill: i === 0 ? 'rgba(246, 181, 68, 0.42)' : 'none',
        stroke: 'rgba(238, 246, 255, 0.5)', 'stroke-width': 0.6,
      }, starG);
    }
    svgEl('circle', { cx, cy, r: 4.2, fill: '#072449', stroke: '#eef6ff', 'stroke-width': 1.4 }, starG);

    // Cardinal points: N/E/S/W on outer collar gaps, intercardinals inside the degree ring
    const cardinals = [
      [0, 'N', true], [45, 'NE', false], [90, 'E', true], [135, 'SE', false],
      [180, 'S', true], [225, 'SW', false], [270, 'W', true], [315, 'NW', false],
    ];
    for (const [deg, label, main] of cardinals) {
      const [lx, ly] = polar(deg, main ? 131.5 : 113);
      svgText(svg, lx, ly + (main ? 4.8 : 3.2), label, {
        'text-anchor': 'middle',
        'font-family': 'IBM Plex Mono, monospace',
        'font-weight': 600,
        'font-size': main ? 14 : 9,
        fill: deg === 0 ? '#f6b544' : '#eef6ff',
      });
    }

    // Body vectors (clipped to horizon disc)
    const vecG = svgEl('g', { 'clip-path': 'url(#compass-horizon-clip)' }, svg);
    const moonPos = bodyPosition(station, state.cursorA, false);
    const sunPos = bodyPosition(station, state.cursorA, true);

    if (state.bodies.moon) {
      const trackPts = [];
      for (let dt = -180; dt <= 180; dt += 10) {
        const p = bodyPosition(station, state.cursorA + dt, false);
        if (p.alt >= 0) trackPts.push(polar(p.az, rAlt(p.alt)));
      }
      if (trackPts.length > 1) {
        svgEl('path', {
          d: pathFromPoints(trackPts), fill: 'none',
          stroke: 'rgba(99, 216, 255, 0.5)', 'stroke-width': 1.4, 'stroke-dasharray': '3 3',
        }, vecG);
      }
      const rM = moonPos.alt >= 0 ? rAlt(moonPos.alt) : rHorizon;
      const [mx, my] = polar(moonPos.az, rM);
      svgEl('line', { x1: cx, y1: cy, x2: mx, y2: my, stroke: '#63d8ff', 'stroke-width': 1.6, opacity: 0.85 }, vecG);
      svgEl('circle', {
        cx: mx, cy: my, r: moonPos.alt >= 0 ? 8.5 : 5.5,
        fill: '#072449', stroke: '#63d8ff', 'stroke-width': 2.2,
      }, vecG);
      svgEl('circle', { cx: mx, cy: my, r: 2.6, fill: '#63d8ff' }, vecG);
    }

    if (state.bodies.sun) {
      if (sunPos.alt >= 0) {
        const [sx, sy] = polar(sunPos.az, rAlt(sunPos.alt));
        svgEl('line', { x1: cx, y1: cy, x2: sx, y2: sy, stroke: '#f6b544', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, vecG);
        svgEl('circle', { cx: sx, cy: sy, r: 7.5, fill: 'rgba(246, 181, 68, 0.22)', stroke: '#f6b544', 'stroke-width': 2 }, vecG);
        svgEl('circle', { cx: sx, cy: sy, r: 2.5, fill: '#f6b544' }, vecG);
      } else {
        const [bx, by] = polar(sunPos.az, rHorizon - 3);
        const [b2x, b2y] = polar(sunPos.az, rHorizon + 4);
        svgEl('line', { x1: bx, y1: by, x2: b2x, y2: b2y, stroke: '#f6b544', 'stroke-width': 2.5 }, svg);
      }
    }

    svgText(svg, 10, 320, state.bodies.moon
      ? `MOON ${moonPos.alt >= 0 ? '' : 'SUB-HOR '}ALT ${fmtSigned(moonPos.alt, 1)}°`
      : 'MOON VECTOR HIDDEN', {
      class: 'svg-axis-label', 'font-size': 9.5, style: 'fill:#63d8ff',
    });
    svgText(svg, 330, 320, state.bodies.moon ? `AZ ${String(Math.round(moonPos.az)).padStart(3, '0')}°` : '', {
      class: 'svg-axis-label', 'text-anchor': 'end', 'font-size': 9.5, style: 'fill:#63d8ff',
    });
    svgText(svg, 10, 333, state.bodies.sun
      ? `SUN ALT ${fmtSigned(sunPos.alt, 1)}° · AZ ${String(Math.round(sunPos.az)).padStart(3, '0')}°`
      : 'SUN VECTOR HIDDEN', {
      class: 'svg-axis-label', 'font-size': 9.5, style: 'fill:#f6b544',
    });

    $('moon-phase-name').textContent = moonPhaseName(MOON_PHASE_ANGLE);
    $('moon-illum').textContent = `Illumination ${(MOON_ILLUM * 100).toFixed(1)}% · Age 12.4d`;
    const fmtEventHour = (r) => {
      if (r === null) return '—';
      const t = mod(r, 1440);
      return `${fmtTime(t)}${r >= 1440 || r < 0 ? ' +1d' : ''}`;
    };
    $('moon-rise').textContent = fmtEventHour(data.moon.rise);
    $('moon-set').textContent = fmtEventHour(data.moon.set);
    $('sun-rise-set').textContent =
      data.solar.sunrise !== null && data.solar.sunset !== null
        ? `${fmtTime(data.solar.sunrise)} / ${fmtTime(data.solar.sunset)}`
        : '—';

    renderMoonDisc();
  }

  function moonPhaseName(angle) {
    const a = mod(angle, 360);
    if (a < 22.5 || a >= 337.5) return 'New Moon';
    if (a < 67.5) return 'Waxing Crescent';
    if (a < 112.5) return 'First Quarter';
    if (a < 157.5) return 'Waxing Gibbous';
    if (a < 202.5) return 'Full Moon';
    if (a < 247.5) return 'Waning Gibbous';
    if (a < 292.5) return 'Last Quarter';
    return 'Waning Crescent';
  }

  function renderMoonDisc() {
    const host = $('moon-disc');
    const R = 24;
    const cx = 30;
    const cy = 30;
    // Waxing gibbous (phase angle ~141.5 deg from new moon):
    // Right limb is sunlit outer semicircle. Terminator ellipse has semi-axis |R*cos(phase)| on the LEFT,
    // so the unlit portion is a thin crescent on the left and lit region covers ~88.8% of the disc.
    const rx = Math.max(0.5, Math.abs(R * Math.cos(MOON_PHASE_ANGLE * DEG))).toFixed(2);
    const litPath = `M${cx},${cy - R} A${R},${R} 0 0 1 ${cx},${cy + R} A${rx},${R} 0 0 1 ${cx},${cy - R} Z`;

    host.innerHTML = '';
    const svg = svgEl('svg', { viewBox: '0 0 60 60' }, host);
    const defs = svgEl('defs', {}, svg);
    const clip = svgEl('clipPath', { id: 'moon-disc-clip' }, defs);
    svgEl('circle', { cx, cy, r: R }, clip);
    svgEl('circle', { cx, cy, r: R, fill: '#061c39' }, svg);
    svgEl('path', { d: litPath, fill: '#e6f3ff' }, svg);
    const craters = svgEl('g', { 'clip-path': 'url(#moon-disc-clip)', opacity: 0.35 }, svg);
    svgEl('circle', { cx: cx + 9, cy: cy - 8, r: 3.4, fill: '#0b315d' }, craters);
    svgEl('circle', { cx: cx + 12, cy: cy + 6, r: 4.2, fill: '#0b315d' }, craters);
    svgEl('circle', { cx: cx - 2, cy: cy + 12, r: 2.8, fill: '#0b315d' }, craters);
    svgEl('circle', { cx: cx, cy: cy, r: R, fill: 'none', stroke: '#eef6ff', 'stroke-width': 1.2 }, svg);
    svgEl('circle', { cx: cx, cy: cy, r: R + 3.5, fill: 'none', stroke: 'rgba(152,214,255,0.4)', 'stroke-dasharray': '1.5 2' }, svg);
  }

  // ---------- Staff gauge illustration ----------

  function renderStaffGauge(station) {
    const svg = $('staff-gauge-svg');
    svg.replaceChildren();
    const currentH = tideAt(station, state.cursorA);
    const yOf = (h) => 128 - ((h + 1) / 5.5) * 112;

    const waterTop = clamp(yOf(currentH), 16, 128);
    svgEl('rect', { x: 32, y: waterTop, width: 78, height: 128 - waterTop, fill: 'rgba(99, 216, 255, 0.22)' }, svg);
    svgEl('line', { x1: 28, y1: waterTop, x2: 114, y2: waterTop, stroke: '#63d8ff', 'stroke-width': 2 }, svg);

    svgEl('rect', { x: 44, y: 16, width: 26, height: 112, fill: '#eef6ff', stroke: '#051d38', 'stroke-width': 1.4 }, svg);
    for (let dm = -10; dm <= 45; dm += 1) {
      const h = dm / 10;
      const y = yOf(h);
      if (y < 16 || y > 128) continue;
      const isHalf = dm % 5 === 0;
      const isWhole = dm % 10 === 0;
      const tickW = isWhole ? 22 : isHalf ? 15 : 8;
      svgEl('line', {
        x1: 44, y1: y, x2: 44 + tickW, y2: y,
        stroke: isWhole ? '#0b2f56' : '#1f5d8c', 'stroke-width': isWhole ? 2 : 1,
      }, svg);
      if (isWhole) {
        svgText(svg, 74, y + 3, String(dm / 10), {
          'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#c7e4fb',
        });
      }
    }

    const yMsl = yOf(station.msl);
    svgEl('line', { x1: 32, y1: yMsl, x2: 126, y2: yMsl, stroke: '#8de0c2', 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }, svg);
    svgText(svg, 130, yMsl + 3, 'MSL', { 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#8de0c2' });

    svgEl('path', { d: `M32,${waterTop} l-8,-5 v10 Z`, fill: '#f6b544' }, svg);
    svgText(svg, 130, clamp(waterTop + 3, 16, 132), currentH.toFixed(2), {
      'font-family': 'IBM Plex Mono, monospace', 'font-size': 11, 'font-weight': 600, fill: '#f6b544',
    });
    svgText(svg, 130, clamp(waterTop + 14, 26, 140), 'm CD', { 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#92c6ec' });
  }

  // ---------- Instrument readouts & caption ----------

  function updateInstruments(station, data) {
    const a = state.cursorA;
    const hA = tideAt(station, a);
    const moon = bodyPosition(station, a, false);

    const rate = tideAt(station, a + 10) - tideAt(station, a - 10);
    const trend = Math.abs(rate) < 0.015 ? 'Slack water' : rate > 0 ? 'Rising tide' : 'Falling tide';
    $('inst-tide-a').textContent = hA.toFixed(2);
    $('inst-tide-sub').textContent = `${fmtTime(a)} · ${trend}`;

    $('inst-moon-alt').textContent = `${moon.alt < 0 ? '−' : ''}${Math.abs(moon.alt).toFixed(1)}`;
    $('inst-moon-sub').textContent = `Az ${String(Math.round(moon.az)).padStart(3, '0')}° ${bearingToCompass(moon.az)} · ${moon.alt >= 0 ? 'Above horizon' : 'Below horizon'}`;

    // Wrap into the next tidal day so 22:30 watch still sees upcoming HW/LW after midnight
    const allEvents = [
      ...data.extrema.map((e) => ({ ...e, absMin: e.min })),
      ...data.extrema.map((e) => ({ ...e, absMin: e.min + 1440 })),
    ].sort((x, y) => x.absMin - y.absMin);
    const nextHW = allEvents.find((e) => e.type === 'HW' && e.absMin > a);
    const nextLW = allEvents.find((e) => e.type === 'LW' && e.absMin > a);

    if (nextHW) {
      $('inst-next-hw').textContent = fmtTime(nextHW.absMin);
      $('inst-next-hw-h').textContent = `${nextHW.height.toFixed(2)} m`;
      $('inst-next-hw-sub').textContent = `In ${fmtDuration(nextHW.absMin - a)}${nextHW.absMin >= 1440 ? ' · after midnight' : ' · today'}`;
    } else {
      $('inst-next-hw').textContent = '—';
      $('inst-next-hw-h').textContent = '';
      $('inst-next-hw-sub').textContent = 'No high water computed';
    }

    if (nextLW) {
      $('inst-next-lw').textContent = fmtTime(nextLW.absMin);
      $('inst-next-lw-h').textContent = `${nextLW.height.toFixed(2)} m`;
      $('inst-next-lw-sub').textContent = `In ${fmtDuration(nextLW.absMin - a)}${nextLW.absMin >= 1440 ? ' · after midnight' : ' · today'}`;
    } else {
      $('inst-next-lw').textContent = '—';
      $('inst-next-lw-h').textContent = '';
      $('inst-next-lw-sub').textContent = 'No low water computed';
    }

    const vernier = $('vernier-cell');
    if (state.cursorB !== null) {
      vernier.dataset.active = 'true';
      const leftMin = Math.min(a, state.cursorB);
      const rightMin = Math.max(a, state.cursorB);
      const dt = rightMin - leftMin;
      const dh = tideAt(station, rightMin) - tideAt(station, leftMin);
      $('inst-delta-t').textContent = fmtDuration(dt);
      $('inst-delta-h').textContent = `Δh ${fmtSigned(dh)} m · ${fmtTime(leftMin)}→${fmtTime(rightMin)}`;
    } else {
      vernier.dataset.active = 'false';
      $('inst-delta-t').textContent = '—';
      $('inst-delta-h').textContent = 'Toggle cursor B for Δt / Δh';
    }

    $('ro-time-a').textContent = fmtTime(a);
    $('ro-h-a').textContent = hA.toFixed(2);
    const wrapB = $('ro-b-wrap');
    if (state.cursorB !== null) {
      wrapB.hidden = false;
      $('ro-time-b').textContent = fmtTime(state.cursorB);
      $('ro-h-b').textContent = tideAt(station, state.cursorB).toFixed(2);
    } else {
      wrapB.hidden = true;
    }

    const btnB = $('btn-cursor-b');
    btnB.setAttribute('aria-pressed', state.cursorB !== null ? 'true' : 'false');
    btnB.textContent = state.cursorB !== null ? 'Clear cursor B' : 'Set cursor B';
    $('btn-swap').disabled = state.cursorB === null;

    const range = $('cursor-range');
    range.value = String(Math.round(a));
    range.setAttribute('aria-valuetext', `Cursor A ${fmtTime(a)}, tide ${hA.toFixed(2)} metres`);

    $('chart-caption').textContent = `${station.shortName} (${station.code}) · Vertical datum: theoretical lowest tide · Local UTC+8`;
    $('msl-offset').textContent = `+${station.msl.toFixed(2)} m`;
    $('meta-coords').textContent = station.coordText;
    $('meta-gauge').textContent = station.gaugeText;
    $('datum-msl').textContent = `+${station.msl.toFixed(2)} m`;
    $('datum-m2').textContent = `${station.constituents[0][1].toFixed(2)} m`;
    const heights = data.extrema.map((e) => e.height);
    const fullMin = Math.min(...heights, tideAt(station, 0));
    const fullMax = Math.max(...heights, tideAt(station, 0));
    $('datum-range').textContent = `${(fullMax - fullMin).toFixed(2)} m`;
  }

  function bearingToCompass(az) {
    const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return dirs[Math.round(mod(az, 360) / 22.5) % 16];
  }

  // ---------- Residual & anomaly ledger ----------

  function renderLedger(station) {
    const tbody = $('ledger-body');
    tbody.replaceChildren();
    const rows = station.events.filter((ev) => state.filter === 'all' || ev.cat === state.filter);

    for (const ev of rows) {
      const tr = document.createElement('tr');
      if (state.selectedEvent === ev.min) tr.className = 'is-selected';

      const tdTime = document.createElement('td');
      tdTime.textContent = fmtTime(ev.min);

      const tdCode = document.createElement('td');
      const codeSpan = document.createElement('span');
      codeSpan.className = 'code-tag';
      codeSpan.textContent = ev.code;
      tdCode.appendChild(codeSpan);

      const tdText = document.createElement('td');
      tdText.textContent = ev.text;

      const tdRes = document.createElement('td');
      tdRes.className = `num ${ev.residual >= 0 ? 'res-pos' : 'res-neg'}`;
      tdRes.textContent = `${fmtSigned(ev.residual)} m`;

      const tdState = document.createElement('td');
      const badge = document.createElement('span');
      badge.className = `badge badge-${ev.cat}`;
      badge.textContent = ev.state;
      tdState.appendChild(badge);

      const tdAct = document.createElement('td');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'inspect-btn';
      btn.textContent = 'Inspect';
      btn.setAttribute('aria-label', `Inspect ${ev.code} at ${fmtTime(ev.min)}: ${ev.text}`);
      btn.addEventListener('click', () => inspectEvent(station, ev));
      tdAct.appendChild(btn);

      tr.append(tdTime, tdCode, tdText, tdRes, tdState, tdAct);
      tbody.appendChild(tr);
    }

    $('ledger-empty').hidden = rows.length > 0;
    const maxAbs = rows.reduce((m, e) => Math.max(m, Math.abs(e.residual)), 0);
    const summary = $('ledger-summary');
    summary.replaceChildren();
    const s1 = document.createElement('span');
    s1.textContent = `${rows.length} / ${station.events.length} entries shown · max |residual| ${maxAbs.toFixed(2)} m`;
    const s2 = document.createElement('span');
    s2.textContent = 'Click Inspect to pin on FIG. 01';
    summary.append(s1, s2);
  }

  function inspectEvent(station, ev) {
    state.cursorA = Math.round(ev.min / 5) * 5 % 1440;
    state.selectedEvent = ev.min;
    renderLedger(station);
    renderDynamic(station);
    $('cursor-sr-status').textContent =
      `${ev.code} at ${fmtTime(state.cursorA)}. Tide ${tideAt(station, state.cursorA).toFixed(2)} metres. Residual ${fmtSigned(ev.residual)} metres.`;
  }

  // ---------- Orchestrated rendering ----------

  function renderDynamic(station) {
    const data = getStationData(station);
    renderChart(station, data);
    renderCompass(station, data);
    renderStaffGauge(station);
    updateInstruments(station, data);
  }

  function renderAll() {
    const station = STATIONS[state.stationId];
    document.querySelectorAll('#station-buttons button').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.station === state.stationId ? 'true' : 'false');
    });
    document.querySelectorAll('.layer-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', state.layers[btn.dataset.layer] ? 'true' : 'false');
    });
    document.querySelectorAll('.chip-toggle').forEach((btn) => {
      btn.setAttribute('aria-pressed', state.bodies[btn.dataset.body] ? 'true' : 'false');
    });
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.filter === state.filter ? 'true' : 'false');
    });

    const noteInput = $('watch-note');
    noteInput.value = state.notes[state.stationId] ?? '';
    $('note-save-state').textContent = state.notes[state.stationId] ? 'SAVED LOCALLY' : 'LOCAL ONLY';

    renderLedger(station);
    renderDynamic(station);
  }

  function keepCursorInView(stage) {
    const svg = $('ephemeris-svg');
    if (stage.scrollWidth <= stage.clientWidth + 2) return;
    const scale = svg.getBoundingClientRect().width / 1000;
    const xPx = (xOf(state.cursorA) + 4) * scale;
    const target = xPx - stage.clientWidth * 0.55;
    const maxScroll = stage.scrollWidth - stage.clientWidth;
    stage.scrollLeft = clamp(target, 0, Math.max(0, maxScroll));
  }

  function setCursorA(minutes, announce = false, followScroll = false) {
    state.cursorA = Math.round(clamp(minutes, 0, 1435));
    if (state.selectedEvent !== null && Math.abs(state.cursorA - state.selectedEvent) > 8) {
      state.selectedEvent = null;
    }
    renderDynamic(STATIONS[state.stationId]);
    renderLedger(STATIONS[state.stationId]);
    if (followScroll) keepCursorInView($('chart-stage'));
    if (announce) {
      const h = tideAt(STATIONS[state.stationId], state.cursorA);
      $('cursor-sr-status').textContent = `Cursor A ${fmtTime(state.cursorA)}, tide ${h.toFixed(2)} metres.`;
    }
  }

  function toggleCursorB(forceOn = null) {
    const on = forceOn !== null ? forceOn : state.cursorB === null;
    if (on) {
      state.cursorB = Math.round((state.cursorA + 180) % 1440);
      $('cursor-sr-status').textContent = `Cursor B placed at ${fmtTime(state.cursorB)}.`;
    } else {
      state.cursorB = null;
      $('cursor-sr-status').textContent = 'Cursor B cleared.';
    }
    renderDynamic(STATIONS[state.stationId]);
  }

  function isTypingTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function bindEvents() {
    $('station-buttons').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-station]');
      if (!btn) return;
      state.stationId = btn.dataset.station;
      state.selectedEvent = null;
      persist();
      renderAll();
    });

    document.querySelectorAll('.layer-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.layer;
        state.layers[key] = !state.layers[key];
        btn.setAttribute('aria-pressed', state.layers[key] ? 'true' : 'false');
        persist();
        renderDynamic(STATIONS[state.stationId]);
      });
    });

    document.querySelectorAll('.chip-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.body;
        state.bodies[key] = !state.bodies[key];
        btn.setAttribute('aria-pressed', state.bodies[key] ? 'true' : 'false');
        persist();
        renderCompass(STATIONS[state.stationId], getStationData(STATIONS[state.stationId]));
      });
    });

    $('btn-cursor-b').addEventListener('click', () => toggleCursorB());
    $('btn-swap').addEventListener('click', () => {
      if (state.cursorB === null) return;
      const tmp = state.cursorA;
      state.cursorA = state.cursorB;
      state.cursorB = tmp;
      renderDynamic(STATIONS[state.stationId]);
    });
    $('btn-now').addEventListener('click', () => setCursorA(NOW_MIN, true));

    // Chart stage pointer interaction & keyboard focus
    const stage = $('chart-stage');
    stage.tabIndex = 0;
    stage.setAttribute('role', 'group');
    stage.setAttribute('aria-label', 'Interactive tidal chart cursor control. Use Left and Right arrows to step 5 minutes, Shift for 30 minutes.');

    let dragging = false;
    let activePointer = null;
    const svg = $('ephemeris-svg');

    function timeFromPointer(clientX, clientY) {
      const ctm = svg.getScreenCTM();
      let vbX;
      if (ctm) {
        const pt = new DOMPoint(clientX, clientY || 0).matrixTransform(ctm.inverse());
        vbX = pt.x;
      } else {
        const rect = svg.getBoundingClientRect();
        vbX = ((clientX - rect.left) / rect.width) * 1000;
      }
      const rawMin = ((vbX - PLOT.L) / (PLOT.R - PLOT.L)) * 1440;
      return clamp(Math.round(rawMin / 5) * 5, 0, 1435);
    }

    stage.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      // On touch screens, allow native horizontal panning unless the user touches a cursor handle band
      if (e.pointerType === 'touch') {
        setCursorA(timeFromPointer(e.clientX, e.clientY));
        return;
      }
      dragging = true;
      activePointer = e.pointerId;
      try { stage.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      setCursorA(timeFromPointer(e.clientX, e.clientY));
      stage.focus({ preventScroll: true });
    });

    stage.addEventListener('pointermove', (e) => {
      if (!dragging || e.pointerId !== activePointer) return;
      setCursorA(timeFromPointer(e.clientX, e.clientY));
    });

    const endDrag = (e) => {
      if (!dragging || (e && e.pointerId !== activePointer)) return;
      dragging = false;
      activePointer = null;
      $('cursor-sr-status').textContent =
        `Cursor A ${fmtTime(state.cursorA)}, tide ${tideAt(STATIONS[state.stationId], state.cursorA).toFixed(2)} metres.`;
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    // Keyboard controls on chart stage
    stage.addEventListener('keydown', (e) => {
      if (isTypingTarget(e.target) || e.target.tagName === 'BUTTON') return;
      const step = e.shiftKey ? 30 : 5;
      if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault();
        if (state.cursorB !== null) {
          state.cursorB = clamp(state.cursorB + (e.key === 'ArrowLeft' ? -step : step), 0, 1435);
          renderDynamic(STATIONS[state.stationId]);
          $('cursor-sr-status').textContent = `Cursor B at ${fmtTime(state.cursorB)}.`;
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        setCursorA(state.cursorA - step, true, true);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        setCursorA(state.cursorA + step, true, true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCursorA(0, true, true);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCursorA(1435, true, true);
      } else if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        toggleCursorB();
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setCursorA(NOW_MIN, true);
      } else if (e.key === 'Escape') {
        if (state.cursorB !== null) {
          e.preventDefault();
          toggleCursorB(false);
        }
      }
    });

    // Native range input for assistive technology / touch alternative
    $('cursor-range').addEventListener('input', (e) => {
      setCursorA(Number(e.target.value));
    });

    // Global shortcut keys (outside inputs)
    document.addEventListener('keydown', (e) => {
      if (isTypingTarget(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target && e.target.closest && e.target.closest('#chart-stage')) return;
      if (e.key === 'n' || e.key === 'N') {
        setCursorA(NOW_MIN, true);
      } else if (e.key === 'Escape' && state.cursorB !== null) {
        toggleCursorB(false);
      }
    });

    // Ledger filters
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach((b) => {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        renderLedger(STATIONS[state.stationId]);
        renderChart(STATIONS[state.stationId], getStationData(STATIONS[state.stationId]));
      });
    });

    // Watch handover note form
    const form = $('watch-note-form');
    const noteInput = $('watch-note');
    noteInput.addEventListener('input', () => {
      $('note-save-state').textContent = 'EDITING · UNSAVED';
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = noteInput.value.trim().slice(0, 180);
      if (val) {
        state.notes[state.stationId] = val;
      } else {
        delete state.notes[state.stationId];
      }
      persist();
      $('note-save-state').textContent = val ? 'STAMPED · SAVED LOCALLY' : 'CLEARED';
      $('cursor-sr-status').textContent = val ? 'Watch note saved locally.' : 'Watch note cleared.';
    });
    $('btn-clear-note').addEventListener('click', () => {
      noteInput.value = '';
      delete state.notes[state.stationId];
      persist();
      $('note-save-state').textContent = 'CLEARED';
      noteInput.focus();
    });
  }

  // ---------- Boot ----------

  loadPersisted();
  renderAll();
  bindEvents();
  // On narrow viewports, centre initial view on the night-watch cursor so 22:30 is immediately visible
  keepCursorInView($('chart-stage'));
  let lastWidth = window.innerWidth;
  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    if ((lastWidth > 679 && w <= 679) || (lastWidth < 680 && w >= 680)) {
      keepCursorInView($('chart-stage'));
    }
    lastWidth = w;
  });
})();
