import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import en from '../../site/locales/en.mjs';
import zh from '../../site/locales/zh.mjs';
import { ITEM_TYPES } from './constants.mjs';
import { listItemDirs, OUTPUT_DIR, REPO_ROOT, SITE_DIR } from './repo.mjs';

const HERO_WIDTH = 1440;
const HERO_HEIGHT = 900;
const SOCIAL_WIDTH = 1200;
const SOCIAL_HEIGHT = 630;

export async function captureSiteImages(browser, { origin, wait = 400 } = {}) {
  if (!origin) throw new Error('a local preview origin is required to capture the site hero');
  if (!existsSync(path.join(OUTPUT_DIR, 'index.html'))) {
    throw new Error('_site/index.html not found; run "npm run build" before refreshing site images');
  }

  const stats = loadSiteStats();
  const siteCss = readFileSync(path.join(SITE_DIR, 'styles.css'), 'utf8');
  const socialCss = readFileSync(path.join(SITE_DIR, 'social-card.css'), 'utf8');
  const favicon = readFileSync(path.join(SITE_DIR, 'public', 'favicon.svg'));

  await captureHero(browser, origin, stats, wait);

  for (const locale of [zh, en]) {
    const html = renderSocialCardHtml({ locale, stats, siteCss, socialCss, favicon });
    await captureSocialCard(browser, html, path.join(SITE_DIR, 'public', locale.ogImage));
  }
}

function loadSiteStats() {
  const items = listItemDirs().map(({ dir }) => JSON.parse(readFileSync(path.join(dir, 'meta.json'), 'utf8')));
  const latestDate = items
    .map((item) => item.updatedAt ?? item.createdAt)
    .filter(Boolean)
    .sort((a, b) => b.localeCompare(a))[0] ?? null;

  return {
    itemCount: items.length,
    typeCount: ITEM_TYPES.length,
    typeCounts: Object.fromEntries(
      ITEM_TYPES.map((type) => [type, items.filter((item) => item.type === type).length]),
    ),
    latestDate,
  };
}

async function captureHero(browser, origin, stats, wait) {
  const context = await browser.newContext({
    viewport: { width: HERO_WIDTH, height: HERO_HEIGHT },
    deviceScaleFactor: 1,
    colorScheme: 'light',
    reducedMotion: 'reduce',
  });

  try {
    const page = await context.newPage();
    await page.goto(origin, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(wait);
    const renderedStats = (await page.locator('.spec-card__list dd').allTextContents()).map((value) => value.trim());
    const expectedStats = [
      String(stats.itemCount),
      String(stats.typeCount),
      formatDate(stats.latestDate, zh),
      'MIT',
    ];
    if (renderedStats.join('|') !== expectedStats.join('|')) {
      throw new Error(
        `the built site stats are stale (${renderedStats.join(' / ') || 'missing'}); run "npm run build" before refreshing site images`,
      );
    }
    const buffer = await page.screenshot({ type: 'png' });
    writePng(path.join(REPO_ROOT, 'docs', 'assets', 'site-hero.png'), buffer);
  } finally {
    await context.close().catch(() => {});
  }
}

async function captureSocialCard(browser, html, outputPath) {
  const context = await browser.newContext({
    viewport: { width: SOCIAL_WIDTH, height: SOCIAL_HEIGHT },
    deviceScaleFactor: 1,
    colorScheme: 'light',
    reducedMotion: 'reduce',
  });

  try {
    const page = await context.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const buffer = await page.screenshot({ type: 'png' });
    writePng(outputPath, buffer);
  } finally {
    await context.close().catch(() => {});
  }
}

function renderSocialCardHtml({ locale, stats, siteCss, socialCss, favicon }) {
  const m = locale.messages;
  const faviconUri = `data:image/svg+xml;base64,${favicon.toString('base64')}`;
  const typeCards = ITEM_TYPES.map((type) => `
        <div><span>${escapeHtml(locale.typeLabels[type])}</span><strong>${stats.typeCounts[type]}</strong></div>`).join('');
  const tags = locale.code === 'zh'
    ? ['可复现 Prompt', '完整源码', '在线演示']
    : ['Reproducible prompt', 'Source included', 'Live demo'];

  return `<!doctype html>
<html lang="${escapeHtml(locale.htmlLang)}">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(m.seo.og_title)}</title>
    <style>${siteCss}\n${socialCss}</style>
  </head>
  <body>
    <div class="social-shell">
      <header class="social-header">
        <div class="brand">
          <span class="brand__mark"><img src="${faviconUri}" alt="" /></span>
          <span class="brand__name">${escapeHtml(m.brand.name)}</span>
        </div>
        <nav class="social-nav" aria-label="${escapeHtml(m.nav.aria)}">
          ${ITEM_TYPES.map((type) => `<span>${escapeHtml(locale.typeLabels[type])}</span>`).join('')}
        </nav>
        <span class="social-open">${locale.code === 'zh' ? '开源 · MIT' : 'Open source · MIT'}</span>
      </header>
      <main class="social-main">
        <section class="social-copy">
          <p class="social-eyebrow">${escapeHtml(m.hero.eyebrow)}</p>
          <h1>${m.hero.title_html}</h1>
          <p class="social-lede">${escapeHtml(m.seo.og_description)}</p>
          <div class="social-tags">${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
        </section>
        <aside class="spec-card social-spec" aria-label="${escapeHtml(m.hero.repo_aria)}">
          <div class="spec-card__top">
            <span>${escapeHtml(m.spec.repo)}</span>
            <span class="status-dot"><span aria-hidden="true"></span>${escapeHtml(m.status_live)}</span>
          </div>
          <dl class="spec-card__list">
            <div><dt>${escapeHtml(m.spec.items)}</dt><dd>${stats.itemCount}</dd></div>
            <div><dt>${escapeHtml(m.spec.types)}</dt><dd>${stats.typeCount}</dd></div>
            <div><dt>${escapeHtml(m.spec.last_update)}</dt><dd>${escapeHtml(formatDate(stats.latestDate, locale))}</dd></div>
            <div><dt>${escapeHtml(m.spec.license)}</dt><dd>MIT</dd></div>
          </dl>
          <div class="social-type-grid">${typeCards}</div>
          <p class="spec-card__note">${escapeHtml(m.spec.note)}</p>
          <div class="spec-card__foot">vibe.baiwumm.com</div>
        </aside>
      </main>
      <footer class="social-footer">
        <span>${locale.code === 'zh' ? '由 AI 编码 Agent 构建' : 'Built with AI coding agents'}</span>
        <span>${locale.code === 'zh' ? '原创 Brief · 可复现 Prompt · 源码与演示' : 'Original briefs · Reproducible prompts · Source & demos'}</span>
      </footer>
    </div>
  </body>
</html>`;
}

function formatDate(value, locale) {
  if (!value) return '—';
  const [year, month, day] = value.split('-').map(Number);
  const formatter = new Intl.DateTimeFormat(locale.code === 'zh' ? 'zh-CN' : 'en', {
    year: 'numeric',
    month: locale.code === 'zh' ? 'long' : 'short',
    day: '2-digit',
    timeZone: 'UTC',
  });
  return formatter.format(new Date(Date.UTC(year, month - 1, day)));
}

function writePng(filePath, buffer) {
  mkdirSync(path.dirname(filePath), { recursive: true });
  writeFileSync(filePath, buffer);
  const relative = path.relative(REPO_ROOT, filePath).split(path.sep).join('/');
  console.log(`Wrote ${relative}: ${buffer.length} bytes`);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
