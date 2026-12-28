import { useEffect, useRef, useState } from 'react';
import { Bell, Pause, Play, RotateCcw } from 'lucide-react';
import BrushProgressRing from './BrushProgressRing';
import { playBambooTap, playBowlChime, unlockCeramicAudio } from '../lib/ceramicAudio';
import { teaCardContent } from '../content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type {
  InfusionIndex,
  InkTone,
  SteepStatus,
  TeaLeaf,
  TemperatureUnit,
  TimerPace,
} from '../types/tea';

export interface WabiSabiTeaTimerCardProps {
  pace?: TimerPace;
  unit?: TemperatureUnit;
  inkTone?: InkTone;
  muted?: boolean;
  onRequestUnmute?: () => void;
  className?: string;
}

const CARD_STYLES = `
.mugi-serif { font-family: "Cormorant Garamond", "Iowan Old Style", "Palatino Linotype", Georgia, serif; }
.mugi-sans { font-family: "DM Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
.mugi-mono { font-family: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.mugi-card button { -webkit-tap-highlight-color: transparent; }
.mugi-card ::selection { background: rgba(94, 112, 88, 0.22); }
@keyframes mugi-fade-in {
  from { opacity: 0; transform: translate3d(0, 4px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
@keyframes mugi-breathe {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.42; transform: scale(0.78); }
}
@keyframes mugi-ripple {
  0% { opacity: 0.55; transform: scale(0.9); }
  100% { opacity: 0; transform: scale(1.24); }
}
.mugi-fade { animation: mugi-fade-in 260ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.mugi-breathe { animation: mugi-breathe 2.4s ease-in-out infinite; }
.mugi-ripple { animation: mugi-ripple 1.4s cubic-bezier(0.22, 1, 0.36, 1) both; }
@media (prefers-reduced-motion: reduce) {
  .mugi-fade, .mugi-breathe, .mugi-ripple { animation: none !important; }
  .mugi-ripple { display: none !important; }
  .mugi-card *, .mugi-card *::before, .mugi-card *::after { transition-duration: 0.01ms !important; }
}
`;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function formatCountdown(remainingMs: number): string {
  const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function formatTemperature(celsius: number, unit: TemperatureUnit): string {
  if (unit === 'F') {
    return `${Math.round((celsius * 9) / 5 + 32)}°F`;
  }
  return `${celsius}°C`;
}

function formatCurve(steeps: [number, number, number]): string {
  return `${steeps.join(' · ')}s`;
}

function KilnMark() {
  return (
    <svg viewBox="0 0 32 32" className="size-6" aria-hidden="true" focusable="false">
      <path
        d="M16 26c0-7.5 2.4-12.4 8-16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 21.5c-4.6-.5-7.3-3.1-8-7.2 4.6.5 7.3 3 8 7.2Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path
        d="M18.4 15.2c.4-3.5 2.3-5.8 5.8-6.8-.5 3.6-2.4 5.8-5.8 6.8Z"
        fill="currentColor"
        opacity="0.72"
      />
    </svg>
  );
}

export default function WabiSabiTeaTimerCard({
  pace = 1,
  unit = 'C',
  inkTone = 'moss',
  muted = false,
  onRequestUnmute,
  className = '',
}: WabiSabiTeaTimerCardProps) {
  const content = teaCardContent;
  const leaves = content.leaves;
  const reducedMotion = useReducedMotion();

  const [leafIndex, setLeafIndex] = useState(0);
  const [infusionIndex, setInfusionIndex] = useState<InfusionIndex>(0);
  const leaf: TeaLeaf = leaves[leafIndex] ?? leaves[0];
  const durationSeconds = leaf.steeps[infusionIndex];
  const durationMs = durationSeconds * 1000;

  const [remainingMs, setRemainingMs] = useState(durationMs);
  const remainingRef = useRef(durationMs);
  const [status, setStatus] = useState<SteepStatus>('idle');
  const [rippleKey, setRippleKey] = useState(0);

  useEffect(() => {
    if (status !== 'running') return;

    let frame = 0;
    let last = performance.now();
    let finished = false;

    const tick = (now: number) => {
      const elapsed = Math.max(now - last, 0) * pace;
      last = now;
      const previous = remainingRef.current;
      const next = Math.max(0, previous - elapsed);
      remainingRef.current = next;

      const crossedSecond = Math.ceil(previous / 1000) !== Math.ceil(next / 1000);
      if (!reducedMotion || crossedSecond || next === 0) {
        setRemainingMs(next);
      }

      if (next <= 0) {
        if (!finished) {
          finished = true;
          setRemainingMs(0);
          setStatus('complete');
          setRippleKey((key) => key + 1);
          if (!muted) playBowlChime();
        }
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [status, pace, reducedMotion, muted]);

  const isRunning = status === 'running';
  const isComplete = status === 'complete';
  const progress = durationMs > 0 ? clamp(remainingMs / durationMs, 0, 1) : 0;
  const countdown = formatCountdown(remainingMs);
  const temperature = formatTemperature(leaf.celsius, unit);
  const seal = content.sealNumerals[infusionIndex];
  const infusionName = content.infusionNames[infusionIndex];

  const primaryLabel = isRunning
    ? content.actions.pause
    : status === 'paused'
      ? content.actions.resume
      : isComplete
        ? content.actions.again
        : content.actions.begin;

  const statusText =
    status === 'running'
      ? `${content.status.running} · ${infusionName} ${content.pourWord}`
      : status === 'paused'
        ? `${content.status.paused} · ${countdown} ${content.status.remainingSuffix}`
        : status === 'complete'
          ? content.status.complete
          : content.status.idle;

  const statusDot =
    status === 'running'
      ? 'bg-[#5E7058]'
      : status === 'complete'
        ? 'bg-[#A45F40]'
        : status === 'paused'
          ? 'bg-[#A45F40]'
          : 'bg-[#B7AB96]';

  const liveMessage =
    status === 'running'
      ? `${content.status.running} ${leaf.name}, ${infusionName} ${content.pourWord}, ${durationSeconds} seconds.`
      : status === 'paused'
        ? `${content.status.paused} with ${countdown} ${content.status.remainingSuffix}.`
        : status === 'complete'
          ? `${leaf.name}: ${content.completeNote}.`
          : `${leaf.name}, ${infusionName} ${content.pourWord}, ${durationSeconds} seconds. Ready when you are.`;

  const handleLeaf = (index: number) => {
    if (index === leafIndex) return;
    const nextLeaf = leaves[index];
    if (!nextLeaf) return;
    const nextMs = nextLeaf.steeps[infusionIndex] * 1000;
    remainingRef.current = nextMs;
    setRemainingMs(nextMs);
    setLeafIndex(index);
    setStatus('idle');
    if (!muted) playBambooTap();
  };

  const handleInfusion = (index: InfusionIndex) => {
    if (index === infusionIndex) return;
    const nextMs = leaf.steeps[index] * 1000;
    remainingRef.current = nextMs;
    setRemainingMs(nextMs);
    setInfusionIndex(index);
    setStatus('idle');
    if (!muted) playBambooTap();
  };

  const handlePrimary = () => {
    if (status === 'running') {
      setStatus('paused');
      return;
    }
    if (status === 'complete' || remainingRef.current <= 0) {
      remainingRef.current = durationMs;
      setRemainingMs(durationMs);
    }
    if (!muted) unlockCeramicAudio();
    setStatus('running');
  };

  const handleReset = () => {
    remainingRef.current = durationMs;
    setRemainingMs(durationMs);
    setStatus('idle');
    if (!muted) playBambooTap();
  };

  const handleBell = () => {
    if (muted) onRequestUnmute?.();
    unlockCeramicAudio();
    playBowlChime();
  };

  return (
    <section
      aria-label={content.aria.card}
      className={`mugi-card mugi-sans relative w-full max-w-200 overflow-hidden rounded-[28px] border border-[#DBD1C0] bg-[#FBF8F1] text-[#26221D] shadow-[0_1px_0_rgba(255,255,255,0.85)_inset,0_2px_4px_rgba(72,54,30,0.05),0_30px_60px_-32px_rgba(72,54,30,0.32)] ${className}`}
    >
      <style href="mugi-kiln-steep-ritual" precedence="default">
        {CARD_STYLES}
      </style>

      <div className="@container w-full">
        <div className="p-4 @sm:p-7 @2xl:p-9">
          <header className="flex flex-col gap-2 border-b border-[#E7DFD0] pb-3.5 @sm:flex-row @sm:items-start @sm:justify-between @sm:gap-3 @sm:pb-5">
            <div className="flex min-w-0 items-center gap-3.5">
              <span
                className="flex size-10 shrink-0 -rotate-2 items-center justify-center rounded-[11px] bg-[#A45F40] text-[#FBF8F1] shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_3px_6px_-2px_rgba(84,44,24,0.45)] @2xl:size-11 @2xl:rounded-[12px]"
                aria-hidden="true"
              >
                <KilnMark />
              </span>
              <div className="min-w-0">
                <p className="mugi-sans text-[9.5px] font-semibold uppercase leading-none tracking-[0.18em] text-[#766C5F] @2xl:text-[10px]">
                  {content.brand}
                  <span className="hidden @[360px]:inline">
                    <span className="mx-0.5 opacity-55">/</span> {content.room}
                  </span>
                </p>
                <h2 className="mugi-serif mt-1.5 text-[27px] font-semibold leading-none tracking-[-0.01em] text-[#26221D] @2xl:text-[34px]">
                  {content.title}
                </h2>
              </div>
            </div>

            <div className="mugi-mono flex items-center justify-between gap-2 text-[10px] leading-[1.65] text-[#6E6559] @sm:block @sm:shrink-0 @sm:text-right @sm:text-[10.5px] @2xl:text-[11px]">
              <p>{content.vessel}</p>
              <p>{content.vesselDetail}</p>
            </div>
          </header>

          <div className="mt-3 grid grid-cols-1 items-center gap-3.5 @2xl:mt-6 @2xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @2xl:gap-8">
            <div className="flex min-w-0 flex-col items-center">
              <BrushProgressRing
                progress={progress}
                tone={inkTone}
                smooth={!isRunning && !reducedMotion}
                rippleKey={isComplete ? rippleKey : 0}
                className="w-54 @sm:w-60 @2xl:w-64"
              >
                <div className="flex flex-col items-center justify-center text-center">
                  <span
                    className="mugi-serif flex size-6 -rotate-3 items-center justify-center rounded-[8px] bg-[#A45F40] text-[13px] font-semibold leading-none text-[#FBF8F1] shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_2px_5px_rgba(80,40,20,0.3)] @2xl:size-8 @2xl:rounded-[9px] @2xl:text-[16px]"
                    aria-hidden="true"
                  >
                    {seal}
                  </span>

                  <span
                    role="timer"
                    aria-label={`${content.aria.timer}: ${countdown}`}
                    aria-live="off"
                    className="mugi-serif mt-1 text-[42px] font-medium leading-none tracking-[-0.02em] tabular-nums text-[#26221D] @2xl:mt-2 @2xl:text-[56px]"
                  >
                    {countdown}
                  </span>

                  {isComplete ? (
                    <span
                      key="complete"
                      className="mugi-fade mugi-serif mt-0.5 max-w-32 text-balance text-[11.5px] font-medium italic leading-[1.15] text-[#A45F40] @2xl:mt-1.5 @2xl:max-w-40 @2xl:text-[13px]"
                    >
                      {content.completeNote}
                    </span>
                  ) : (
                    <span
                      key={leaf.id}
                      className="mugi-fade mugi-sans mt-0.5 whitespace-nowrap text-[10px] font-medium leading-none tracking-[-0.01em] text-[#6E6559] @2xl:mt-1.5 @2xl:text-[11px]"
                    >
                      {leaf.name} · {temperature}
                    </span>
                  )}
                </div>
              </BrushProgressRing>

              <p
                key={leaf.id}
                className="mugi-fade mugi-serif mt-2.5 min-h-10 max-w-64 text-center text-[15.5px] font-medium italic leading-[1.3] text-[#6E6559] @2xl:mt-5 @2xl:min-h-13 @2xl:max-w-68 @2xl:text-[18px]"
              >
                {leaf.note}
              </p>
            </div>

            <div className="flex min-w-0 flex-col gap-3 @2xl:gap-5">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="mugi-sans shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#766C5F]">
                    {content.leafHeading}
                  </h3>
                  <span className="h-px flex-1 bg-[#E4DBCB]" aria-hidden="true" />
                  <span className="mugi-mono shrink-0 text-[9.5px] uppercase tracking-[0.06em] text-[#766C5F] @2xl:text-[10px]">
                    {content.leafMeta}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label={content.aria.leafGroup}
                  className="mt-2 grid grid-cols-2 gap-1.5 rounded-[18px] border border-[#E4DBCB]/70 bg-[#EEE7D8] p-1.5 @2xl:mt-2.5"
                >
                  {leaves.map((item, index) => {
                    const active = index === leafIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleLeaf(index)}
                        className={`group flex min-h-11 flex-col justify-center rounded-[13px] px-2.5 py-1.5 text-left transition-[background-color,box-shadow,transform] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-98 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E7058] @2xl:min-h-14 @2xl:px-3 @2xl:py-2 ${
                          active
                            ? 'bg-[#FBF8F1] shadow-[0_1px_2px_rgba(56,44,26,0.08),0_0_0_1px_rgba(160,143,118,0.35)]'
                            : 'hover:bg-[#FBF8F1]/55'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-1.5">
                          <span
                            className={`size-1.5 shrink-0 rounded-full transition-colors duration-[260ms] ${
                              active ? 'bg-[#5E7058]' : 'bg-[#C9BEA9]'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={`mugi-sans truncate text-[12.5px] font-semibold leading-none tracking-[-0.01em] ${
                              active ? 'text-[#26221D]' : 'text-[#544D44]'
                            }`}
                          >
                            {item.name}
                          </span>
                        </span>
                        <span className="mt-1.5 flex items-center justify-between gap-1.5 pl-3">
                          <span className="mugi-mono hidden text-[9.5px] leading-none tracking-[0.01em] text-[#6E6559] @[360px]:inline @2xl:text-[10px]">
                            {formatCurve(item.steeps)}
                          </span>
                          <span
                            className={`mugi-mono ml-auto shrink-0 text-[9.5px] leading-none @2xl:text-[10px] ${
                              active ? 'text-[#5E7058]' : 'text-[#6E6559]'
                            }`}
                          >
                            {formatTemperature(item.celsius, unit)}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <h3 className="mugi-sans shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#766C5F]">
                    {content.infusionHeading}
                  </h3>
                  <span className="h-px flex-1 bg-[#E4DBCB]" aria-hidden="true" />
                  <span className="mugi-mono shrink-0 text-[9.5px] uppercase tracking-[0.06em] text-[#766C5F] @2xl:text-[10px]">
                    {content.infusionMeta}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label={content.aria.infusionGroup}
                  className="mt-2 grid grid-cols-3 gap-1.5 rounded-[16px] border border-[#E4DBCB]/70 bg-[#EEE7D8] p-1.5 @2xl:mt-2.5"
                >
                  {content.sealNumerals.map((numeral, index) => {
                    const active = index === infusionIndex;
                    const seconds = leaf.steeps[index];
                    const name = content.infusionNames[index];
                    return (
                      <button
                        key={numeral}
                        type="button"
                        aria-pressed={active}
                        aria-label={`${name} ${content.pourWord}, ${seconds} seconds`}
                        onClick={() => handleInfusion(index as InfusionIndex)}
                        className={`flex min-h-11 items-center justify-between gap-1.5 rounded-[11px] px-2.5 transition-[background-color,color,box-shadow,transform] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-98 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E7058] @2xl:px-3 ${
                          active
                            ? 'bg-[#26221D] text-[#FBF8F1] shadow-[0_2px_5px_rgba(38,34,29,0.22)]'
                            : 'text-[#544D44] hover:bg-[#FBF8F1]/60'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span
                            className={`mugi-serif text-[13px] font-semibold leading-none ${
                              active ? 'text-[#E8DCC8]' : 'text-[#6E6559]'
                            }`}
                          >
                            {numeral}
                          </span>
                          <span className="mugi-sans text-[12px] font-semibold leading-none">{name}</span>
                        </span>
                        <span
                          key={`${leaf.id}-${index}`}
                          className={`mugi-fade mugi-mono text-[10.5px] leading-none ${
                            active ? 'text-[#E4D8C4]' : 'text-[#6E6559]'
                          }`}
                        >
                          {seconds}s
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2 @2xl:gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrimary}
                    className="mugi-sans flex h-12 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#26221D] px-2.5 text-[12.5px] font-semibold tracking-[0.01em] text-[#FBF8F1] shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_8px_18px_-10px_rgba(38,34,29,0.55)] transition-[background-color,transform,box-shadow] duration-200 hover:bg-[#342E27] active:scale-98 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E7058] @2xl:gap-2 @2xl:px-5 @2xl:text-[13.5px]"
                  >
                    {isRunning ? (
                      <Pause className="size-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                    ) : (
                      <Play className="size-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                    )}
                    <span className="truncate">{primaryLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label={content.aria.reset}
                    className="mugi-sans flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#D8CEBC] bg-[#FBF8F1] px-2.5 text-[12.5px] font-semibold text-[#3C352D] transition-[background-color,border-color,transform] duration-200 hover:border-[#C6B9A3] hover:bg-[#F2ECDF] active:scale-98 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E7058] @2xl:px-4"
                  >
                    <RotateCcw className="size-3.5 shrink-0" strokeWidth={2.1} aria-hidden="true" />
                    <span>{content.actions.reset}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBell}
                    aria-label={content.aria.bell}
                    title={content.actions.bell}
                    className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#D8CEBC] bg-[#FBF8F1] text-[#3C352D] transition-[background-color,border-color,transform] duration-200 hover:border-[#C6B9A3] hover:bg-[#F2ECDF] active:scale-98 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E7058]"
                  >
                    <Bell className="size-4.25" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>

                <div className="mugi-mono flex items-center justify-between gap-3 text-[10px] uppercase leading-none tracking-[0.1em] text-[#6E6559]">
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className={`size-1.5 shrink-0 rounded-full ${statusDot} ${isRunning ? 'mugi-breathe' : ''}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{statusText}</span>
                  </span>
                  <span className="hidden shrink-0 text-[#766C5F] @[360px]:inline">
                    {pace === 5 ? content.paceBadge.preview : content.paceBadge.real}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p aria-label={content.aria.live} className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </p>
    </section>
  );
}
