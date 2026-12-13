import type { CityPanel } from './content';
import { APPEARANCE_KEY, CITY_VISIBILITY_KEY, appearancePreference, cityVisibilityPreference, readAppearanceSettings, saveAppearance, type Appearance } from './appearance';
import { entryText } from './entry-text';
import { LANGUAGE_KEY, languagePreference, readLanguagePreference, resolveLanguage, saveLanguagePreference, type LanguagePreference } from './language';
import { isCityUrl } from './city-url';

declare global {
  interface Window {
    __codeyearsOpenCity?: () => Promise<boolean | 'already-mounted'>;
    __codeyearsHasProfileCalendar?: () => boolean;
  }
}

(() => {
  if (window.__codeyearsOpenCity) return;

  const mountMarker = 'data-codeyears-mounted';
  let mounted: ReturnType<typeof mount> | {
    kind: 'miniature';
    root: HTMLElement;
    grid: HTMLTableElement;
    heading: HTMLElement;
    profile: string;
    dispose: () => void;
  } | undefined;
  let appearance: Appearance | undefined;
  let showCity: boolean | undefined;
  let navigating = false, queued = false;
  let preference: LanguagePreference = 'auto';
  const languageSettings = () => ({ language: resolveLanguage(preference), preference, change: async (next: LanguagePreference) => { await saveLanguagePreference(next); updateLanguage(next); } });
  const updateLanguage = (next: LanguagePreference) => { preference = next; if (mounted?.kind === 'city') mounted.localize(); };
  void readLanguagePreference().then(updateLanguage);
  function syncSettings() {
    if (mounted?.kind === 'city' && showCity) {
      mounted.syncAppearance();
      return;
    }
    if (mounted && (mounted.kind === 'city' || showCity || appearance === 'native')) {
      if (mounted.kind === 'city') mounted.deactivate();
      disposeView();
    }
    reconcile();
  }
  const settingsReady = readAppearanceSettings().then(saved => {
    appearance ??= saved.appearance;
    showCity ??= saved.showCity;
    syncSettings();
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    if (mounted?.kind === 'city') mounted.invalidateCache(changes);
    if (changes[LANGUAGE_KEY]) updateLanguage(languagePreference(changes[LANGUAGE_KEY].newValue));
    const appearanceChange = changes[APPEARANCE_KEY];
    const visibilityChange = changes[CITY_VISIBILITY_KEY];
    if (appearanceChange) appearance = appearancePreference(appearanceChange.newValue);
    if (visibilityChange) showCity = cityVisibilityPreference(visibilityChange.newValue);
    if (appearanceChange || visibilityChange) syncSettings();
  });

  function mountMiniature(grid: HTMLTableElement) {
    let view: ReturnType<typeof import('./miniature-calendar').mountMiniatureCalendar> | undefined;
    let disposed = false;
    void import(/* @vite-ignore */ chrome.runtime.getURL('calendar.js')).then(
      (module: typeof import('./miniature-calendar')) => {
        if (!disposed && grid.isConnected) view = module.mountMiniatureCalendar(grid);
      },
      () => { /* Keep the native calendar available if the optional module does not load. */ },
    );
    return () => { disposed = true; view?.dispose(); };
  }

  function mount(root: HTMLElement, native: HTMLElement, grid: HTMLTableElement, heading: HTMLElement, profile: string) {
    const host = document.createElement('span');
    host.id = 'codeyears-profile-tabs';
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <style>
        :host { display:block; width:100%; container-type:inline-size; color:var(--fgColor-default,#1f2328); font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; }
        * { box-sizing:border-box; } [hidden] { display:none!important; }
        .tabs { display:flex; align-items:stretch; gap:4px; border-bottom:1px solid var(--borderColor-default,#d1d9e0); }
        .tab { display:flex; align-items:center; gap:8px; min-width:0; padding:5px 7px; border:1px solid var(--borderColor-default,#d1d9e0); border-radius:8px 8px 0 0; position:relative; }
        .tab[data-active="true"] { flex:1; flex-wrap:wrap; z-index:2; margin-bottom:-1px; background:var(--bgColor-default,#fff); border-bottom-color:var(--bgColor-default,#fff); }
        .tab[data-active="false"] { align-items:flex-start; z-index:0; margin-top:5px; border-bottom:0; background:var(--bgColor-muted,#f6f8fa); color:var(--fgColor-muted,#59636e); }
        .controls { display:flex; align-items:center; flex:1 1 240px; min-width:0; gap:8px; }
        #native-controls { flex-wrap:wrap; }
        button { flex:none; white-space:nowrap; font:inherit; color:inherit; cursor:pointer; padding:4px 7px; border:0; border-radius:4px; background:transparent; }
        button[aria-pressed="true"] { font-weight:600; }
        button:focus-visible { outline:2px solid #268f80; outline-offset:2px; }
        #miniature-toggle { border:1px solid var(--borderColor-default,#d1d9e0); border-radius:6px; background:var(--bgColor-muted,#f6f8fa); }
        #miniature-toggle[aria-pressed="true"] { color:var(--fgColor-accent,#0969da); border-color:var(--borderColor-accent-muted,#54aeff); background:var(--bgColor-accent-muted,#ddf4ff); }
        #appearance-status:empty { position:absolute; }
        #appearance-status:not(:empty) { flex-basis:100%; color:var(--fgColor-danger,#cf222e); }
        slot[name="native-stat"] { flex:1 1 180px; }
        ::slotted(#codeyears-native-stat) { flex:1 1 180px; min-width:0; font-size:14px; }
        ::slotted(.js-contribution-settings-menu) { float:none!important; margin:0!important; }
        ::slotted([slot="city-controls"]) { display:block; width:100%; min-width:0; }
        @container (max-width:520px) {
          .tabs { display:grid; grid-template-columns:1fr 1fr; gap:6px 0; padding-bottom:6px; }
          .tab { display:contents; }
          .tab > button { grid-row:1; padding:7px 4px; border-radius:0; border-bottom:2px solid transparent; color:var(--fgColor-muted,#59636e); }
          .tab > button[aria-pressed="true"] { color:var(--fgColor-default,#1f2328); border-color:var(--fgColor-accent,#0969da); }
          .controls { grid-column:1/-1; grid-row:2; }
        }
      </style>
      <div class="tabs" role="group">
        <div class="tab" data-active="false"><button id="tab-city" type="button" aria-pressed="false"></button><div id="city-controls" class="controls" hidden><slot name="city-controls"></slot></div></div>
        <div class="tab" data-active="true">
          <button id="tab-native" type="button" aria-pressed="true"></button>
          <div id="native-controls" class="controls">
            <slot name="native-stat"></slot>
            <button id="miniature-toggle" type="button" aria-pressed="false"></button>
            <slot name="native-settings"></slot>
            <output id="appearance-status" role="status"></output>
          </div>
        </div>
      </div>`;
    const bodyHost = document.createElement('div');
    bodyHost.id = 'codeyears-city-content'; bodyHost.hidden = true;
    const bodyShadow = bodyHost.attachShadow({ mode: 'open' });
    bodyShadow.innerHTML = `
      <style>
        :host { display:block; position:relative; isolation:isolate; min-height:340px; border:1px solid var(--borderColor-default,#d1d9e0); border-top:0; border-radius:0 0 8px 8px; color:var(--fgColor-default,#1f2328); font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; }
        :host([hidden]),[hidden] { display:none!important; }
        #city-panel { min-height:340px; }
        @media(max-width:500px) { :host, #city-panel { min-height:300px; } }
        .feedback { position:absolute; z-index:3; top:12px; left:12px; right:12px; width:fit-content; max-width:calc(100% - 24px); display:flex; flex-wrap:wrap; align-items:center; gap:8px; padding:8px 10px; border:1px solid var(--borderColor-default,#d1d9e0); border-radius:8px; background:var(--bgColor-default,#fff); box-shadow:0 2px 8px #0002; }
        #entry-status { white-space:pre-line; }
        button { font:inherit; color:inherit; cursor:pointer; padding:5px 12px; border:1px solid var(--borderColor-default,#d1d9e0); border-radius:7px; background:var(--bgColor-default,#fff); }
        button:focus-visible { outline:2px solid #268f80; outline-offset:2px; }
      </style>
      <div class="feedback" hidden><output id="entry-status" role="status" aria-live="polite" hidden></output><button id="retry" type="button" hidden></button></div>
      <div id="city-panel" hidden></div>`;
    const nativeButton = shadow.querySelector<HTMLButtonElement>('#tab-native')!;
    const cityButton = shadow.querySelector<HTMLButtonElement>('#tab-city')!;
    const miniatureButton = shadow.querySelector<HTMLButtonElement>('#miniature-toggle')!;
    const appearanceStatus = shadow.querySelector<HTMLOutputElement>('#appearance-status')!;
    const nativeControls = shadow.querySelector<HTMLElement>('#native-controls')!;
    const cityControls = shadow.querySelector<HTMLElement>('#city-controls')!;
    const toolbarHost = document.createElement('div'); toolbarHost.slot = 'city-controls';
    const panelHost = bodyShadow.querySelector<HTMLElement>('#city-panel')!;
    const status = bodyShadow.querySelector<HTMLOutputElement>('#entry-status')!;
    const retry = bodyShadow.querySelector<HTMLButtonElement>('#retry')!;
    const feedback = bodyShadow.querySelector<HTMLElement>('.feedback')!;
    const headingStyle = heading.getAttribute('style');
    heading.style.setProperty('margin-bottom', '0', 'important');
    const graph = grid.closest<HTMLElement>('.graph-before-activity-overview');
    const graphStyle = graph?.getAttribute('style');
    graph?.style.setProperty('border-top-width', '0', 'important');
    graph?.style.setProperty('border-top-left-radius', '0', 'important');
    graph?.style.setProperty('border-top-right-radius', '0', 'important');
    const nativeStats = document.createElement('span');
    nativeStats.id = 'codeyears-native-stat'; nativeStats.slot = 'native-stat';
    nativeStats.append(...heading.childNodes);
    const nativeSettings = native.querySelector<HTMLElement>('.js-contribution-settings-menu');
    const settingsSlot = nativeSettings?.getAttribute('slot');
    const settingsHome = document.createComment('CodeYears contribution settings');
    if (nativeSettings) { nativeSettings.replaceWith(settingsHome); nativeSettings.slot = 'native-settings'; }
    host.append(nativeStats, toolbarHost); if (nativeSettings) host.append(nativeSettings);
    heading.append(host); heading.after(bodyHost);
    const hiddenNative = new Map<HTMLElement, { display: string; priority: string }>();
    let active = false, disposed = false, selection = 0, trafficSeed = 0, panel: CityPanel | undefined;
    let disposeMiniature: (() => void) | undefined;
    if (location.hash === '#codeyears-town') {
      const url = new URL(location.href);
      url.hash = 'codeyears-city';
      history.replaceState(history.state, '', url);
    }
    let roadArrivalPending=isCityUrl();
    let modulePromise: Promise<typeof import('./content')> | undefined;
    let entryState: 'preparing' | 'error' = 'preparing';
    const localize = () => {
      const language = resolveLanguage(preference); host.lang = bodyHost.lang = language;
      shadow.querySelector('.tabs')!.setAttribute('aria-label', entryText(language, 'viewGroup'));
      cityButton.textContent = entryText(language, 'city'); nativeButton.textContent = entryText(language, 'contributions');
      miniatureButton.textContent = entryText(language, 'appearanceMiniature');
      if (appearanceStatus.textContent) appearanceStatus.textContent = entryText(language, 'appearanceSaveError');
      retry.textContent = entryText(language, 'retry');
      status.textContent = entryText(language, entryState === 'error' ? 'cityOpenError' : 'prepareCity');
      panel?.setLanguage(language, preference);
    };
    localize();

    const syncAppearance = () => {
      miniatureButton.setAttribute('aria-pressed', String(appearance === 'miniature'));
      appearanceStatus.textContent = '';
      if (!showCity || active || appearance !== 'miniature') {
        disposeMiniature?.();
        disposeMiniature = undefined;
      } else {
        disposeMiniature ??= mountMiniature(grid);
      }
    };
    miniatureButton.addEventListener('click', () => {
      appearanceStatus.textContent = '';
      void saveAppearance(appearance === 'miniature' ? 'native' : 'miniature').catch(() => {
        appearanceStatus.textContent = entryText(resolveLanguage(preference), 'appearanceSaveError');
      });
    });

    const sync = () => {
      if (!active) return;
      panel?.syncProfileCard();
      // 原生标题保留；日历、设置和活动概览（含蜘蛛图）一起切换，流水在 root 外。
      const blocks = [...native.children, root.querySelector('#user-activity-overview')];
      for (const block of blocks) {
        if (!(block instanceof HTMLElement) || block === heading || block === bodyHost) continue;
        if (!hiddenNative.has(block)) hiddenNative.set(block, { display: block.style.getPropertyValue('display'), priority: block.style.getPropertyPriority('display') });
        if (block.style.getPropertyValue('display') !== 'none' || block.style.getPropertyPriority('display') !== 'important') block.style.setProperty('display', 'none', 'important');
      }
    };
    const restoreNative = () => {
      for (const [block, { display, priority }] of hiddenNative) {
        if (display) block.style.setProperty('display', display, priority);
        else block.style.removeProperty('display');
      }
      hiddenNative.clear();
    };
    const selectNative = () => {
      roadArrivalPending=false;
      if(isCityUrl()){
        const url=new URL(location.href);url.hash='';history.replaceState(history.state,'',url);
      }
      active = false; selection++; panel?.deactivate(); restoreNative();
      nativeControls.hidden = false; cityControls.hidden = true;
      nativeButton.parentElement!.dataset.active = 'true'; cityButton.parentElement!.dataset.active = 'false';
      nativeButton.setAttribute('aria-pressed', 'true'); cityButton.setAttribute('aria-pressed', 'false');
      bodyHost.hidden = panelHost.hidden = status.hidden = retry.hidden = true;
      feedback.hidden = true;
      host.dataset.view = 'native';
      syncAppearance();
    };
    const selectCity = async () => {
      if (active || disposed || document.hidden) return;
      active = true; const token = ++selection;
      syncAppearance();
      trafficSeed = Math.floor(Math.random() * 0x100000000);
      sync(); nativeControls.hidden = true; cityControls.hidden = false;
      nativeButton.parentElement!.dataset.active = 'false'; cityButton.parentElement!.dataset.active = 'true';
      nativeButton.setAttribute('aria-pressed', 'false'); cityButton.setAttribute('aria-pressed', 'true');
      host.dataset.view = 'city'; bodyHost.hidden = panelHost.hidden = false; retry.hidden = true;
      status.hidden = feedback.hidden = false; entryState = 'preparing'; localize();
      try {
        modulePromise ??= import(/* @vite-ignore */ chrome.runtime.getURL('content.js'));
        const module = await modulePromise;
        if (disposed || token !== selection || !active) return;
        panel ??= module.mountCityPanel(panelHost, toolbarHost, languageSettings());
        status.hidden = feedback.hidden = true;
        if (!document.hidden) await panel.activate(trafficSeed);
      } catch {
        if (disposed || token !== selection || !active) return;
        modulePromise = undefined; panel?.deactivate(); panelHost.hidden = true;
        entryState = 'error'; localize();
        status.hidden = feedback.hidden = false; retry.hidden = false;
      }
    };
    nativeButton.addEventListener('click', selectNative);
    cityButton.addEventListener('click', () => { void selectCity(); });
    retry.addEventListener('click', () => { active = false; void selectCity(); });
    shadow.querySelector('.tabs')!.addEventListener('keydown', event => {
      if (event.target !== cityButton && event.target !== nativeButton) return;
      const key = (event as KeyboardEvent).key;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
      event.preventDefault();
      const button = key === 'ArrowLeft' || key === 'Home' ? cityButton : nativeButton;
      button.focus(); button.click();
    });
    const openRoadArrival = () => {
      if (roadArrivalPending && !document.hidden) {
        roadArrivalPending = false; host.scrollIntoView({block:'nearest'}); void selectCity();
      }
    };
    host.dataset.view = 'native';
    return {
      kind: 'city' as const, root, grid, heading, nativeStats, host, bodyHost, profile, sync, localize, syncAppearance,
      open() { roadArrivalPending=false; host.scrollIntoView({ block: 'nearest' }); void selectCity(); },
      openRoadArrival,
      syncUrl() {
        if (!isCityUrl()) {
          if (active) selectNative();
          roadArrivalPending = false;
        } else if (active) panel?.syncYearUrl();
        else { roadArrivalPending = true; openRoadArrival(); }
      },
      invalidateCache(changes: Record<string, chrome.storage.StorageChange>) { panel?.invalidateCache(changes); },
      deactivate: selectNative,
      visibility(hidden: boolean) {
        if(!hidden&&roadArrivalPending){roadArrivalPending=false;host.scrollIntoView({block:'nearest'});void selectCity();return}
        if (!active || disposed) return;
        if (hidden) panel?.suspendPrivateView(); else void panel?.activate(trafficSeed);
      },
      dispose() {
        disposed = true; selection++; disposeMiniature?.(); panel?.dispose(); restoreNative();
        if (nativeSettings) {
          if (settingsSlot == null) nativeSettings.removeAttribute('slot'); else nativeSettings.setAttribute('slot', settingsSlot);
          settingsHome.replaceWith(nativeSettings);
        }
        host.replaceWith(...nativeStats.childNodes); bodyHost.remove();
        if (graph) { if (graphStyle == null) graph.removeAttribute('style'); else graph.setAttribute('style', graphStyle); }
        if (headingStyle === null) heading.removeAttribute('style'); else heading.setAttribute('style', headingStyle);
      },
    };
  }

  function profileLogin() {
    if (location.origin === 'https://github.com') return location.pathname.match(/^\/([a-zA-Z0-9-]{1,39})\/?$/)?.[1].toLowerCase();
  }

  function findProfileCalendar() {
    const root = document.querySelector<HTMLElement>('.js-yearly-contributions');
    const grid = root?.querySelector<HTMLTableElement>('table.ContributionCalendar-grid');
    const heading = root?.querySelector<HTMLElement>('#js-contribution-activity-description');
    if (root && grid && heading) return { root, grid, heading };
  }

  function disposeView() {
    if (!mounted) return;
    mounted.dispose();
    mounted.root.removeAttribute(mountMarker);
    mounted = undefined;
  }

  function reconcile() {
    const profile = profileLogin();
    if (mounted && (profile !== mounted.profile || !mounted.grid.isConnected || !mounted.heading.isConnected
        || (mounted.kind === 'city' && (!mounted.bodyHost.isConnected || !mounted.heading.contains(mounted.nativeStats) || !mounted.heading.contains(mounted.host))))) {
      disposeView();
    }
    if (mounted) { if (mounted.kind === 'city') mounted.sync(); return; }
    if (!appearance || showCity === undefined || navigating || !profile) return;
    if (!showCity && appearance === 'native') return;
    const calendar = findProfileCalendar();
    if (!calendar) return;
    const { root, grid, heading } = calendar;
    // 内容脚本的 JavaScript 上下文彼此隔离。重载前或其他版本的宿主仍可能留在同一页面。
    if (root.hasAttribute(mountMarker) || root.querySelector('#codeyears-profile-tabs, #codeyears-miniature-canvas')) {
      return 'already-mounted';
    }
    if (showCity) {
      if (!document.querySelector('a[id^="year-link-"]')) return;
      let native: HTMLElement = grid;
      while (native.parentElement !== root) native = native.parentElement!;
      if (!native.contains(heading)) return;
      mounted = mount(root, native, grid, heading, profile);
    } else {
      mounted = { kind: 'miniature', root, grid, heading, profile, dispose: mountMiniature(grid) };
    }
    root.setAttribute(mountMarker, '');
    if (mounted.kind === 'city') {
      mounted.openRoadArrival();
      mounted.syncAppearance();
    }
  }
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    queueMicrotask(() => { queued = false; reconcile(); });
  });
  const observe = () => observer.observe(document.documentElement, { childList: true, subtree: true });
  observe();
  const beforeNavigate = () => { navigating = true; disposeView(); };
  const afterNavigate = () => { navigating = false; reconcile(); };
  document.addEventListener('turbo:before-cache', beforeNavigate);
  document.addEventListener('turbo:before-render', beforeNavigate);
  document.addEventListener('turbo:render', afterNavigate);
  document.addEventListener('turbo:load', afterNavigate);
  document.addEventListener('visibilitychange', () => { if (mounted?.kind === 'city') mounted.visibility(document.hidden); });
  const onUrlChange = () => { reconcile(); if (mounted?.kind === 'city') mounted.syncUrl(); };
  window.addEventListener('popstate', onUrlChange);
  window.addEventListener('hashchange', onUrlChange);
  window.addEventListener('pagehide', () => { beforeNavigate(); observer.disconnect(); });
  window.addEventListener('pageshow', () => { observe(); afterNavigate(); });
  window.__codeyearsHasProfileCalendar = () => Boolean(profileLogin() && findProfileCalendar());
  window.__codeyearsOpenCity = async () => {
    await settingsReady;
    if (reconcile() === 'already-mounted') return 'already-mounted';
    if (mounted?.kind !== 'city') return false;
    mounted.open();
    return true;
  };
})();
