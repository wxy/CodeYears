import { appearancePreference, readAppearanceSettings, saveAppearance, saveCityVisibility, type Appearance } from './appearance';
import { localize, text, type MessageKey } from './i18n';
import { languagePreference, readLanguagePreference, resolveLanguage, saveLanguagePreference, type LanguagePreference } from './language';
import { isGitHubLogin } from '../platform/github/types';
import { toolbarIcons, unreadVersionKey } from './update-notice';

const main = document.querySelector<HTMLElement>('main')!;
const settings = document.querySelector<HTMLElement>('#settings')!;
const about = document.querySelector<HTMLElement>('#about')!;
const whatsNew = document.querySelector<HTMLElement>('#whats-new')!;
const acknowledge = document.querySelector<HTMLButtonElement>('#ack-update')!;
const updateIcon = document.querySelector<HTMLImageElement>('#update-icon')!;
const backToSettings = document.querySelector<HTMLAnchorElement>('#back-to-settings')!;
const authorLink = document.querySelector<HTMLAnchorElement>('#about-author-link')!;
const modes = document.querySelector<HTMLFieldSetElement>('#appearance')!;
const citySettings = document.querySelector<HTMLFieldSetElement>('#city-settings')!;
const cityVisibility = document.querySelector<HTMLInputElement>('#show-city')!;
const languageSelect = document.querySelector<HTMLSelectElement>('#language')!;
const openButton = document.querySelector<HTMLButtonElement>('#open-city')!;
const profileSettings = document.querySelector<HTMLFieldSetElement>('#profile-settings')!;
const profileForm = document.querySelector<HTMLFormElement>('#profile-form')!;
const profileInput = document.querySelector<HTMLInputElement>('#profile-login')!;
const savedProfile = document.querySelector<HTMLElement>('#profile-saved')!;
const profileLink = document.querySelector<HTMLAnchorElement>('#open-profile')!;
const profileName = document.querySelector<HTMLElement>('#profile-name')!;
const editProfile = document.querySelector<HTMLButtonElement>('#edit-profile')!;
const cancelProfile = document.querySelector<HTMLButtonElement>('#cancel-profile')!;
const removeProfile = document.querySelector<HTMLButtonElement>('#remove-profile')!;
const profileHint = document.querySelector<HTMLElement>('#profile-required')!;
const siteAccessHint = document.querySelector<HTMLElement>('#site-access-hint')!;
const extensionDetails = document.querySelector<HTMLButtonElement>('#extension-details')!;
const status = document.querySelector<HTMLOutputElement>('#save-status')!;
const productSite = document.querySelector<HTMLAnchorElement>('#product-site')!;
const englishProductUrl = productSite.href;
const versionLabel = document.querySelector<HTMLElement>('#version')!;
const version = chrome.runtime.getManifest().version;
const gitHubOrigin = 'https://github.com';
// 只用于弹窗快捷链接。访问者身份及当前城市仍由实际页面提供。
const profileKey = 'codeyears:ui:profile-login';
let savedLogin = '';
let unread = false;
let appearance: Appearance = 'native';
let showCity = true;
let preference: LanguagePreference = 'auto';
let profileTarget: chrome.scripting.InjectionTarget | undefined;

async function findActiveProfile() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab?.id === undefined || !tab.url || new URL(tab.url).origin !== gitHubOrigin) return;
    const target = { tabId: tab.id };
    const hasProfileCalendar = async () => {
      const [probe] = await chrome.scripting.executeScript({
        target, func: () => window.__codeyearsHasProfileCalendar?.() ?? null,
      });
      return probe?.result;
    };
    let profile = await hasProfileCalendar();
    if (profile == null) {
      await chrome.scripting.executeScript({ target, files: ['entry.js'] });
      profile = await hasProfileCalendar();
    }
    if (profile) return target;
  } catch {
    // Chrome can restrict script access to the active page.
  }
}

function render() {
  const language = resolveLanguage(preference);
  document.documentElement.lang = language;
  localize(main, language);
  productSite.href = language === 'zh-CN' ? productSite.dataset.zhHref! : englishProductUrl;
  for (const link of main.querySelectorAll<HTMLAnchorElement>('a[href]')) link.title = link.href;
  versionLabel.textContent = `v${version}`;
  versionLabel.title = `${text(language, 'version', [version])} · ${text(language, 'whatsNew')}`;
  versionLabel.setAttribute('aria-label', versionLabel.title);
  acknowledge.textContent = text(language, unread ? 'acknowledgeUpdate' : 'backToSettings');
  languageSelect.value = preference;
  profileInput.placeholder = text(language, 'usernamePlaceholder');
  cityVisibility.checked = showCity;
  openButton.hidden = !showCity || !profileTarget;
  profileHint.hidden = !showCity || Boolean(profileTarget);
  for (const input of modes.querySelectorAll('input')) input.checked = input.value === appearance;
  renderPane();
}

function renderPane(focus = false) {
  const showUpdate = unread || location.hash === '#whats-new';
  const showAbout = location.hash === '#about';
  settings.hidden = showAbout || showUpdate;
  about.hidden = showUpdate || !showAbout;
  whatsNew.hidden = !showUpdate;
  if (showUpdate) updateIcon.src = toolbarIcons[128];
  document.title = text(resolveLanguage(preference), showUpdate ? 'whatsNew' : showAbout ? 'aboutAuthor' : 'settingsTitle');
  if (focus) (showUpdate ? acknowledge : showAbout ? backToSettings : authorLink).focus({ preventScroll: true });
}
window.addEventListener('hashchange', () => renderPane(true));

acknowledge.addEventListener('click', async () => {
  const wasUnread = unread;
  if (unread) {
    try {
      await chrome.storage.local.remove(unreadVersionKey);
      await chrome.action.setIcon({ path: toolbarIcons });
      await chrome.action.setTitle({ title: chrome.i18n.getMessage('actionTitle') });
    } catch {
      show('updateSaveError', languageSelect, true);
    }
    unread = false;
  }
  history.replaceState(null, '', '#settings');
  render();
  (wasUnread ? (savedLogin ? profileLink : profileInput) : versionLabel).focus({ preventScroll: true });
});

function show(key: MessageKey, control: HTMLElement, error = false) {
  const group = control.closest('fieldset, .language')!;
  if (status.previousElementSibling !== group) group.after(status);
  status.toggleAttribute('data-error', error);
  status.textContent = text(resolveLanguage(preference), key);
}

function setBusy(busy: boolean) {
  profileSettings.disabled = citySettings.disabled = modes.disabled = languageSelect.disabled = busy;
}

function showProfile(editing = false) {
  profileForm.hidden = Boolean(savedLogin) && !editing;
  savedProfile.hidden = !profileForm.hidden;
  cancelProfile.hidden = removeProfile.hidden = !savedLogin;
  profileInput.value = savedLogin;
  profileInput.removeAttribute('aria-invalid');
  profileName.textContent = savedLogin ? '@' + savedLogin : '';
  if (savedLogin) {
    profileLink.href = `${gitHubOrigin}/${savedLogin}`;
    profileLink.title = profileLink.href;
  } else {
    profileLink.removeAttribute('href');
    profileLink.removeAttribute('title');
  }
  status.textContent = '';
}

editProfile.addEventListener('click', () => {
  showProfile(true);
  profileInput.select();
});
cancelProfile.addEventListener('click', () => {
  showProfile();
  editProfile.focus();
});
profileInput.addEventListener('input', () => {
  profileInput.removeAttribute('aria-invalid');
  status.textContent = '';
});

async function updateProfile(login: string) {
  setBusy(true);
  try {
    if (login) await chrome.storage.local.set({ [profileKey]: login });
    else await chrome.storage.local.remove(profileKey);
    savedLogin = login;
    showProfile();
  } catch {
    show('profileSaveError', profileInput, true);
  } finally {
    setBusy(false);
    (profileForm.hidden ? profileLink : profileInput).focus();
  }
}
profileForm.addEventListener('submit', event => {
  event.preventDefault();
  const login = profileInput.value.trim().replace(/^@/, '');
  if (!isGitHubLogin(login)) {
    profileInput.setAttribute('aria-invalid', 'true');
    show('profileInvalid', profileInput, true);
    profileInput.focus();
    return;
  }
  void updateProfile(login);
});
removeProfile.addEventListener('click', () => void updateProfile(''));

async function save(change: () => Promise<void>, control: HTMLElement, error: MessageKey) {
  setBusy(true);
  try {
    await change();
    render();
    show('settingsSaved', control);
  } catch {
    render();
    show(error, control, true);
  } finally {
    setBusy(false);
    control.focus();
  }
}

modes.addEventListener('change', event => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || !input.checked) return;
  void save(async () => {
    const next = appearancePreference(input.value);
    await saveAppearance(next);
    appearance = next;
  }, input, 'appearanceSaveError');
});

cityVisibility.addEventListener('change', () => {
  void save(async () => {
    const next = cityVisibility.checked;
    await saveCityVisibility(next);
    showCity = next;
  }, cityVisibility, 'cityVisibilitySaveError');
});

languageSelect.addEventListener('change', () => {
  void save(async () => {
    const next = languagePreference(languageSelect.value);
    await saveLanguagePreference(next);
    preference = next;
  }, languageSelect, 'languageSaveError');
});

openButton.addEventListener('click', async () => {
  if (!profileTarget) return;
  setBusy(true);
  show('popupOpening', openButton);
  try {
    const [result] = await chrome.scripting.executeScript({ target: profileTarget, func: () => window.__codeyearsOpenCity?.() ?? false });
    if (result.result === 'already-mounted') { show('popupAlreadyMounted', openButton, true); return; }
    if (!result.result) { show('popupNotReady', openButton); return; }
    show('popupOpened', openButton);
    window.close();
  } catch {
    show('popupFailed', openButton, true);
  } finally {
    setBusy(false);
  }
});

extensionDetails.addEventListener('click', () => {
  void chrome.tabs.create({ url: `chrome://extensions/?id=${chrome.runtime.id}` });
});

// The current tab can be accessible via activeTab even if automatic site access is off.
const hasGitHubAccess = chrome.permissions.contains({ origins: [`${gitHubOrigin}/*`] });
const popupState = chrome.storage.local.get([profileKey, unreadVersionKey]).catch(() => null);
void Promise.all([readAppearanceSettings(), readLanguagePreference(), findActiveProfile(), hasGitHubAccess, popupState]).then(([stored, savedLanguage, target, allowed, profile]) => {
  appearance = stored.appearance;
  showCity = stored.showCity;
  preference = savedLanguage;
  profileTarget = target;
  const login = profile?.[profileKey];
  unread = profile?.[unreadVersionKey] === version;
  savedLogin = isGitHubLogin(login) ? login : '';
  showProfile();
  render();
  siteAccessHint.hidden = allowed;
  main.hidden = false;
  setBusy(false);
  if (!profile) show('profileReadError', profileInput, true);
});
