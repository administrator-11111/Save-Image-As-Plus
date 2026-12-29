import { bytesToDataUrl } from "../utils/encoding.js";

export async function convertRaster(bitmap, { mime, quality, fillBackground }) {
  const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
  const ctx = canvas.getContext("2d");

  if (fillBackground) {
    ctx.fillStyle = fillBackground;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.drawImage(bitmap, 0, 0);

  const blob = await canvas.convertToBlob({ type: mime, quality });
  const bytes = new Uint8Array(await blob.arrayBuffer());
  return bytesToDataUrl(bytes, mime);
}