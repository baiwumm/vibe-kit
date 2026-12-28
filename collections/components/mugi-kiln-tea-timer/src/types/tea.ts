export type TemperatureUnit = 'C' | 'F';

export type TimerPace = 1 | 5;

export type InkTone = 'moss' | 'ink' | 'ochre';

export type SteepStatus = 'idle' | 'running' | 'paused' | 'complete';

export type InfusionIndex = 0 | 1 | 2;

export type SealNumeral = 'I' | 'II' | 'III';

export interface TeaLeaf {
  id: string;
  name: string;
  celsius: number;
  steeps: [number, number, number];
  note: string;
}

export interface TeaCardContent {
  brand: string;
  room: string;
  title: string;
  vessel: string;
  vesselDetail: string;
  leafHeading: string;
  leafMeta: string;
  infusionHeading: string;
  infusionMeta: string;
  infusionNames: [string, string, string];
  sealNumerals: [SealNumeral, SealNumeral, SealNumeral];
  pourWord: string;
  actions: {
    begin: string;
    pause: string;
    resume: string;
    again: string;
    reset: string;
    bell: string;
  };
  status: {
    idle: string;
    running: string;
    paused: string;
    complete: string;
    remainingSuffix: string;
  };
  completeNote: string;
  paceBadge: {
    real: string;
    preview: string;
  };
  aria: {
    card: string;
    leafGroup: string;
    infusionGroup: string;
    timer: string;
    live: string;
    bell: string;
    reset: string;
  };
  leaves: TeaLeaf[];
}
