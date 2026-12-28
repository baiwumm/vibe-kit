import type { InkTone, TeaCardContent, TemperatureUnit, TimerPace } from './types/tea';

export const documentMeta = {
  title: 'Mugi Kiln — Steep Ritual Tea Timer',
  description:
    'A quiet Wabi-Sabi tea steep timer with four leaf profiles, a hand-brushed ink progress ring, synthesized ceramic bowl chimes, studio controls, and a copyable React TSX drawer.',
};

export const teaCardContent: TeaCardContent = {
  brand: 'Mugi Kiln',
  room: 'Stoneware Tea Room',
  title: 'Steep Ritual',
  vessel: '160 ml shiboridashi',
  vesselDetail: '4 g leaf · soft water',
  leafHeading: 'The leaf',
  leafMeta: 'Four in the jar',
  infusionHeading: 'Infusion',
  infusionMeta: 'Three pours',
  infusionNames: ['1st', '2nd', '3rd'],
  sealNumerals: ['I', 'II', 'III'],
  pourWord: 'pour',
  actions: {
    begin: 'Begin steep',
    pause: 'Pause',
    resume: 'Resume',
    again: 'Steep again',
    reset: 'Reset',
    bell: 'Hear the bowl',
  },
  status: {
    idle: 'Quiet · ready when you are',
    running: 'Steeping',
    paused: 'Held',
    complete: 'Leaf opened · pour slowly',
    remainingSuffix: 'left',
  },
  completeNote: 'The leaf has opened',
  paceBadge: {
    real: '1× real time',
    preview: '5× preview',
  },
  aria: {
    card: 'Mugi Kiln steep ritual tea timer',
    leafGroup: 'Choose a tea leaf',
    infusionGroup: 'Choose an infusion',
    timer: 'Steep countdown',
    live: 'Timer status',
    bell: 'Preview the ceramic bowl chime',
    reset: 'Reset the steep timer',
  },
  leaves: [
    {
      id: 'dew-grass',
      name: 'Dew Grass',
      celsius: 76,
      steeps: [50, 25, 60],
      note: 'Steamed reed, sweet pea, and the hush of warm rain.',
    },
    {
      id: 'shade-veil',
      name: 'Shade Veil',
      celsius: 58,
      steeps: [95, 35, 80],
      note: 'Velvet umami, cool kelp broth, and moss gathered at dawn.',
    },
    {
      id: 'plum-ember',
      name: 'Plum Ember',
      celsius: 90,
      steeps: [42, 52, 75],
      note: 'Charred plum skin, wild orchid, and rain-dark orchard stone.',
    },
    {
      id: 'roasted-husk',
      name: 'Roasted Husk',
      celsius: 96,
      steeps: [32, 45, 62],
      note: 'Toasted barley, cedar smoke, and a whisper of cacao nib.',
    },
  ],
};

export const stageContent = {
  pageHeading: 'Mugi Kiln — Steep Ritual Tea Timer',
  chrome: {
    groupLabel: 'Stage controls',
    mute: 'Mute automatic chimes',
    unmute: 'Unmute automatic chimes',
    controls: 'Controls',
    code: 'Code',
  },
  controls: {
    title: 'Timer settings',
    subtitle: 'Tune the room to your pace.',
    close: 'Close timer settings',
    paceLabel: 'Timer pace',
    paceOptions: [
      { value: 1 as TimerPace, label: '1× Real-Time', hint: 'True steep' },
      { value: 5 as TimerPace, label: '5× Preview', hint: 'Fast studio' },
    ],
    temperatureLabel: 'Temperature',
    temperatureOptions: [
      { value: 'C' as TemperatureUnit, label: '°C' },
      { value: 'F' as TemperatureUnit, label: '°F' },
    ],
    inkLabel: 'Ring ink tone',
    inkOptions: [
      { value: 'moss' as InkTone, label: 'Moss', swatch: '#5E7058' },
      { value: 'ink' as InkTone, label: 'Sumi', swatch: '#2B2722' },
      { value: 'ochre' as InkTone, label: 'Clay', swatch: '#A45F40' },
    ],
    reset: 'Reset defaults',
    resetHint: '1× pace · °C · Moss ink',
    footnote: 'Changes stay in this preview.',
  },
  code: {
    title: 'Standalone TSX',
    fileName: 'SteepRitualCard.tsx',
    copy: 'Copy TSX',
    copied: 'Copied',
    copyFailed: 'Select & copy',
    close: 'Close code drawer',
    regionLabel: 'Standalone React component source code',
    stack: 'React 19 · Tailwind CSS v4 · lucide-react',
    format: 'UTF-8 · LF',
    linesSuffix: 'lines',
    copyAnnouncement: 'Standalone TSX copied to clipboard.',
    copyFallback: 'Clipboard unavailable. The source is selected for manual copying.',
  },
};
