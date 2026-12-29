export const MENU_ROOT_ID = "save-image-as-plus";

export const ICO_SIZES = Object.freeze([16, 32, 48, 256]);

export const FORMATS = Object.freeze({
  "format-ico": {
    id: "format-ico",
    label: "Icon (.ico)",
    ext: "ico",
    mime: "image/x-icon",
  },
  "format-png": {
    id: "format-png",
    label: "PNG (.png)",
    ext: "png",
    mime: "image/png",
  },
  "format-jpg": {
    id: "format-jpg",
    label: "JPG (.jpg)",
    ext: "jpg",
    mime: "image/jpeg",
    quality: 0.92,
    fillBackground: "#FFFFFF",
  },
  "format-webp": {
    id: "format-webp",
    label: "WebP (.webp)",
    ext: "webp",
    mime: "image/webp",
    quality: 0.92,
  },
});