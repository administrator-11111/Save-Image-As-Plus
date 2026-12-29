import { ICO_SIZES } from "../config/formats.js";
import { bytesToDataUrl } from "../utils/encoding.js";

const ICONDIR_SIZE = 6;
const ICONDIRENTRY_SIZE = 16;

async function rasterizeSquare(bitmap, size) {
  const canvas = new OffscreenCanvas(size, size);
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const scale = Math.min(size / bitmap.width, size / bitmap.height);
  const dw = Math.round(bitmap.width * scale);
  const dh = Math.round(bitmap.height * scale);
  const dx = Math.floor((size - dw) / 2);
  const dy = Math.floor((size - dh) / 2);

  ctx.drawImage(bitmap, dx, dy, dw, dh);

  const blob = await canvas.convertToBlob({ type: "image/png" });
  return {
    size,
    data: new Uint8Array(await blob.arrayBuffer()),
  };
}

export async function encodeIco(bitmap, sizes = ICO_SIZES) {
  const frames = await Promise.all(
    sizes.map((size) => rasterizeSquare(bitmap, size))
  );

  const headerBytes = ICONDIR_SIZE + frames.length * ICONDIRENTRY_SIZE;
  const payloadBytes = frames.reduce((acc, frame) => acc + frame.data.length, 0);

  const buffer = new ArrayBuffer(headerBytes + payloadBytes);
  const view = new DataView(buffer);
  const output = new Uint8Array(buffer);

  // ICONDIR: reserved (0), type (1 = ICO), image count
  view.setUint16(0, 0, true);
  view.setUint16(2, 1, true);
  view.setUint16(4, frames.length, true);

  let dataOffset = headerBytes;

  frames.forEach((frame, index) => {
    const entryOffset = ICONDIR_SIZE + index * ICONDIRENTRY_SIZE;
    // La especificación ICO codifica 256px como 0 en un byte sin signo
    const dim = frame.size >= 256 ? 0 : frame.size;

    view.setUint8(entryOffset + 0, dim);
    view.setUint8(entryOffset + 1, dim);
    view.setUint8(entryOffset + 2, 0);
    view.setUint8(entryOffset + 3, 0);
    view.setUint16(entryOffset + 4, 1, true);
    view.setUint16(entryOffset + 6, 32, true);
    view.setUint32(entryOffset + 8, frame.data.length, true);
    view.setUint32(entryOffset + 12, dataOffset, true);

    output.set(frame.data, dataOffset);
    dataOffset += frame.data.length;
  });

  return bytesToDataUrl(output, "image/x-icon");
}