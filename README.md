<p align="center">
  <img src="icons/icon128.png" width="80" alt="Save Image As+ icon" />
</p>

<h1 align="center">Save Image As+</h1>

<p align="center">
  A lightweight Chromium (Manifest V3) extension that extends the native image context menu with on-the-fly format conversion, including multi-resolution <code>.ico</code> generation.
</p>

## Features

- **Context menu integration**: Right-click any image to convert and save it as `.ico`, `.png`, `.jpg`, or `.webp`.
- **Multi-resolution ICO encoder**: Generates binary `.ico` files with embedded PNG frames (16x16 up to 256x256) while preserving aspect ratio on a transparent background.
- **Configurable output**: Built-in options page to select target `.ico` resolutions and adjust JPG/WebP compression quality.
- **Zero dependencies**: Uses native ES Modules, `OffscreenCanvas`, and `chrome.storage.sync` with no build step required.

## Screenshots

| Context Menu | Options |
| :---: | :---: |
| ![Context menu](assets/context-menu.png) | ![Options page](assets/options.png) |

## Installation

1. Clone or download this repository:
   ```bash
   git clone [https://github.com/your-username/save-image-as-plus.git](https://github.com/your-username/save-image-as-plus.git)
   ```
2. Open your Chromium-based browser and navigate to `chrome://extensions/` (or `brave://extensions/`, `edge://extensions/`).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the project root directory.

## Project Structure

```text
save-image-as-plus/
├── assets/
│   ├── context-menu.png         # README screenshot of context menu
│   └── options.png              # README screenshot of options page
├── icons/
│   ├── icon16.png               # Toolbar and context menu icon
│   ├── icon32.png               # HiDPI icon
│   ├── icon48.png               # Extensions management page icon
│   └── icon128.png              # Store and notification icon
├── manifest.json
├── README.md
└── src/
    ├── background.js            # Service worker and context menu orchestration
    ├── config/
    │   ├── formats.js           # Supported output formats and MIME definitions
    │   └── settings.js          # chrome.storage.sync wrapper and defaults
    ├── converters/
    │   ├── canvas.js            # Raster conversion via OffscreenCanvas
    │   └── ico-encoder.js       # Binary ICONDIR / ICONDIRENTRY encoder
    ├── options/
    │   ├── options.html         # Extension settings UI
    │   ├── options.css          # Adaptive light/dark styling
    │   └── options.js           # Settings form logic
    └── utils/
        ├── encoding.js          # Chunked Uint8Array to Data URL encoder
        ├── filename.js          # URL path extraction and filename sanitization
        └── notifier.js          # Error notifications wrapper
```

## Technical Notes

- **ICO specification**: Dimensions of 256px are encoded as `0` in the 1-byte width/height fields of `ICONDIRENTRY`, per the Microsoft ICO format spec.
- **Memory management**: `ImageBitmap` instances are explicitly closed in a `finally` block to prevent GPU memory leaks on conversion errors.
- **SVG images**: Direct `createImageBitmap()` conversion of `image/svg+xml` is not supported in Chromium service workers and is rejected with a notification.

## License

MIT