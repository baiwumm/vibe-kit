type AudioWindow = Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext };

let sharedAudioContext: AudioContext | null = null;
let sharedOutput: DynamicsCompressorNode | null = null;
let lastBowlStart = -1;
let lastTapStart = -1;

function getOrCreateAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const audioWindow = window as AudioWindow;
  const AudioContextCtor = audioWindow.AudioContext ?? audioWindow.webkitAudioContext;
  if (!AudioContextCtor) return null;

  if (!sharedAudioContext) {
    sharedAudioContext = new AudioContextCtor();
    const compressor = sharedAudioContext.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-6, sharedAudioContext.currentTime);
    compressor.knee.setValueAtTime(8, sharedAudioContext.currentTime);
    compressor.ratio.setValueAtTime(8, sharedAudioContext.currentTime);
    compressor.attack.setValueAtTime(0.003, sharedAudioContext.currentTime);
    compressor.release.setValueAtTime(0.2, sharedAudioContext.currentTime);
    compressor.connect(sharedAudioContext.destination);
    sharedOutput = compressor;
  }
  if (sharedAudioContext.state !== 'running') {
    void sharedAudioContext.resume().catch(() => {});
  }
  return sharedAudioContext;
}

function playSilentUnlockPulse(context: AudioContext): void {
  try {
    const buffer = context.createBuffer(1, 1, context.sampleRate);
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    source.onended = () => {
      try {
        source.disconnect();
      } catch {
        // Node may already be disconnected.
      }
    };
    source.start(0);
  } catch {
    // Silent unlock is best-effort; audible voices schedule normally.
  }
}

/**
 * Call synchronously inside a user-gesture handler (Begin/Resume, unmute, Bell)
 * so browsers that gate Web Audio on transient gestures unlock the singleton.
 */
export function unlockCeramicAudio(): void {
  try {
    const context = getOrCreateAudioContext();
    if (!context) return;
    if (context.state !== 'running') playSilentUnlockPulse(context);
  } catch {
    // Audio is an enhancement; unsupported or blocked contexts stay silent.
  }
}

/**
 * Returns an existing context for non-gesture playback (timer completion).
 * Never creates a context outside a user gesture.
 */
function getPlaybackContext(): AudioContext | null {
  const context = sharedAudioContext;
  if (!context) return null;
  if (context.state !== 'running') {
    void context.resume().catch(() => {});
  }
  return context;
}

function createBowlPartial(
  context: AudioContext,
  destination: AudioNode,
  frequency: number,
  peakGain: number,
  attackSeconds: number,
  decaySeconds: number,
  startAt: number,
  detuneCents = 0,
  onEnded?: () => void,
): void {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(frequency, startAt);
  oscillator.detune.setValueAtTime(detuneCents, startAt);

  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(Math.max(peakGain, 0.0002), startAt + attackSeconds);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + attackSeconds + decaySeconds);

  oscillator.connect(envelope);
  envelope.connect(destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + attackSeconds + decaySeconds + 0.05);
  oscillator.onended = () => {
    try {
      oscillator.disconnect();
      envelope.disconnect();
    } finally {
      onEnded?.();
    }
  };
}

function createMalletTap(
  context: AudioContext,
  destination: AudioNode,
  startAt: number,
  level: number,
  onEnded?: () => void,
): void {
  const sampleRate = context.sampleRate;
  const frameCount = Math.max(1, Math.floor(sampleRate * 0.045));
  const buffer = context.createBuffer(1, frameCount, sampleRate);
  const samples = buffer.getChannelData(0);

  for (let index = 0; index < frameCount; index += 1) {
    const progress = index / frameCount;
    samples[index] = (Math.random() * 2 - 1) * (1 - progress) ** 3;
  }

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();

  source.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1450, startAt);
  filter.Q.setValueAtTime(0.9, startAt);
  envelope.gain.setValueAtTime(level, startAt);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.042);

  source.connect(filter);
  filter.connect(envelope);
  envelope.connect(destination);
  source.start(startAt);
  source.stop(startAt + 0.05);
  source.onended = () => {
    try {
      source.disconnect();
      filter.disconnect();
      envelope.disconnect();
    } finally {
      onEnded?.();
    }
  };
}

/**
 * Synthesizes a quiet stoneware singing-bowl chime: a 384 Hz root with a
 * slightly detuned twin for slow beating, a warm fifth and octave, a trace of
 * airy shimmer, and a soft 18 ms mallet onset. Uses an existing gesture-unlocked
 * AudioContext and never creates one outside a user gesture.
 */
export function playBowlChime(): void {
  try {
    const context = getPlaybackContext();
    if (!context || !sharedOutput) return;

    const now = context.currentTime;
    if (lastBowlStart >= 0 && now - lastBowlStart < 0.08) return;
    lastBowlStart = now;

    const startAt = now + 0.012;
    const master = context.createGain();
    const warmFilter = context.createBiquadFilter();

    master.gain.setValueAtTime(0.82, startAt);
    warmFilter.type = 'lowpass';
    warmFilter.frequency.setValueAtTime(5200, startAt);
    warmFilter.Q.setValueAtTime(0.4, startAt);
    master.connect(warmFilter);
    warmFilter.connect(sharedOutput);

    let remainingPartials = 6;
    const onPartialEnded = () => {
      remainingPartials -= 1;
      if (remainingPartials <= 0) {
        try {
          master.disconnect();
          warmFilter.disconnect();
        } catch {
          // Already disconnected.
        }
      }
    };

    const attack = 0.018;
    createBowlPartial(context, master, 384, 0.24, attack, 2.8, startAt, 0, onPartialEnded);
    createBowlPartial(context, master, 384, 0.11, attack + 0.004, 2.65, startAt, 7, onPartialEnded);
    createBowlPartial(context, master, 576, 0.07, attack, 2.3, startAt, 0, onPartialEnded);
    createBowlPartial(context, master, 768.8, 0.06, attack + 0.003, 2.0, startAt, 0, onPartialEnded);
    createBowlPartial(context, master, 1152, 0.024, attack + 0.006, 1.45, startAt, 0, onPartialEnded);
    createBowlPartial(context, master, 1538, 0.01, attack + 0.008, 0.95, startAt, 0, onPartialEnded);
    createMalletTap(context, master, startAt, 0.026);
  } catch {
    // Audio is an enhancement; unsupported or blocked contexts stay silent.
  }
}

/**
 * A dry bamboo tap for leaf and infusion changes: a short 320 Hz pulse that
 * settles to 250 Hz, with a feather of filtered noise for the reed contact.
 * Called from click handlers, so it unlocks audio inside the user gesture.
 */
export function playBambooTap(): void {
  try {
    const context = getOrCreateAudioContext();
    if (!context || !sharedOutput) return;

    const now = context.currentTime;
    if (lastTapStart >= 0 && now - lastTapStart < 0.035) return;
    lastTapStart = now;

    const startAt = now + 0.004;
    const master = context.createGain();
    master.gain.setValueAtTime(0.72, startAt);
    master.connect(sharedOutput);

    let remainingSources = 2;
    const onSourceEnded = () => {
      remainingSources -= 1;
      if (remainingSources <= 0) {
        try {
          master.disconnect();
        } catch {
          // Already disconnected.
        }
      }
    };

    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(320, startAt);
    oscillator.frequency.exponentialRampToValueAtTime(250, startAt + 0.03);
    envelope.gain.setValueAtTime(0.0001, startAt);
    envelope.gain.exponentialRampToValueAtTime(0.06, startAt + 0.004);
    envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.03);
    oscillator.connect(envelope);
    envelope.connect(master);
    oscillator.start(startAt);
    oscillator.stop(startAt + 0.05);
    oscillator.onended = () => {
      try {
        oscillator.disconnect();
        envelope.disconnect();
      } finally {
        onSourceEnded();
      }
    };

    createMalletTap(context, master, startAt, 0.014, onSourceEnded);
  } catch {
    // Keep interactions silent when Web Audio is unavailable.
  }
}
