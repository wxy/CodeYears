import { localize, type Language } from './i18n';

/** 扩展 Shadow DOM 与本地预览共用；图例复用微缩日历的本地缩略图。 */
export const cityLegendStyles = `
  .city-legend { margin:0 0 16px; padding:14px 0 0; border-top:1px solid var(--borderColor-default,#d1d9e0); color:var(--fgColor-muted,#59636e); font-size:12px; line-height:1.65; }
  .city-legend[hidden] { display:none; }
  .city-legend h4 { margin:0 0 8px; color:var(--fgColor-default,#1f2328); font-size:12px; font-weight:600; }
  .city-legend ul { display:flex; flex-wrap:wrap; gap:6px 20px; margin:0 0 8px; padding:0; list-style:none; }
  .city-legend li { display:flex; align-items:center; gap:6px; }
  .city-legend img { width:25px; height:32px; object-fit:contain; object-position:bottom; }
  .city-legend .repository-mark,.repository-site button::after {
    border:1px solid #ffedcd; border-radius:4px 4px 1px 1px; box-shadow:0 1px 2px #39251799;
    background:linear-gradient(#fff3c8,#fff3c8) 50% 40% / 62% 1px no-repeat,#b94c29;
  }
  .city-legend .repository-mark { width:13px; height:10px; }
  .city-legend strong { color:var(--fgColor-default,#1f2328); font-weight:600; font-variant-numeric:tabular-nums; }
  .city-legend p { margin:4px 0; }
`;

export function createCityLegend(language: Language = 'zh-CN'): HTMLElement {
  const legend = document.createElement("aside");
  legend.className = "city-legend";
  legend.dataset.i18nLabel = 'legendLabel';
  legend.innerHTML = `
    <h4 data-i18n="legendHeading"></h4>
    <ul>
      <li><strong>0</strong> <span data-i18n="legendZero"></span></li>
      <li><strong>1–2</strong> <span data-i18n="legendBungalow"></span></li>
      <li><strong>3–5</strong> <span data-i18n="legendLowRise"></span></li>
      <li><strong>6–19</strong> <span data-i18n="legendApartment"></span></li>
      <li><strong>20–49</strong> <span data-i18n="legendOffice"></span></li>
      <li><strong>50+</strong> <span data-i18n="legendTower"></span></li>
      <li><span class="repository-mark" aria-hidden="true"></span><span data-i18n="repositoryCreations"></span></li>
    </ul>
    <p data-i18n="legendLevels"></p><p data-i18n="legendWonders"></p>
    <p data-i18n="legendNature"></p><p data-i18n="legendMissing"></p>`;
  const examples = ['cottage', 'terrace', 'apartment', 'office-amber', 'tower-green'];
  const rows = legend.querySelectorAll('li');
  examples.forEach((model, index) => {
    const image = new Image();
    image.alt = ''; image.loading = 'lazy';
    const path = 'assets/calendar/' + model + '.webp';
    image.src = typeof chrome !== 'undefined' && chrome.runtime?.id ? chrome.runtime.getURL(path) : '/' + path;
    rows[index + 1].prepend(image);
  });
  const label = document.createDocumentFragment(); label.append(legend);
  localize(label, language);
  return legend;
}
