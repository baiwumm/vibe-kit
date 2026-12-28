import {
  Fragment,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';

export type SoundCue = 'move' | 'toggle' | 'confirm';

export interface WidgetPreset {
  brand: string;
  packageName: string;
  curlBaseUrl: string;
  version: string;
  sizeLabel: string;
}

export interface WidgetCopy {
  tablistLabel: string;
  optionsLabel: string;
  packageContext: string;
  scriptContext: string;
  optionCountTemplate: string;
  devLabel: string;
  globalLabel: string;
  exactLabel: string;
  betaLabel: string;
  autoYesLabel: string;
  copyLabel: string;
  copiedLabel: string;
  selectedLabel: string;
  copyButtonLabel: string;
  copySuccessPrefix: string;
  copyFallbackAnnouncement: string;
}

export interface InstallWidgetProps {
  preset?: Partial<WidgetPreset>;
  copy?: Partial<WidgetCopy>;
  dark?: boolean;
  sound?: boolean;
  className?: string;
  onSound?: (cue: SoundCue) => void;
}

/*__WIDGET_PRESET_START__*/
const DEFAULT_WIDGET_PRESET: WidgetPreset = {
  brand: 'Orrin',
  packageName: '@orrin/core',
  curlBaseUrl: 'https://orrin.example',
  version: 'v1.8.2',
  sizeLabel: '9.6 kB',
};
/*__WIDGET_PRESET_END__*/

/*__WIDGET_COPY_START__*/
const DEFAULT_WIDGET_COPY: WidgetCopy = {
  tablistLabel: 'Package manager',
  optionsLabel: 'Install options',
  packageContext: 'Package',
  scriptContext: 'Script',
  optionCountTemplate: '{count}/{total} on',
  devLabel: 'Dev',
  globalLabel: 'Global',
  exactLabel: 'Exact',
  betaLabel: 'Beta',
  autoYesLabel: 'Auto yes',
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
  selectedLabel: 'Selected',
  copyButtonLabel: 'Copy install command',
  copySuccessPrefix: 'Copied to clipboard',
  copyFallbackAnnouncement: 'Clipboard blocked — command selected for manual copy',
};
/*__WIDGET_COPY_END__*/

type ManagerId = 'npm' | 'pnpm' | 'bun' | 'yarn' | 'curl';
type PackageFlagKey = 'dev' | 'global' | 'exact' | 'beta';
type FlagKey = PackageFlagKey | 'autoYes';
type TokenTone = 'bin' | 'verb' | 'pkg' | 'flag' | 'pipe';

interface FlagState {
  dev: boolean;
  global: boolean;
  exact: boolean;
  beta: boolean;
  autoYes: boolean;
}

interface CommandToken {
  id: string;
  text: string;
  tone: TokenTone;
}

interface CopyReceipt {
  command: string;
  kind: 'copied' | 'selected';
  nonce: number;
}

const MANAGERS: ReadonlyArray<{
  id: ManagerId;
  label: string;
  verb: string;
  devFlag: string;
  globalFlag: string | null;
  exactFlag: string;
}> = [
  { id: 'npm', label: 'npm', verb: 'install', devFlag: '-D', globalFlag: '-g', exactFlag: '--save-exact' },
  { id: 'pnpm', label: 'pnpm', verb: 'add', devFlag: '-D', globalFlag: '-g', exactFlag: '--save-exact' },
  { id: 'bun', label: 'bun', verb: 'add', devFlag: '--dev', globalFlag: '-g', exactFlag: '--exact' },
  { id: 'yarn', label: 'yarn', verb: 'add', devFlag: '-D', globalFlag: null, exactFlag: '--exact' },
  { id: 'curl', label: 'curl', verb: '-fsSL', devFlag: '', globalFlag: '', exactFlag: '' },
];

const INITIAL_FLAGS: FlagState = {
  dev: true,
  global: false,
  exact: false,
  beta: false,
  autoYes: false,
};

const WIDGET_STYLES = `
.ciw-root .font-brand { font-family: "Space Grotesk", "Inter", ui-sans-serif, system-ui, sans-serif; }
.ciw-no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
.ciw-no-scrollbar::-webkit-scrollbar { display: none; }
.ciw-check-path { stroke-dasharray: 24; }
.ciw-focus:focus-visible { outline: 2px solid #2563EB; outline-offset: 2px; }
.ciw-dark-focus:focus-visible { outline-color: #7DD3FC; }
@keyframes ciw-check-draw { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: no-preference) {
  .ciw-check-path { animation: ciw-check-draw 220ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
}
@media (prefers-reduced-motion: reduce) {
  .ciw-root, .ciw-root *, .ciw-root *::before, .ciw-root *::after {
    animation-duration: 0.01ms !important;
    animation-delay: 0ms !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
  }
}
`;

let sharedAudioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    if (!sharedAudioContext || sharedAudioContext.state === 'closed') {
      sharedAudioContext = new Ctor();
    }
    if (sharedAudioContext.state === 'suspended') {
      void sharedAudioContext.resume().catch(() => undefined);
    }
    return sharedAudioContext;
  } catch {
    return null;
  }
}

function scheduleTone(
  ctx: AudioContext,
  options: { type: OscillatorType; from: number; to?: number; delay: number; duration: number; peak: number },
): void {
  const start = ctx.currentTime + options.delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = options.type;
  osc.frequency.setValueAtTime(options.from, start);
  if (options.to !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, options.to), start + options.duration);
  }
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(options.peak, start + Math.min(0.006, options.duration / 3));
  gain.gain.exponentialRampToValueAtTime(0.0001, start + options.duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.onended = () => {
    osc.disconnect();
    gain.disconnect();
  };
  osc.start(start);
  osc.stop(start + options.duration + 0.01);
}

function scheduleClick(ctx: AudioContext, delay: number, duration: number, cutoff: number, peak: number): void {
  const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    const envelope = 1 - i / length;
    data[i] = (Math.random() * 2 - 1) * envelope * envelope;
  }
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  filter.type = 'highpass';
  filter.frequency.value = cutoff;
  const start = ctx.currentTime + delay;
  gain.gain.setValueAtTime(peak, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.buffer = buffer;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.onended = () => {
    source.disconnect();
    filter.disconnect();
    gain.disconnect();
  };
  source.start(start);
  source.stop(start + duration + 0.005);
}

export function playUiCue(cue: SoundCue): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    if (cue === 'move') {
      scheduleClick(ctx, 0, 0.012, 2600, 0.035);
      scheduleTone(ctx, { type: 'triangle', from: 210, to: 132, delay: 0, duration: 0.048, peak: 0.04 });
    } else if (cue === 'toggle') {
      scheduleClick(ctx, 0, 0.009, 3400, 0.018);
      scheduleTone(ctx, { type: 'sine', from: 540, to: 430, delay: 0, duration: 0.034, peak: 0.022 });
    } else {
      scheduleClick(ctx, 0, 0.008, 3000, 0.014);
      scheduleTone(ctx, { type: 'sine', from: 659.25, delay: 0, duration: 0.11, peak: 0.032 });
      scheduleTone(ctx, { type: 'sine', from: 987.77, delay: 0.055, duration: 0.14, peak: 0.028 });
    }
  } catch {
    // Audio feedback is optional; never block the interaction.
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy execCommand path.
  }

  if (typeof document === 'undefined') return false;
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '-9999px';
  area.style.left = '0';
  area.style.opacity = '0';
  document.body.appendChild(area);
  let copied = false;
  try {
    area.focus({ preventScroll: true });
    area.select();
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    area.remove();
  }
  return copied;
}

function buildCommand(
  active: ManagerId,
  flags: FlagState,
  preset: WidgetPreset,
): { tokens: CommandToken[]; plain: string } {
  const tokens: CommandToken[] = [];

  if (active === 'curl') {
    const baseUrl = preset.curlBaseUrl.replace(/\/+$/, '');
    const scriptUrl = `${baseUrl}${flags.beta ? '/beta' : ''}/install.sh`;
    tokens.push(
      { id: 'bin:curl', text: 'curl', tone: 'bin' },
      { id: 'verb:curl', text: '-fsSL', tone: 'verb' },
      { id: 'pkg:curl', text: scriptUrl, tone: 'pkg' },
      { id: 'pipe', text: '|', tone: 'pipe' },
      { id: 'shell', text: 'sh', tone: 'verb' },
    );
    if (flags.autoYes) {
      tokens.push(
        { id: 'flag:autoYes:s', text: '-s', tone: 'flag' },
        { id: 'flag:autoYes:dd', text: '--', tone: 'flag' },
        { id: 'flag:autoYes:yes', text: '--yes', tone: 'flag' },
      );
    }
  } else {
    const spec = MANAGERS.find((item) => item.id === active) ?? MANAGERS[0];
    tokens.push({ id: `bin:${active}`, text: spec.label, tone: 'bin' });
    if (active === 'yarn' && flags.global) {
      tokens.push({ id: `verb:${active}:global`, text: 'global', tone: 'verb' });
      tokens.push({ id: `verb:${active}:add`, text: 'add', tone: 'verb' });
    } else {
      tokens.push({ id: `verb:${active}`, text: spec.verb, tone: 'verb' });
    }

    const pkgText = `${preset.packageName}${flags.beta ? '@beta' : ''}`;
    tokens.push({ id: `pkg:${preset.packageName}:${flags.beta ? 'beta' : 'stable'}`, text: pkgText, tone: 'pkg' });

    if (flags.dev && !flags.global) {
      tokens.push({ id: 'flag:dev', text: spec.devFlag, tone: 'flag' });
    }
    if (flags.global && spec.globalFlag) {
      tokens.push({ id: 'flag:global', text: spec.globalFlag, tone: 'flag' });
    }
    if (flags.exact) {
      tokens.push({ id: 'flag:exact', text: spec.exactFlag, tone: 'flag' });
    }
  }

  return { tokens, plain: tokens.map((token) => token.text).join(' ') };
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function CopyGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4H6.5A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 14.5H9" />
    </svg>
  );
}

function CheckGlyph({ animate }: { animate: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
      <path className={animate ? 'ciw-check-path' : undefined} d="M5 12.5l4.3 4.3L19 7" />
    </svg>
  );
}

export default function InstallWidget({
  preset: presetOverride,
  copy: copyOverride,
  dark = false,
  sound = true,
  className = '',
  onSound,
}: InstallWidgetProps) {
  const preset = useMemo<WidgetPreset>(
    () => ({ ...DEFAULT_WIDGET_PRESET, ...presetOverride }),
    [presetOverride],
  );
  const labels = useMemo<WidgetCopy>(
    () => ({ ...DEFAULT_WIDGET_COPY, ...copyOverride }),
    [copyOverride],
  );

  const [active, setActive] = useState<ManagerId>('npm');
  const [flags, setFlags] = useState<FlagState>(INITIAL_FLAGS);
  const [receipt, setReceipt] = useState<CopyReceipt | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const { tokens, plain: command } = useMemo(
    () => buildCommand(active, flags, preset),
    [active, flags, preset],
  );

  const receiptKind = receipt && receipt.command === command ? receipt.kind : 'idle';
  const instanceId = useId().replace(/:/g, '');
  const tabIdPrefix = `ciw-${instanceId}-tab`;
  const panelId = `ciw-${instanceId}-panel`;
  const isCurl = active === 'curl';
  const activeIndex = MANAGERS.findIndex((manager) => manager.id === active);

  const activeOptionCount = isCurl
    ? Number(flags.beta) + Number(flags.autoYes)
    : Number(flags.dev) + Number(flags.global) + Number(flags.exact) + Number(flags.beta);
  const totalOptionCount = isCurl ? 2 : 4;

  const tabListRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const commandTextRef = useRef<HTMLSpanElement>(null);
  const receiptTimerRef = useRef<number | undefined>(undefined);
  const nonceRef = useRef(0);
  const activeIndexRef = useRef(activeIndex);
  const springFrameRef = useRef<number | null>(null);
  const springPosRef = useRef({ x: 0, velocity: 0 });
  const springTargetRef = useRef(0);
  const measuredOnceRef = useRef(false);
  const prevTokenIdsRef = useRef<Set<string>>(new Set());
  const activeAnimationsRef = useRef<Set<Animation>>(new Set());

  const emitSound = useCallback(
    (cue: SoundCue) => {
      if (sound) playUiCue(cue);
      onSound?.(cue);
    },
    [onSound, sound],
  );

  const applyPillX = useCallback((x: number) => {
    const pill = pillRef.current;
    if (pill) pill.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
  }, []);

  const startSpringTo = useCallback(
    (targetX: number, immediate: boolean) => {
      springTargetRef.current = targetX;
      if (springFrameRef.current !== null) {
        cancelAnimationFrame(springFrameRef.current);
        springFrameRef.current = null;
      }
      if (immediate || prefersReducedMotion()) {
        springPosRef.current = { x: targetX, velocity: 0 };
        applyPillX(targetX);
        return;
      }

      let lastTime = performance.now();
      const tick = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.032);
        lastTime = now;
        const state = springPosRef.current;
        let { x, velocity } = state;
        const stiffness = 470;
        const damping = 34;
        const mass = 0.9;
        const steps = 2;
        const step = dt / steps;
        for (let i = 0; i < steps; i += 1) {
          const force = -stiffness * (x - springTargetRef.current) - damping * velocity;
          velocity += (force / mass) * step;
          x += velocity * step;
        }
        const done =
          Math.abs(springTargetRef.current - x) < 0.06 && Math.abs(velocity) < 0.6;
        if (done) {
          x = springTargetRef.current;
          velocity = 0;
        }
        springPosRef.current = { x, velocity };
        applyPillX(x);
        if (done) {
          springFrameRef.current = null;
          return;
        }
        springFrameRef.current = requestAnimationFrame(tick);
      };
      springFrameRef.current = requestAnimationFrame(tick);
    },
    [applyPillX],
  );

  const measureTabs = useCallback(
    (snap: boolean) => {
      const list = tabListRef.current;
      const pill = pillRef.current;
      if (!list || !pill) return;
      const buttons = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
      const positions = buttons.map((button) => button.offsetLeft);
      const widths = buttons.map((button) => button.offsetWidth);
      const targetIndex = Math.max(0, Math.min(buttons.length - 1, activeIndexRef.current));
      const targetX = positions[targetIndex] ?? 0;
      const targetWidth = widths[targetIndex] ?? widths[0] ?? 0;
      if (targetWidth > 0 && pill.style.width !== `${targetWidth}px`) {
        pill.style.width = `${targetWidth}px`;
      }
      const immediate = snap || !measuredOnceRef.current;
      measuredOnceRef.current = true;
      startSpringTo(targetX, immediate);
    },
    [startSpringTo],
  );

  useLayoutEffect(() => {
    activeIndexRef.current = activeIndex;
    measureTabs(false);
  }, [activeIndex, measureTabs]);

  useEffect(() => {
    measureTabs(true);
    const list = tabListRef.current;
    if (!list) return;
    const handleResize = () => measureTabs(true);
    const observer = new ResizeObserver(handleResize);
    observer.observe(list);
    list.querySelectorAll<HTMLButtonElement>('[role="tab"]').forEach((button) => observer.observe(button));
    window.addEventListener('resize', handleResize);
    if (document.fonts) {
      let alive = true;
      void document.fonts.ready.then(() => {
        if (alive) measureTabs(true);
      });
      return () => {
        alive = false;
        observer.disconnect();
        window.removeEventListener('resize', handleResize);
        if (springFrameRef.current !== null) cancelAnimationFrame(springFrameRef.current);
      };
    }
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      if (springFrameRef.current !== null) cancelAnimationFrame(springFrameRef.current);
    };
  }, [measureTabs]);

  useLayoutEffect(() => {
    const scope = commandTextRef.current;
    const currentIds = tokens.map((token) => token.id);
    const previousIds = prevTokenIdsRef.current;

    if (previousIds.size > 0 && scope && !prefersReducedMotion()) {
      const freshNodes = Array.from(scope.querySelectorAll<HTMLElement>('[data-token-id]')).filter(
        (node) => !previousIds.has(node.dataset.tokenId ?? ''),
      );
      freshNodes.forEach((node) => {
        const animation = node.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 4px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          { duration: 180, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
        );
        activeAnimationsRef.current.add(animation);
        const release = () => activeAnimationsRef.current.delete(animation);
        animation.onfinish = release;
        animation.oncancel = release;
      });
    }

    prevTokenIdsRef.current = new Set(currentIds);
  }, [tokens]);

  useEffect(() => {
    const animations = activeAnimationsRef.current;
    return () => {
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      if (receiptTimerRef.current !== undefined) window.clearTimeout(receiptTimerRef.current);
    };
  }, []);

  const updateTrackOverflow = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const nextLeft = track.scrollLeft > 2;
    const nextRight = track.scrollLeft + track.clientWidth < track.scrollWidth - 2;
    setCanScrollLeft((prev) => (prev === nextLeft ? prev : nextLeft));
    setCanScrollRight((prev) => (prev === nextRight ? prev : nextRight));
  }, []);

  const previousActiveRef = useRef<ManagerId>(active);
  const mountedScrollRef = useRef(false);
  const prevCommandLengthRef = useRef(command.length);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const initial = !mountedScrollRef.current;
    const managerChanged = previousActiveRef.current !== active;
    const prevLength = prevCommandLengthRef.current;
    mountedScrollRef.current = true;
    previousActiveRef.current = active;
    prevCommandLengthRef.current = command.length;
    if (initial || managerChanged) {
      track.scrollTo({ left: 0, behavior: 'auto' });
    } else if (command.length > prevLength) {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      track.scrollTo({ left: maxScroll, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
    const frame = requestAnimationFrame(updateTrackOverflow);
    return () => cancelAnimationFrame(frame);
  }, [active, command, updateTrackOverflow]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(updateTrackOverflow);
    observer.observe(track);
    if (document.fonts) void document.fonts.ready.then(updateTrackOverflow);
    updateTrackOverflow();
    return () => observer.disconnect();
  }, [updateTrackOverflow]);

  const selectManager = useCallback(
    (id: ManagerId) => {
      activeIndexRef.current = MANAGERS.findIndex((manager) => manager.id === id);
      setActive((prev) => (prev === id ? prev : id));
      emitSound('move');
    },
    [emitSound],
  );

  const handleTabKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
      let nextIndex: number | null = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % MANAGERS.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + MANAGERS.length) % MANAGERS.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = MANAGERS.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      const nextManager = MANAGERS[nextIndex];
      selectManager(nextManager.id);
      const buttons = tabListRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      buttons?.[nextIndex]?.focus();
    },
    [selectManager],
  );

  const toggleFlag = useCallback(
    (key: FlagKey) => {
      setFlags((prev) => {
        const next = { ...prev, [key]: !prev[key] };
        if (key === 'dev' && next.dev) next.global = false;
        if (key === 'global' && next.global) next.dev = false;
        return next;
      });
      emitSound('toggle');
    },
    [emitSound],
  );

  const selectVisibleCommand = useCallback(() => {
    const node = commandTextRef.current;
    if (!node || typeof window === 'undefined') return;
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  }, []);

  const handleCopy = useCallback(async () => {
    const targetCommand = command;
    const ok = await copyTextToClipboard(targetCommand);
    if (receiptTimerRef.current !== undefined) window.clearTimeout(receiptTimerRef.current);
    nonceRef.current += 1;
    const nonce = nonceRef.current;
    setReceipt({ command: targetCommand, kind: ok ? 'copied' : 'selected', nonce });
    receiptTimerRef.current = window.setTimeout(() => {
      setReceipt((current) => (current?.nonce === nonce ? null : current));
    }, 1600);

    if (ok) {
      emitSound('confirm');
    } else {
      selectVisibleCommand();
    }
  }, [command, emitSound, selectVisibleCommand]);

  const optionItems: Array<{ key: FlagKey; label: string; pressed: boolean }> = isCurl
    ? [
        { key: 'beta', label: labels.betaLabel, pressed: flags.beta },
        { key: 'autoYes', label: labels.autoYesLabel, pressed: flags.autoYes },
      ]
    : [
        { key: 'dev', label: labels.devLabel, pressed: flags.dev },
        { key: 'global', label: labels.globalLabel, pressed: flags.global },
        { key: 'exact', label: labels.exactLabel, pressed: flags.exact },
        { key: 'beta', label: labels.betaLabel, pressed: flags.beta },
      ];

  const toneClass: Record<TokenTone, string> = {
    bin: 'text-[#7DD3FC] font-medium',
    verb: 'text-[#E6E9EF]',
    pkg: 'text-[#F5C26B] font-medium',
    flag: 'text-[#6EE7B7] font-medium',
    pipe: 'text-[#8B93A2]',
  };

  const cardSurface = dark
    ? 'border-white/10 bg-[#15171C] text-[#F4F5F7] shadow-[0_1px_2px_rgba(0,0,0,0.4),0_20px_48px_-24px_rgba(0,0,0,0.8)]'
    : 'border-[#DFE2E8] bg-white text-[#101114] shadow-[0_1px_2px_rgba(16,24,40,0.04),0_18px_40px_-22px_rgba(16,24,40,0.18)]';
  const trackSurface = dark ? 'border-white/8 bg-[#0E1014]' : 'border-[#E2E5EB] bg-[#ECEEF1]';
  const pillSurface = dark
    ? 'bg-[#2B303B] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]'
    : 'bg-white shadow-[0_1px_2px_rgba(16,24,40,0.1),0_0_0_1px_rgba(16,24,40,0.06)]';
  const optionTrackSurface = dark ? 'bg-[#0E1014]' : 'bg-[#ECEEF1]';
  const hairline = dark ? 'border-white/10' : 'border-[#E4E7EC]';

  return (
    <section
      className={`ciw-root w-full max-w-150 rounded-xl border ${cardSurface} ${className}`}
      aria-label={`${preset.brand} package installer`}
    >
      <style href="orrin-install-widget" precedence="default">{WIDGET_STYLES}</style>

      <div className={`flex h-10 items-center justify-between border-b px-3.5 ${hairline}`}>
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 20 20" className="size-5 shrink-0" aria-hidden="true">
            <rect width="20" height="20" rx="5" fill="#2563EB" />
            <rect x="6.25" y="6.25" width="7.5" height="7.5" rx="2" fill="#FFFFFF" />
          </svg>
          <span className="font-brand text-[14px] font-semibold tracking-[-0.02em]">{preset.brand}</span>
        </div>
        <div className={`font-mono text-[11px] tabular-nums ${dark ? 'text-[#9BA3B0]' : 'text-[#5D6470]'}`}>
          <span>{preset.version}</span>
          <span className="mx-1.5 opacity-60" aria-hidden="true">·</span>
          <span>{preset.sizeLabel}</span>
        </div>
      </div>

      <div className="px-3 pt-2 pb-2.5">
        <div className={`rounded-lg border p-0.75 ${trackSurface}`}>
          <div
            ref={tabListRef}
            role="tablist"
            aria-label={labels.tablistLabel}
            aria-orientation="horizontal"
            className="relative grid grid-cols-5"
          >
            <span
              ref={pillRef}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 rounded-md ${pillSurface}`}
              style={{ transform: 'translate3d(0px, 0, 0)' }}
            />
            {MANAGERS.map((manager, index) => {
              const selected = manager.id === active;
              return (
                <button
                  key={manager.id}
                  type="button"
                  role="tab"
                  id={`${tabIdPrefix}-${manager.id}`}
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectManager(manager.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`ciw-focus relative z-10 h-8 rounded-md font-mono text-[12.5px] font-medium transition-colors duration-150 focus-visible:z-20 ${
                    selected
                      ? dark
                        ? 'text-[#F4F5F7]'
                        : 'text-[#101114]'
                      : dark
                        ? 'text-[#A0A7B3] hover:text-[#F4F5F7]'
                        : 'text-[#5D6470] hover:text-[#101114]'
                  }`}
                >
                  {manager.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="px-3 pb-2.5">
        <div
          role="tabpanel"
          id={panelId}
          aria-labelledby={`${tabIdPrefix}-${active}`}
          className={`flex h-12 items-center rounded-lg border px-3.5 ${
            dark ? 'border-white/10 bg-[#0B0C10]' : 'border-[#1E222B] bg-[#101216]'
          }`}
        >
          <div className="flex min-w-0 flex-1 items-center">
            <span className="mr-3 shrink-0 select-none font-mono text-[13.5px] text-[#828B9B]" aria-hidden="true">$</span>
            <div className="relative flex min-w-0 flex-1 items-center overflow-hidden">
              <div
                ref={trackRef}
                onScroll={updateTrackOverflow}
                className="ciw-no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-1 font-mono text-[13.5px] leading-6"
              >
                <span ref={commandTextRef} className="inline">
                  {tokens.map((token, index) => (
                    <Fragment key={token.id}>
                      <span data-token-id={token.id} className={`inline-block whitespace-nowrap ${toneClass[token.tone]}`}>
                        {token.text}
                      </span>
                      {index < tokens.length - 1 ? ' ' : null}
                    </Fragment>
                  ))}
                </span>
              </div>
              {canScrollLeft ? (
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r to-transparent ${
                    dark ? 'from-[#0B0C10]' : 'from-[#101216]'
                  }`}
                />
              ) : null}
              {canScrollRight ? (
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l to-transparent ${
                    dark ? 'from-[#0B0C10]' : 'from-[#101216]'
                  }`}
                />
              ) : null}
            </div>
          </div>

          <button
            type="button"
            data-copy-button
            aria-label={receiptKind === 'copied' ? labels.copiedLabel : receiptKind === 'selected' ? labels.selectedLabel : labels.copyButtonLabel}
            onClick={() => void handleCopy()}
            className={`ciw-focus ciw-dark-focus ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border px-0 sm:w-24 sm:px-2 font-sans text-[12px] font-semibold transition-[background-color,border-color,color,transform] duration-150 active:translate-y-px ${
              receiptKind === 'copied'
                ? 'border-[#34D399]/40 bg-[#103227] text-[#6EE7B7] shadow-[inset_0_1px_0_rgba(110,231,183,0.12)]'
                : receiptKind === 'selected'
                  ? 'border-[#F5C26B]/45 bg-[#2C2314] text-[#FCD34D]'
                  : 'border-[#363B46] bg-[#1C1F27] text-[#F1F3F7] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_1px_2px_rgba(0,0,0,0.35)] hover:border-[#4D5564] hover:bg-[#252934]'
            }`}
          >
            <span className="relative flex size-4 shrink-0 items-center justify-center">
              <span
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${
                  receiptKind === 'idle' || receiptKind === 'selected' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <CopyGlyph />
              </span>
              <span
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${
                  receiptKind === 'copied' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <span key={`check-${receipt?.nonce ?? 0}`} className="flex size-4 items-center justify-center">
                  <CheckGlyph animate={receiptKind === 'copied'} />
                </span>
              </span>
            </span>
            <span className="relative ml-1.5 hidden h-4 w-14 shrink-0 items-center justify-center sm:flex">
              <span
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${
                  receiptKind === 'idle' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {labels.copyLabel}
              </span>
              <span
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${
                  receiptKind === 'copied' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {labels.copiedLabel}
              </span>
              <span
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${
                  receiptKind === 'selected' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {labels.selectedLabel}
              </span>
            </span>
          </button>
        </div>
      </div>

      <div className={`flex h-12 items-center gap-2 border-t px-3 ${hairline} ${dark ? 'bg-[#13151A]' : 'bg-[#FCFCFD]'}`}>
        <div
          role="group"
          aria-label={labels.optionsLabel}
          className={`ciw-no-scrollbar flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto rounded-lg p-0.75 ${optionTrackSurface}`}
        >
          {optionItems.map((option) => (
            <button
              key={option.key}
              type="button"
              aria-pressed={option.pressed}
              onClick={() => toggleFlag(option.key)}
              className={`ciw-focus h-8 shrink-0 rounded-md px-2 font-sans text-[12px] font-medium transition-[background-color,color,box-shadow] duration-150 sm:px-3 ${
                option.pressed
                  ? dark
                    ? 'bg-[#2B303B] text-[#F4F5F7] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]'
                    : 'bg-white text-[#101114] shadow-[0_1px_2px_rgba(16,24,40,0.1),0_0_0_1px_rgba(16,24,40,0.06)]'
                  : dark
                    ? 'text-[#A0A7B3] hover:text-white'
                    : 'text-[#5D6470] hover:text-[#101114]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className={`ml-auto flex shrink-0 items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.08em] ${dark ? 'text-[#9BA3B0]' : 'text-[#5D6470]'}`}>
          <span className="hidden sm:inline">{isCurl ? labels.scriptContext : labels.packageContext}</span>
          <span className="tabular-nums">
            {labels.optionCountTemplate
              .replace('{count}', String(activeOptionCount))
              .replace('{total}', String(totalOptionCount))}
          </span>
        </div>
      </div>

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {receipt && receipt.command === command
          ? receipt.kind === 'copied'
            ? `${labels.copySuccessPrefix}: ${receipt.command}`
            : labels.copyFallbackAnnouncement
          : ''}
      </div>
    </section>
  );
}
