const INVALID_FS_CHARS = /[<>:"/\\|?*\x00-\x1F]/g;

export function sanitizeFilename(url, fallback = "image") {
  if (!url || url.startsWith("data:")) return fallback;

  try {
    const { pathname } = new URL(url);
    const segment = decodeURIComponent(pathname.split("/").pop() || "");
    const withoutExt = segment.replace(/\.[^/.]+$/, "");
    const clean = withoutExt.replace(INVALID_FS_CHARS, "_").trim();
    return clean.slice(0, 120) || fallback;
  } catch {
    return fallback;
  }
}