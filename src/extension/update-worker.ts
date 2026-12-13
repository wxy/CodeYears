import { toolbarIcons, unreadVersionKey } from './update-notice';

const version = chrome.runtime.getManifest().version;

// Chrome 也把开发时的原版本重载报告为 update。按数字段比较，缺省位为零。
function upgradedFrom(previous: string): boolean {
  const before = previous.split('.').map(Number);
  const after = version.split('.').map(Number);
  for (let i = 0; i < Math.max(before.length, after.length); i++) {
    const delta = (after[i] ?? 0) - (before[i] ?? 0);
    if (delta) return delta > 0;
  }
  return false;
}

async function showUpdateDot() {
  const imageData: Record<number, ImageData> = {};
  for (const [key, path] of Object.entries(toolbarIcons)) {
    const size = Number(key);
    const response = await fetch(chrome.runtime.getURL(path));
    const icon = await createImageBitmap(await response.blob());
    const ctx = new OffscreenCanvas(size, size).getContext('2d')!;
    ctx.drawImage(icon, 0, 0);
    icon.close();
    ctx.beginPath();
    ctx.arc(size * .8, size * .8, size * .16, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd16a';
    ctx.fill();
    ctx.lineWidth = size * .065;
    ctx.strokeStyle = '#553915';
    ctx.stroke();
    imageData[size] = ctx.getImageData(0, 0, size, size);
  }
  await chrome.action.setIcon({ imageData });
  await chrome.action.setTitle({ title: `CodeYears ${version} · ${chrome.i18n.getMessage('whatsNew')}` });
}

async function restoreNotice() {
  const stored = await chrome.storage.local.get(unreadVersionKey);
  if (stored[unreadVersionKey] === version) await showUpdateDot();
}

chrome.runtime.onInstalled.addListener(async ({ reason, previousVersion }) => {
  if (reason === 'update' && previousVersion && upgradedFrom(previousVersion)) {
    await chrome.storage.local.set({ [unreadVersionKey]: version });
    await showUpdateDot();
  } else {
    await restoreNotice();
  }
});
chrome.runtime.onStartup.addListener(restoreNotice);
