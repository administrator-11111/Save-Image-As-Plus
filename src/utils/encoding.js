const CHUNK_SIZE = 0x8000;

export function bytesToDataUrl(bytes, mimeType) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += CHUNK_SIZE) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK_SIZE));
  }
  return `data:${mimeType};base64,${btoa(binary)}`;
}