import { localize, type Language, type MessageKey } from './i18n';

export const cityLegendStyles = `
  .city-legend { margin:0 0 16px; padding:14px 0 0; border-top:1px solid var(--borderColor-default,#d1d9e0); color:var(--fgColor-muted,#59636e); font-size:12px; line-height:1.6; overflow-wrap:anywhere; }
  .city-legend[hidden] { display:none; }
  .city-legend h4 { margin:0 0 6px; color:var(--fgColor-default,#1f2328); font-size:12px; font-weight:600; }
  .city-legend ul { display:grid; gap:2px; margin:0 0 6px; padding:0; list-style:none; }
  .city-legend li,.city-legend .repository-key { display:grid; grid-template-columns:32px 48px minmax(0,1fr); align-items:center; column-gap:8px; }
  .city-legend img { width:32px; height:32px; object-fit:contain; }
  .city-legend strong { color:var(--fgColor-default,#1f2328); font-weight:600; font-variant-numeric:tabular-nums; white-space:nowrap; }
  .city-legend .repository-key { grid-template-columns:32px minmax(0,1fr); margin:10px 0; padding:10px 0; border-block:1px solid var(--borderColor-muted,#d1d9e0); }
  .city-legend p { margin:4px 0; text-wrap:pretty; }
`;

export function createCityLegend(language: Language = 'zh-CN'): HTMLElement {
  const legend = document.createElement('aside');
  legend.className = 'city-legend';
  legend.dataset.i18nLabel = 'legendLabel';
  // 扩展打包时会把 city-runtime 下的运行图复制到 assets/city。
  const extension = typeof chrome !== 'undefined' && chrome.runtime?.id;
  const city = extension ? 'city' : 'city-runtime';
  const levels: [string, MessageKey, string][] = [
    ['0', 'legendZero', city + '/grass-1x1-a.png'],
    ['1–2', 'legendBungalow', 'calendar/cottage.webp'],
    ['3–5', 'legendLowRise', 'calendar/terrace.webp'],
    ['6–19', 'legendApartment', 'calendar/apartment.webp'],
    ['20–49', 'legendOffice', 'calendar/office-amber.webp'],
    ['50+', 'legendTower', 'calendar/tower-green.webp'],
  ];
  legend.innerHTML = `
    <h4 data-i18n="legendHeading"></h4>
    <ul>${levels.map(([count, key, file]) =>
      `<li><img data-file="${file}" alt="" loading="lazy"><strong>${count}</strong><span data-i18n="${key}"></span></li>`).join('')}</ul>
    <div class="repository-key"><img data-file="${city}/repository-mailbox.png" alt="" loading="lazy"><span data-i18n="legendRepository"></span></div>
    <p data-i18n="legendLevels"></p><p data-i18n="legendWonders"></p>
    <p data-i18n="legendNature"></p><p data-i18n="legendMissing"></p>`;
  for (const image of legend.querySelectorAll('img')) {
    const path = 'assets/' + image.dataset.file;
    image.src = extension ? chrome.runtime.getURL(path) : '/' + path;
  }
  const label = document.createDocumentFragment(); label.append(legend);
  localize(label, language);
  return legend;
}
