export const AVAILABLE_ICO_SIZES = Object.freeze([16, 24, 32, 48, 64, 128, 256]);

export const DEFAULT_SETTINGS = Object.freeze({
  icoSizes: [16, 32, 48, 256],
  jpgQuality: 0.92,
  webpQuality: 0.92,
});

export async function getSettings() {
  const stored = await chrome.storage.sync.get(DEFAULT_SETTINGS);

  const icoSizes = Array.isArray(stored.icoSizes) && stored.icoSizes.length > 0
    ? stored.icoSizes
    : DEFAULT_SETTINGS.icoSizes;

  return {
    icoSizes,
    jpgQuality: clampQuality(stored.jpgQuality, DEFAULT_SETTINGS.jpgQuality),
    webpQuality: clampQuality(stored.webpQuality, DEFAULT_SETTINGS.webpQuality),
  };
}

export async function saveSettings(settings) {
  await chrome.storage.sync.set({
    icoSizes: [...settings.icoSizes].sort((a, b) => a - b),
    jpgQuality: clampQuality(settings.jpgQuality, DEFAULT_SETTINGS.jpgQuality),
    webpQuality: clampQuality(settings.webpQuality, DEFAULT_SETTINGS.webpQuality),
  });
}

function clampQuality(value, fallback) {
  const num = Number(value);
  if (Number.isNaN(num)) return fallback;
  return Math.min(1, Math.max(0.1, num));
}