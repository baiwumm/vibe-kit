import { useEffect, useRef, type RefObject } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { stageContent } from '../content';
import type { InkTone, TemperatureUnit, TimerPace } from '../types/tea';

interface ControlsPopoverProps {
  open: boolean;
  pace: TimerPace;
  unit: TemperatureUnit;
  inkTone: InkTone;
  triggerRef: RefObject<HTMLButtonElement | null>;
  nextTriggerRef: RefObject<HTMLButtonElement | null>;
  onPaceChange: (pace: TimerPace) => void;
  onUnitChange: (unit: TemperatureUnit) => void;
  onInkToneChange: (tone: InkTone) => void;
  onReset: () => void;
  onClose: (restoreFocus?: boolean) => void;
}

const SEGMENT_BASE =
  'flex h-10 items-center justify-center rounded-[10px] mugi-sans text-[12px] font-semibold transition-[background-color,color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#5E7058]';
const SEGMENT_ACTIVE =
  'bg-[#FBF8F1] text-[#26221D] shadow-[0_1px_2px_rgba(56,44,26,0.08),0_0_0_1px_rgba(160,143,118,0.32)]';
const SEGMENT_IDLE = 'text-[#6E6559] hover:bg-[#FBF8F1]/55 hover:text-[#3C352D]';

function getFocusableElements(panel: HTMLElement): HTMLElement[] {
  return Array.from(
    panel.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'),
  ).filter((element) => element.offsetParent !== null);
}

export default function ControlsPopover({
  open,
  pace,
  unit,
  inkTone,
  triggerRef,
  nextTriggerRef,
  onPaceChange,
  onUnitChange,
  onInkToneChange,
  onReset,
  onClose,
}: ControlsPopoverProps) {
  const copy = stageContent.controls;
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const frame = requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const first = getFocusableElements(panel)[0];
      (first ?? panel).focus({ preventScroll: true });
    });

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (panelRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      onClose(false);
    };

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Node) || target === document.body) return;
      if (panelRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target) || nextTriggerRef.current?.contains(target)) return;
      onClose(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose(true);
        return;
      }

      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusable = getFocusableElements(panel);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        onClose(true);
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault();
        onClose(false);
        (nextTriggerRef.current ?? triggerRef.current)?.focus({ preventScroll: true });
      }
    };

    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose, triggerRef, nextTriggerRef]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      id="mugi-controls-popover"
      role="dialog"
      aria-modal="false"
      aria-label={copy.title}
      tabIndex={-1}
      className="mugi-popover fixed right-4 bottom-15.5 z-40 w-74 max-w-[calc(100vw-24px)] origin-bottom-right rounded-[22px] border border-[#D8CEBC] bg-[#FBF8F1] p-4 text-[#26221D] shadow-[0_1px_0_rgba(255,255,255,0.85)_inset,0_18px_44px_-20px_rgba(60,45,25,0.4),0_4px_10px_-4px_rgba(60,45,25,0.12)] focus:outline-none"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="mugi-serif text-[21px] font-semibold leading-none text-[#26221D]">{copy.title}</h2>
          <p className="mugi-sans mt-1.5 text-[11px] leading-none text-[#6E6559]">{copy.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => onClose(true)}
          aria-label={copy.close}
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#6E6559] transition-colors duration-200 hover:bg-[#EFE8DA] hover:text-[#26221D] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#5E7058]"
        >
          <X className="size-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        <div>
          <p className="mugi-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#766C5F]">
            {copy.paceLabel}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-1 rounded-[13px] bg-[#EEE7D8] p-1">
            {copy.paceOptions.map((option) => {
              const active = option.value === pace;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  title={option.hint}
                  onClick={() => onPaceChange(option.value)}
                  className={`${SEGMENT_BASE} ${active ? SEGMENT_ACTIVE : SEGMENT_IDLE}`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mugi-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#766C5F]">
            {copy.temperatureLabel}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-1 rounded-[13px] bg-[#EEE7D8] p-1">
            {copy.temperatureOptions.map((option) => {
              const active = option.value === unit;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUnitChange(option.value)}
                  className={`${SEGMENT_BASE} mugi-mono text-[12.5px] ${active ? SEGMENT_ACTIVE : SEGMENT_IDLE}`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mugi-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#766C5F]">
            {copy.inkLabel}
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1 rounded-[13px] bg-[#EEE7D8] p-1">
            {copy.inkOptions.map((option) => {
              const active = option.value === inkTone;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onInkToneChange(option.value)}
                  className={`${SEGMENT_BASE} h-9 gap-1.5 text-[11.5px] ${active ? SEGMENT_ACTIVE : SEGMENT_IDLE}`}
                >
                  <span
                    className="size-2.5 shrink-0 rounded-full border border-black/10"
                    style={{ backgroundColor: option.swatch }}
                    aria-hidden="true"
                  />
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 border-t border-[#E7DFD0] pt-3.5">
        <button
          type="button"
          onClick={onReset}
          className="mugi-sans flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#D8CEBC] bg-[#FBF8F1] text-[12px] font-semibold text-[#3C352D] transition-[background-color,border-color,transform] duration-200 hover:border-[#C6B9A3] hover:bg-[#F2ECDF] active:scale-98 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E7058]"
        >
          <RotateCcw className="size-3.5" strokeWidth={2.1} aria-hidden="true" />
          {copy.reset}
        </button>
        <p className="mugi-mono mt-2 text-center text-[9.5px] leading-none text-[#766C5F]">
          {copy.resetHint}
        </p>
      </div>
    </div>
  );
}
