import type { ReactNode, RefObject } from 'react';
import { Code2, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import { stageContent } from '../content';

interface StageCornerChromeProps {
  muted: boolean;
  controlsOpen: boolean;
  codeOpen: boolean;
  controlsButtonRef: RefObject<HTMLButtonElement | null>;
  codeButtonRef: RefObject<HTMLButtonElement | null>;
  onToggleMute: () => void;
  onToggleControls: () => void;
  onToggleCode: () => void;
  onPreloadCode?: () => void;
  children?: ReactNode;
}

const CHROME_BUTTON =
  'flex h-8 items-center gap-1.5 rounded-full px-2.5 mugi-sans text-[12px] font-semibold transition-[background-color,color,transform] duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#5E7058]';

export default function StageCornerChrome({
  muted,
  controlsOpen,
  codeOpen,
  controlsButtonRef,
  codeButtonRef,
  onToggleMute,
  onToggleControls,
  onToggleCode,
  onPreloadCode,
  children,
}: StageCornerChromeProps) {
  const labels = stageContent.chrome;

  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end" data-vf-stage-chrome>
      <div
        role="group"
        aria-label={labels.groupLabel}
        className="flex h-9.5 items-center gap-0.5 rounded-full border border-[#D8CEBC] bg-[#FBF8F1]/95 p-0.5 text-[#3C352D] shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_2px_6px_rgba(70,52,28,0.08),0_14px_30px_-16px_rgba(70,52,28,0.32)] backdrop-blur-md"
      >
        <button
          type="button"
          aria-pressed={muted}
          aria-label={muted ? labels.unmute : labels.mute}
          title={muted ? labels.unmute : labels.mute}
          onClick={onToggleMute}
          className={`flex size-8 items-center justify-center rounded-full transition-[background-color,color,transform] duration-200 hover:bg-[#EFE8DA] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#5E7058] ${
            muted ? 'text-[#A45F40]' : ''
          }`}
        >
          {muted ? (
            <VolumeX className="size-4" strokeWidth={1.9} aria-hidden="true" />
          ) : (
            <Volume2 className="size-4" strokeWidth={1.9} aria-hidden="true" />
          )}
        </button>

        <span className="h-4 w-px bg-[#DDD3C2]" aria-hidden="true" />

        <button
          ref={controlsButtonRef}
          type="button"
          aria-expanded={controlsOpen}
          aria-controls="mugi-controls-popover"
          onClick={onToggleControls}
          className={`${CHROME_BUTTON} ${
            controlsOpen ? 'bg-[#26221D] text-[#FBF8F1]' : 'hover:bg-[#EFE8DA]'
          }`}
        >
          <SlidersHorizontal className="size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{labels.controls}</span>
        </button>

        <span className="h-4 w-px bg-[#DDD3C2]" aria-hidden="true" />

        <button
          ref={codeButtonRef}
          type="button"
          aria-expanded={codeOpen}
          aria-controls="mugi-code-drawer"
          onPointerEnter={onPreloadCode}
          onFocus={onPreloadCode}
          onClick={onToggleCode}
          className={`${CHROME_BUTTON} ${codeOpen ? 'bg-[#26221D] text-[#FBF8F1]' : 'hover:bg-[#EFE8DA]'}`}
        >
          <Code2 className="size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{labels.code}</span>
        </button>
      </div>

      {children}
    </div>
  );
}
