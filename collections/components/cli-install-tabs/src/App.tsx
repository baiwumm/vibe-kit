import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react';
import InstallWidget, { playUiCue } from './components/InstallWidget';
import SourceModal from './components/SourceModal';
import StageCornerChrome from './components/StageCornerChrome';
import { installContent } from './content';
import { buildTsxSnippet } from './lib/exportTsx';

function detectEmbedded(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return false;
  }
}

const EMBEDDED_WIDTH = 440;

interface EmbeddedFit {
  top: number;
  scale: number;
  naturalHeight: number;
}

function useEmbeddedFit(enabled: boolean, contentRef: RefObject<HTMLDivElement | null>) {
  const [fit, setFit] = useState<EmbeddedFit>({ top: 42, scale: 0.83, naturalHeight: 206 });

  useLayoutEffect(() => {
    if (!enabled) return;

    const compute = () => {
      const naturalHeight = contentRef.current?.offsetHeight || 206;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const topClear = 42;
      const bottomClear = 46;
      const availableHeight = Math.max(120, viewportHeight - topClear - bottomClear);
      const availableWidth = Math.max(220, Math.min(viewportWidth - 24, 372));
      const scale = Math.max(0.45, Math.min(1, availableHeight / naturalHeight, availableWidth / EMBEDDED_WIDTH));
      const bandCenter = (topClear + (viewportHeight - bottomClear)) / 2;
      const top = Math.round((bandCenter - (naturalHeight * scale) / 2) * 100) / 100;

      setFit((prev) =>
        prev.naturalHeight === naturalHeight &&
        Math.abs(prev.scale - scale) < 0.0005 &&
        Math.abs(prev.top - top) < 0.2
          ? prev
          : { top, scale, naturalHeight },
      );
    };

    compute();
    const observer = new ResizeObserver(compute);
    if (contentRef.current) observer.observe(contentRef.current);
    window.addEventListener('resize', compute);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', compute);
    };
  }, [enabled, contentRef]);

  return fit;
}

export default function App() {
  const [embedded] = useState(detectEmbedded);
  const [dark, setDark] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [sourceOpen, setSourceOpen] = useState(false);
  const sourceButtonRef = useRef<HTMLButtonElement>(null);
  const embeddedInnerRef = useRef<HTMLDivElement>(null);
  const embeddedFit = useEmbeddedFit(embedded, embeddedInnerRef);

  const source = useMemo(() => (sourceOpen ? buildTsxSnippet() : ''), [sourceOpen]);

  useEffect(() => {
    document.title = installContent.document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = installContent.document.description;
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = embedded
        ? installContent.document.themeColorLight
        : dark
          ? installContent.document.themeColorDark
          : installContent.document.themeColorLight;
    }
  }, [dark, embedded]);

  const closeSource = useCallback((restoreFocus: boolean) => {
    setSourceOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => sourceButtonRef.current?.focus());
    }
  }, []);

  const handleToggleDark = useCallback(() => {
    setDark((prev) => {
      if (soundEnabled) playUiCue('toggle');
      return !prev;
    });
  }, [soundEnabled]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playUiCue('toggle');
      return next;
    });
  }, []);

  const handleToggleSource = useCallback(() => {
    setSourceOpen((prev) => {
      if (soundEnabled) playUiCue('toggle');
      return !prev;
    });
  }, [soundEnabled]);

  if (embedded) {
    return (
      <main className="relative h-dvh w-full overflow-hidden bg-[#FAFAFA]" data-embedded-stage>
        <div
          className="absolute"
          style={{
            left: '50%',
            top: embeddedFit.top,
            width: EMBEDDED_WIDTH * embeddedFit.scale,
            height: embeddedFit.naturalHeight * embeddedFit.scale,
            transform: 'translateX(-50%)',
          }}
        >
          <div
            ref={embeddedInnerRef}
            style={{
              width: EMBEDDED_WIDTH,
              transform: `scale(${embeddedFit.scale})`,
              transformOrigin: 'top left',
            }}
          >
            <InstallWidget
              preset={installContent.widgetPreset}
              copy={installContent.widgetCopy}
              sound={soundEnabled}
            />
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <div
        inert={sourceOpen}
        className={`min-h-screen w-full transition-colors duration-300 ${dark ? 'bg-[#0B0C0F]' : 'bg-[#FAFAFA]'}`}
        style={{ colorScheme: dark ? 'dark' : 'light' }}
      >
        <main className="flex min-h-screen w-full flex-col items-center justify-center px-4 py-12 sm:px-8 sm:py-16">
          <div className="w-full max-w-150" data-component-root>
            <InstallWidget
              preset={installContent.widgetPreset}
              copy={installContent.widgetCopy}
              dark={dark}
              sound={soundEnabled}
            />
          </div>
        </main>
        <StageCornerChrome
          dark={dark}
          soundEnabled={soundEnabled}
          sourceOpen={sourceOpen}
          sourceButtonRef={sourceButtonRef}
          labels={installContent.chrome}
          onToggleDark={handleToggleDark}
          onToggleSound={handleToggleSound}
          onToggleSource={handleToggleSource}
        />
      </div>
      {sourceOpen ? (
        <SourceModal
          source={source}
          dark={dark}
          soundEnabled={soundEnabled}
          labels={installContent.sourcePanel}
          onClose={closeSource}
        />
      ) : null}
    </>
  );
}
