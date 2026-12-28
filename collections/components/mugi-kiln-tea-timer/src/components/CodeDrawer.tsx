import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Copy, X } from 'lucide-react';
import { stageContent } from '../content';
import { buildStandaloneTsx } from '../lib/exportTsx';
import { highlightTsx, type TsxTokenKind } from '../lib/highlightTsx';

interface CodeDrawerProps {
  open: boolean;
  onClose: (restoreFocus?: boolean) => void;
}

const TOKEN_CLASS: Record<Exclude<TsxTokenKind, 'plain'>, string> = {
  comment: 'text-[#9B9182] italic',
  string: 'text-[#D9B98A]',
  keyword: 'text-[#D29272]',
  number: 'text-[#D8C08D]',
  tag: 'text-[#A9BBA1]',
  punctuation: 'text-[#A79C8B]',
};

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the selection-based copy path.
  }

  let helper: HTMLTextAreaElement | null = null;
  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  try {
    helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.top = '0';
    helper.style.left = '-9999px';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    helper?.remove();
    if (previousFocus?.isConnected) {
      previousFocus.focus({ preventScroll: true });
    }
  }
}

export default function CodeDrawer({ open, onClose }: CodeDrawerProps) {
  const copy = stageContent.code;
  const panelRef = useRef<HTMLElement>(null);
  const copyButtonRef = useRef<HTMLButtonElement>(null);
  const codeRef = useRef<HTMLElement>(null);
  const resetTimerRef = useRef<number | null>(null);
  const copyOperationRef = useRef(0);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'selected'>('idle');

  const code = useMemo(() => (open ? buildStandaloneTsx() : ''), [open]);
  const lines = useMemo(() => highlightTsx(code), [code]);
  const lineNumbers = useMemo(() => lines.map((_, index) => String(index + 1)).join('\n'), [lines]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => {
      copyButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !panel.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !panel.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      copyOperationRef.current += 1;
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const selectSource = () => {
    const node = codeRef.current;
    const selection = window.getSelection();
    if (!node || !selection) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const handleCopy = async () => {
    const operation = ++copyOperationRef.current;
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    const copied = await copyTextToClipboard(code);
    if (operation !== copyOperationRef.current) return;

    if (copied) {
      setCopyState('copied');
    } else {
      setCopyState('selected');
      selectSource();
    }

    resetTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      resetTimerRef.current = null;
    }, 1800);
  };

  const copyLabel =
    copyState === 'copied' ? copy.copied : copyState === 'selected' ? copy.copyFailed : copy.copy;

  return (
    <div className="fixed inset-0 z-50">
      <div
        aria-hidden="true"
        onClick={() => onClose(true)}
        className="mugi-backdrop absolute inset-0 bg-[#1B1713]/45 backdrop-blur-[2px]"
      />

      <aside
        ref={panelRef}
        id="mugi-code-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={copy.regionLabel}
        className="mugi-drawer absolute inset-y-0 right-0 flex w-full max-w-135 flex-col bg-[#211E1A] text-[#EFE8DB] shadow-[-24px_0_60px_-24px_rgba(20,16,12,0.65)]"
      >
        <header className="flex items-start justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="flex size-8 shrink-0 -rotate-2 items-center justify-center rounded-[9px] bg-[#A45F40] text-[#FBF8F1] shadow-[0_1px_0_rgba(255,255,255,0.2)_inset]"
              aria-hidden="true"
            >
              <Code2 className="size-4" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="mugi-mono text-[9.5px] uppercase leading-none tracking-[0.16em] text-[#B7AB96]">
                {copy.title}
              </p>
              <p className="mugi-mono mt-1.5 truncate text-[12.5px] font-medium leading-none text-[#F4EDE1]">
                {copy.fileName}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              ref={copyButtonRef}
              type="button"
              onClick={handleCopy}
              className="mugi-sans flex h-9 min-w-28 items-center justify-center gap-1.5 rounded-full bg-[#F4EDE1] px-3.5 text-[12px] font-semibold text-[#211E1A] transition-[background-color,transform] duration-200 hover:bg-white active:scale-97 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBA1]"
            >
              {copyState === 'copied' ? (
                <Check className="size-3.5 shrink-0" strokeWidth={2.4} aria-hidden="true" />
              ) : (
                <Copy className="size-3.5 shrink-0" strokeWidth={2.1} aria-hidden="true" />
              )}
              <span>{copyLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => onClose(true)}
              aria-label={copy.close}
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#D8CEBC] transition-[background-color,color,transform] duration-200 hover:bg-white/10 hover:text-white active:scale-97 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBA1]"
            >
              <X className="size-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="flex items-center justify-between gap-3 border-b border-white/8 bg-white/2 px-4 py-2.5 sm:px-5">
          <span className="mugi-mono truncate text-[9.5px] uppercase leading-none tracking-[0.12em] text-[#A99E8D]">
            {copy.stack}
          </span>
          <span className="flex shrink-0 items-center gap-1.5 mugi-mono text-[9.5px] uppercase leading-none tracking-[0.12em] text-[#A9BBA1]">
            <span className="size-1.5 rounded-full bg-[#A9BBA1]" aria-hidden="true" />
            Live
          </span>
        </div>

        <div className="mugi-code-scroll min-h-0 flex-1 overflow-auto py-3.5">
          <div className="flex min-w-max items-start">
            <div
              aria-hidden="true"
              className="mugi-mono w-11 shrink-0 select-none pr-3 text-right text-[12px] leading-[21px] whitespace-pre text-[#988E7F]"
            >
              {lineNumbers}
            </div>
            <pre className="m-0 mugi-mono pr-5 text-[12px] leading-[21px] text-[#EFE8DB]">
              <code ref={codeRef} className="mugi-mono block text-[12px] leading-[21px]">
                {lines.map((tokens, lineIndex) => (
                  <Fragment key={lineIndex}>
                    {tokens.map((token, tokenIndex) =>
                      token.kind === 'plain' ? (
                        token.text
                      ) : (
                        <span key={tokenIndex} className={TOKEN_CLASS[token.kind]}>
                          {token.text}
                        </span>
                      ),
                    )}
                    {lineIndex < lines.length - 1 ? '\n' : null}
                  </Fragment>
                ))}
              </code>
            </pre>
          </div>
        </div>

        <footer className="mugi-mono flex h-10 shrink-0 items-center justify-between gap-3 border-t border-white/10 px-4 text-[9.5px] uppercase tracking-[0.12em] text-[#A99E8D] sm:px-5">
          <span>
            {lines.length} {copy.linesSuffix}
          </span>
          <span>{copy.format}</span>
        </footer>

        <p className="sr-only" role="status" aria-live="polite">
          {copyState === 'copied' ? copy.copyAnnouncement : copyState === 'selected' ? copy.copyFallback : ''}
        </p>
      </aside>
    </div>
  );
}
