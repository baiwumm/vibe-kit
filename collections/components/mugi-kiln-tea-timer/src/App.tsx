import { Suspense, lazy, useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import WabiSabiTeaTimerCard from './components/WabiSabiTeaTimerCard';
import StageCornerChrome from './components/StageCornerChrome';
import ControlsPopover from './components/ControlsPopover';
import { unlockCeramicAudio } from './lib/ceramicAudio';
import { stageContent } from './content';
import type { InkTone, TemperatureUnit, TimerPace } from './types/tea';

const LazyCodeDrawer = lazy(() => import('./components/CodeDrawer'));

function preloadCodeDrawer(): void {
  void import('./components/CodeDrawer');
}

interface EmbeddedFit {
  scale: number;
  top: number;
  height: number;
}

const EMBEDDED_CARD_WIDTH = 800;

function useEmbeddedStage(): boolean {
  const [embedded] = useState<boolean>(() => {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  });
  return embedded;
}

function useEmbeddedFit(cardRef: RefObject<HTMLDivElement | null>): EmbeddedFit {
  const [fit, setFit] = useState<EmbeddedFit>({ scale: 0.5, top: 42, height: 270 });

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const update = () => {
      const naturalHeight = node.offsetHeight || 540;
      const topClear = 44;
      const bottomClear = 48;
      const availableHeight = Math.max(120, window.innerHeight - topClear - bottomClear);
      const availableWidth = Math.max(220, window.innerWidth - 24);
      const scale = Math.max(
        0.24,
        Math.min(1, availableHeight / naturalHeight, availableWidth / EMBEDDED_CARD_WIDTH),
      );
      const height = naturalHeight * scale;
      const top = Math.max(8, Math.round(topClear + (availableHeight - height) / 2));

      setFit((previous) =>
        Math.abs(previous.scale - scale) < 0.002 &&
        Math.abs(previous.top - top) < 0.5 &&
        Math.abs(previous.height - height) < 0.5
          ? previous
          : { scale, top, height },
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    window.addEventListener('resize', update);
    void document.fonts?.ready.then(update).catch(() => {});

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [cardRef]);

  return fit;
}

export default function App() {
  const embedded = useEmbeddedStage();
  const [muted, setMuted] = useState(false);
  const [pace, setPace] = useState<TimerPace>(1);
  const [unit, setUnit] = useState<TemperatureUnit>('C');
  const [inkTone, setInkTone] = useState<InkTone>('moss');
  const [controlsOpen, setControlsOpen] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);

  const controlsButtonRef = useRef<HTMLButtonElement>(null);
  const codeButtonRef = useRef<HTMLButtonElement>(null);
  const embeddedCardRef = useRef<HTMLDivElement>(null);
  const fit = useEmbeddedFit(embeddedCardRef);

  const closeControls = useCallback((restoreFocus = true) => {
    setControlsOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => controlsButtonRef.current?.focus({ preventScroll: true }));
    }
  }, []);

  const closeCode = useCallback((restoreFocus = true) => {
    setCodeOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => codeButtonRef.current?.focus({ preventScroll: true }));
    }
  }, []);

  useEffect(() => {
    if (!codeOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeCode(true);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [codeOpen, closeCode]);

  const handleRequestUnmute = useCallback(() => setMuted(false), []);

  const handleToggleMute = () => {
    if (muted) unlockCeramicAudio();
    setMuted((previous) => !previous);
  };

  const handleToggleControls = () => {
    setCodeOpen(false);
    setControlsOpen((previous) => !previous);
  };

  const handleToggleCode = () => {
    setControlsOpen(false);
    setCodeOpen((previous) => !previous);
  };

  const handleResetDefaults = () => {
    setPace(1);
    setUnit('C');
    setInkTone('moss');
  };

  if (embedded) {
    return (
      <main className="relative h-dvh w-full overflow-hidden bg-[#F2EDE3]">
        <div
          className="absolute left-1/2"
          style={{
            top: fit.top,
            width: EMBEDDED_CARD_WIDTH * fit.scale,
            height: fit.height,
            transform: 'translateX(-50%)',
          }}
        >
          <div
            ref={embeddedCardRef}
            style={{
              width: EMBEDDED_CARD_WIDTH,
              transform: `scale(${fit.scale})`,
              transformOrigin: 'top left',
            }}
          >
            <WabiSabiTeaTimerCard pace={1} unit="C" inkTone="moss" muted={false} />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-[#F2EDE3] p-3 pb-18 sm:p-8">
      <h1 className="sr-only">{stageContent.pageHeading}</h1>

      <WabiSabiTeaTimerCard
        pace={pace}
        unit={unit}
        inkTone={inkTone}
        muted={muted}
        onRequestUnmute={handleRequestUnmute}
      />

      <StageCornerChrome
        muted={muted}
        controlsOpen={controlsOpen}
        codeOpen={codeOpen}
        controlsButtonRef={controlsButtonRef}
        codeButtonRef={codeButtonRef}
        onToggleMute={handleToggleMute}
        onToggleControls={handleToggleControls}
        onToggleCode={handleToggleCode}
        onPreloadCode={preloadCodeDrawer}
      >
        <ControlsPopover
          open={controlsOpen}
          pace={pace}
          unit={unit}
          inkTone={inkTone}
          triggerRef={controlsButtonRef}
          nextTriggerRef={codeButtonRef}
          onPaceChange={setPace}
          onUnitChange={setUnit}
          onInkToneChange={setInkTone}
          onReset={handleResetDefaults}
          onClose={closeControls}
        />
        {codeOpen ? (
          <Suspense fallback={null}>
            <LazyCodeDrawer open={codeOpen} onClose={closeCode} />
          </Suspense>
        ) : null}
      </StageCornerChrome>
    </main>
  );
}
