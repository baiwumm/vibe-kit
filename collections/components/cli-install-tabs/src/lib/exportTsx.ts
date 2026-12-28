import widgetSource from '../components/InstallWidget.tsx?raw';
import { installContent } from '../content';

function replaceMarkedBlock(source: string, startMarker: string, endMarker: string, replacement: string): string {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker);
  if (start === -1 || end === -1 || end < start) {
    throw new Error(`Missing export marker pair: ${startMarker} / ${endMarker}`);
  }
  return source.slice(0, start) + replacement + source.slice(end + endMarker.length);
}

const EXPORT_HEADER = `/**
 * InstallWidget — standalone package-manager install switch.
 *
 * Requirements: React 18+ and Tailwind CSS v4 (@import "tailwindcss"; in your CSS).
 * Self-contained: inline SVG icons, Web Audio cues, clipboard fallback and reduced-motion
 * handling are all included in this file.
 *
 * Usage:
 *   import InstallWidget from './InstallWidget';
 *
 *   export default function Example() {
 *     return <InstallWidget />;
 *   }
 *
 * Optional props: preset, copy, dark, sound, className, onSound.
 */
`;

export function buildTsxSnippet(): string {
  const reactImportMatch = widgetSource.match(/import\s*{([\s\S]*?)}\s*from\s*'react';/);
  const allImportMatches = widgetSource.match(/^import\s[\s\S]*?from\s*['"][^'"]+['"];/gm) ?? [];
  if (!reactImportMatch || allImportMatches.length !== 1) {
    throw new Error('InstallWidget.tsx must keep a single React import block for deterministic export.');
  }

  const reactSpecifiers = reactImportMatch[1]
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  const reactImport = `import {\n  ${reactSpecifiers.join(',\n  ')},\n} from 'react';`;

  let body = widgetSource.replace(reactImportMatch[0], '');
  body = replaceMarkedBlock(
    body,
    '/*__WIDGET_PRESET_START__*/',
    '/*__WIDGET_PRESET_END__*/',
    `const DEFAULT_WIDGET_PRESET: WidgetPreset = ${JSON.stringify(installContent.widgetPreset, null, 2)};`,
  );
  body = replaceMarkedBlock(
    body,
    '/*__WIDGET_COPY_START__*/',
    '/*__WIDGET_COPY_END__*/',
    `const DEFAULT_WIDGET_COPY: WidgetCopy = ${JSON.stringify(installContent.widgetCopy, null, 2)};`,
  );

  return `${EXPORT_HEADER}${reactImport}\n\n${body.trim()}\n`;
}
