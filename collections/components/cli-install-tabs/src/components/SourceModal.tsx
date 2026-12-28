import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { copyTextToClipboard, playUiCue } from './InstallWidget';
import { highlightTsx } from '../lib/highlightTsx';

interface SourceModalProps {
  source: string;
  dark: boolean;
  soundEnabled: boolean;
  labels: {
    fileName: string;
    metaBadge: string;
    regionLabel: string;
    copyLabel: string;
    copiedLabel: string;
    selectedLabel: string;
    copyAriaLabel: string;
    closeAriaLabel: string;
    linesLabel: string;
  };
  onClose: (restoreFocus: boolean) => void;
}

const KIND_CLASS: Record<string, string> = {
  plain: 'text-[#E6E9EF]',
  comment: 'text-[#8B94A3]',
  string: 'text-[#F3D19C]',
  keyword: 'text-[#C4B5FD]',
  number: 'text-[#FDBA74]',
  tag: 'text-[#7DD3FC]',
};

export default function SourceModal({
  source,
  dark,
  soundEnabled,
  labels,
  onClose,
}: SourceModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const copyButtonRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'selected'>('idle');
  const lines = useMemo(() => highlightTsx(source), [source]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    copyButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      onClose(true);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    };
  }, [onClose]);

  const handleTrapKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const focusable = Array.from(
      dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled])') ?? [],
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !dialogRef.current?.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const handleCopySource = async () => {
    const ok = await copyTextToClipboard(source);
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    setCopyState(ok ? 'copied' : 'selected');
    if (ok) {
      if (soundEnabled) playUiCue('confirm');
    } else if (codeRef.current) {
      const range = document.createRange();
      range.selectNodeContents(codeRef.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    timerRef.current = window.setTimeout(() => setCopyState('idle'), 1600);
  };

  return (
    <div
      className={`ciw-source-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-xs sm:p-6 ${
        dark ? 'bg-black/60' : 'bg-[#111216]/40'
      }`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose(true);
      }}
      onKeyDown={handleTrapKeyDown}
    >
      <div
        ref={dialogRef}
        id="orrin-source-modal"
        role="dialog"
        aria-modal="true"
        aria-label={labels.regionLabel}
        className={`ciw-source-modal flex h-[80dvh] max-h-170 w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-[0_32px_80px_-24px_rgba(0,0,0,0.6)] ${
          dark ? 'border-white/14 bg-[#0E1015]' : 'border-[#252A35] bg-[#0E1015]'
        }`}
      >
        <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#151820] px-3.5 text-[#E6E9EF] sm:px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="size-2 shrink-0 rounded-xs bg-[#2563EB]" aria-hidden="true" />
            <h2 className="truncate font-mono text-[12px] font-medium">{labels.fileName}</h2>
            <span className="hidden rounded-md bg-white/6 px-2 py-0.5 font-mono text-[10px] text-[#9BA3B0] sm:inline">
              {labels.metaBadge}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              ref={copyButtonRef}
              type="button"
              aria-label={labels.copyAriaLabel}
              onClick={() => void handleCopySource()}
              className={`flex h-8 w-20 items-center justify-center rounded-md border font-sans text-[11.5px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] ${
                copyState === 'copied'
                  ? 'border-[#34D399]/40 bg-[#103227] text-[#6EE7B7]'
                  : copyState === 'selected'
                    ? 'border-[#F5C26B]/45 bg-[#2C2314] text-[#FCD34D]'
                    : 'border-white/12 bg-white/5 text-[#E6E9EF] hover:bg-white/10'
              }`}
            >
              {copyState === 'copied'
                ? labels.copiedLabel
                : copyState === 'selected'
                  ? labels.selectedLabel
                  : labels.copyLabel}
            </button>
            <button
              type="button"
              aria-label={labels.closeAriaLabel}
              onClick={() => onClose(true)}
              className="flex size-8 items-center justify-center rounded-md text-[#A6ADBA] transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-4" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={codeRef}
          className="ciw-code-scroll min-h-0 flex-1 overflow-auto py-3 font-mono text-[12.5px] leading-6"
        >
          <div className="w-max min-w-full">
            {lines.map((line, index) => (
              <div key={index} className="ciw-code-line flex">
                <span
                  className="mr-3 w-10 shrink-0 border-r border-white/6 pr-2 text-right text-[11px] text-[#6D7686] select-none sm:mr-4 sm:w-14 sm:pr-3"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <code className="whitespace-pre pr-6">
                  {line.length === 0
                    ? ' '
                    : line.map((part, partIndex) => (
                        <span key={partIndex} className={KIND_CLASS[part.kind]}>
                          {part.text}
                        </span>
                      ))}
                </code>
              </div>
            ))}
          </div>
        </div>

        <div className="flex h-8 shrink-0 items-center justify-between border-t border-white/10 bg-[#151820] px-3.5 font-mono text-[10px] text-[#8B94A3] sm:px-4">
          <span className="tabular-nums">{lines.length} {labels.linesLabel}</span>
          <span>UTF-8 · LF</span>
        </div>

        <div className="sr-only" role="status" aria-live="polite">
          {copyState === 'copied' ? labels.copiedLabel : copyState === 'selected' ? labels.selectedLabel : ''}
        </div>
      </div>
    </div>
  );
}
