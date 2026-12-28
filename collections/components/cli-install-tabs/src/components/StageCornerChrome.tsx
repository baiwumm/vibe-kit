import type { RefObject } from 'react';

interface StageCornerChromeProps {
  dark: boolean;
  soundEnabled: boolean;
  sourceOpen: boolean;
  sourceButtonRef: RefObject<HTMLButtonElement | null>;
  labels: {
    groupLabel: string;
    themeToDarkLabel: string;
    themeToLightLabel: string;
    soundEnableLabel: string;
    soundDisableLabel: string;
    sourceOpenLabel: string;
    sourceCloseLabel: string;
    sourceButtonText: string;
  };
  onToggleDark: () => void;
  onToggleSound: () => void;
  onToggleSource: () => void;
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" className="size-4" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

function SoundIcon({ enabled }: { enabled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      {enabled ? (
        <>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </>
      ) : (
        <path d="m16 9.5 5 5m0-5-5 5" />
      )}
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className="size-3.5" aria-hidden="true">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15" />
    </svg>
  );
}

export default function StageCornerChrome({
  dark,
  soundEnabled,
  sourceOpen,
  sourceButtonRef,
  labels,
  onToggleDark,
  onToggleSound,
  onToggleSource,
}: StageCornerChromeProps) {
  return (
    <div className="fixed right-4 bottom-4 z-30" data-stage-chrome>
      <div
        role="group"
        aria-label={labels.groupLabel}
        className={`flex items-center gap-0.5 rounded-full border p-1 shadow-[0_2px_6px_rgba(16,24,40,0.06),0_12px_28px_-16px_rgba(16,24,40,0.22)] backdrop-blur-md ${
          dark
            ? 'border-white/12 bg-[#171920]/95 text-[#ECEEF2]'
            : 'border-[#E0E3E9] bg-white/95 text-[#252932]'
        }`}
      >
        <button
          type="button"
          aria-label={dark ? labels.themeToLightLabel : labels.themeToDarkLabel}
          aria-pressed={dark}
          onClick={onToggleDark}
          className={`flex size-9 items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
            dark ? 'hover:bg-white/10' : 'hover:bg-black/5'
          }`}
        >
          <span key={dark ? 'sun' : 'moon'} className="flex size-4 items-center justify-center">
            {dark ? <SunIcon /> : <MoonIcon />}
          </span>
        </button>

        <button
          type="button"
          aria-label={soundEnabled ? labels.soundDisableLabel : labels.soundEnableLabel}
          aria-pressed={soundEnabled}
          onClick={onToggleSound}
          className={`flex size-9 items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
            dark ? 'hover:bg-white/10' : 'hover:bg-black/5'
          }`}
        >
          <span className="flex size-4 items-center justify-center">
            <SoundIcon enabled={soundEnabled} />
          </span>
        </button>

        <span className={`mx-1 h-4 w-px ${dark ? 'bg-white/12' : 'bg-black/10'}`} aria-hidden="true" />

        <button
          ref={sourceButtonRef}
          type="button"
          aria-label={sourceOpen ? labels.sourceCloseLabel : labels.sourceOpenLabel}
          aria-expanded={sourceOpen}
          aria-controls="orrin-source-modal"
          onClick={onToggleSource}
          className={`flex h-9 items-center gap-1.5 rounded-full px-3 font-sans text-[12px] font-semibold transition-[background-color,color,transform] duration-150 active:scale-98 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
            sourceOpen
              ? dark
                ? 'bg-[#F4F5F7] text-[#111216]'
                : 'bg-[#111216] text-white'
              : dark
                ? 'hover:bg-white/10'
                : 'hover:bg-black/5'
          }`}
        >
          <span className="flex size-3.5 items-center justify-center">
            <CodeIcon />
          </span>
          <span>{labels.sourceButtonText}</span>
        </button>
      </div>
    </div>
  );
}
