import cardSource from '../components/WabiSabiTeaTimerCard.tsx?raw';
import ringSource from '../components/BrushProgressRing.tsx?raw';
import reducedMotionSource from '../hooks/useReducedMotion.ts?raw';
import typesSource from '../types/tea.ts?raw';
import audioSource from './ceramicAudio.ts?raw';
import { teaCardContent } from '../content';

const IMPORT_STATEMENT = /^import\s+[\s\S]*?from\s+['"][^'"]+['"];?[ \t]*$/gm;
const SIDE_EFFECT_IMPORT = /^import\s+['"][^'"]+['"];?[ \t]*$/gm;

function stripImports(source: string): string {
  return source
    .replace(IMPORT_STATEMENT, '')
    .replace(SIDE_EFFECT_IMPORT, '')
    .replace(/^\s*\n/, '');
}

function stripExportKeywords(source: string): string {
  return source.replace(/^export\s+(?=(?:type|interface|function|const|let|var|class)\b)/gm, '');
}

function assertNoImports(part: string, label: string): void {
  if (IMPORT_STATEMENT.test(part) || SIDE_EFFECT_IMPORT.test(part)) {
    IMPORT_STATEMENT.lastIndex = 0;
    SIDE_EFFECT_IMPORT.lastIndex = 0;
    throw new Error(`Standalone TSX assembly failed: ${label} still contains an import statement.`);
  }
  IMPORT_STATEMENT.lastIndex = 0;
  SIDE_EFFECT_IMPORT.lastIndex = 0;
}

export function buildStandaloneTsx(): string {
  if (!typesSource.includes('export interface TeaCardContent')) {
    throw new Error('Standalone TSX assembly failed: TeaCardContent type is missing.');
  }
  if (!audioSource.includes('export function playBowlChime')) {
    throw new Error('Standalone TSX assembly failed: playBowlChime is missing.');
  }
  if (!audioSource.includes('export function unlockCeramicAudio')) {
    throw new Error('Standalone TSX assembly failed: unlockCeramicAudio is missing.');
  }
  if (!reducedMotionSource.includes('export function useReducedMotion')) {
    throw new Error('Standalone TSX assembly failed: useReducedMotion hook is missing.');
  }
  if (!ringSource.includes('export default function BrushProgressRing')) {
    throw new Error('Standalone TSX assembly failed: BrushProgressRing is missing.');
  }
  if (!cardSource.includes('export default function WabiSabiTeaTimerCard')) {
    throw new Error('Standalone TSX assembly failed: WabiSabiTeaTimerCard is missing.');
  }

  const typesPart = stripExportKeywords(stripImports(typesSource)).trim();
  const audioPart = stripExportKeywords(stripImports(audioSource)).trim();
  const reducedMotionPart = stripExportKeywords(stripImports(reducedMotionSource)).trim();
  const ringPart = stripImports(ringSource)
    .replace(/^export default function BrushProgressRing\b/m, 'function BrushProgressRing')
    .trim();
  const cardPart = stripImports(cardSource).trim();

  assertNoImports(typesPart, 'types');
  assertNoImports(audioPart, 'audio');
  assertNoImports(reducedMotionPart, 'reduced-motion hook');
  assertNoImports(ringPart, 'ring');
  assertNoImports(cardPart, 'card');

  const contentPart = `const teaCardContent: TeaCardContent = ${JSON.stringify(teaCardContent, null, 2)};`;

  const header = `/**
 * Mugi Kiln - Steep Ritual Tea Timer
 * Standalone React 19 + Tailwind CSS v4 component, assembled from the live demo.
 *
 * Requirements:
 *   npm install react react-dom lucide-react
 *   Tailwind CSS v4 compiled by the host app. The card injects its own font and motion CSS.
 *
 * Usage:
 *   import SteepRitualCard from './SteepRitualCard';
 *   <SteepRitualCard />
 *
 * Optional props:
 *   pace?: 1 | 5
 *   unit?: 'C' | 'F'
 *   inkTone?: 'moss' | 'ink' | 'ochre'
 *   muted?: boolean
 *   onRequestUnmute?: () => void
 *   className?: string
 */`;

  const imports = `import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Bell, Pause, Play, RotateCcw } from 'lucide-react';`;

  const assembled = [
    header,
    imports,
    '// --- Types ---',
    typesPart,
    '// --- Default content (swap these values to localize the card) ---',
    contentPart,
    '// --- Web Audio synthesis ---',
    audioPart,
    '// --- Reduced motion preference ---',
    reducedMotionPart,
    '// --- Hand-brushed Enso progress ring ---',
    ringPart,
    '// --- Card ---',
    cardPart,
    '',
  ].join('\n\n');

  const defaultExports = assembled.match(/^export default /gm) ?? [];
  if (defaultExports.length !== 1) {
    throw new Error(
      `Standalone TSX assembly failed: expected exactly one default export, found ${defaultExports.length}.`,
    );
  }

  return assembled;
}
