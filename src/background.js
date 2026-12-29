import { FORMATS, MENU_ROOT_ID } from "./config/formats.js";
import { getSettings } from "./config/settings.js";
import { encodeIco } from "./converters/ico-encoder.js";
import { convertRaster } from "./converters/canvas.js";
import { sanitizeFilename } from "./utils/filename.js";
import { notifyError } from "./utils/notifier.js";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_ROOT_ID,
      title: "Save Image As+",
      contexts: ["image"],
    });

    for (const { id, label } of Object.values(FORMATS)) {
      chrome.contextMenus.create({
        id,
        parentId: MENU_ROOT_ID,
        title: label,
        contexts: ["image"],
      });
    }
  });
});

chrome.contextMenus.onClicked.addListener(async ({ menuItemId, srcUrl }) => {
  const format = FORMATS[menuItemId];
  if (!format || !srcUrl) return;

  let bitmap;
  try {
    const [response, settings] = await Promise.all([
      fetch(srcUrl),
      getSettings(),
    ]);

    if (!response.ok) {
      throw new Error(`Server responded with HTTP ${response.status}.`);
    }

    const blob = await response.blob();
    if (blob.type === "image/svg+xml") {
      throw new Error("SVG files are not supported for direct conversion.");
    }

    bitmap = await createImageBitmap(blob);

    let dataUrl;
    if (format.ext === "ico") {
      dataUrl = await encodeIco(bitmap, settings.icoSizes);
    } else {
      const quality =
        format.ext === "jpg"
          ? settings.jpgQuality
          : format.ext === "webp"
            ? settings.webpQuality
            : undefined;

      dataUrl = await convertRaster(bitmap, { ...format, quality });
    }

    await chrome.downloads.download({
      url: dataUrl,
      filename: `${sanitizeFilename(srcUrl)}.${format.ext}`,
      saveAs: true,
    });
  } catch (err) {
    notifyError("Image conversion failed", err.message);
  } finally {
    bitmap?.close();
  }
});