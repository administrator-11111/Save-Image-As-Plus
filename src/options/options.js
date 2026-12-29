import {
  AVAILABLE_ICO_SIZES,
  DEFAULT_SETTINGS,
  getSettings,
  saveSettings,
} from "../config/settings.js";

const form = document.getElementById("settings-form");
const sizesGrid = document.getElementById("ico-sizes-grid");
const jpgInput = document.getElementById("jpg-quality");
const jpgValue = document.getElementById("jpg-quality-value");
const webpInput = document.getElementById("webp-quality");
const webpValue = document.getElementById("webp-quality-value");
const resetBtn = document.getElementById("reset-btn");
const statusEl = document.getElementById("status");

let statusTimer;

function renderSizeCheckboxes(selectedSizes) {
  const fragment = document.createDocumentFragment();
  const selectedSet = new Set(selectedSizes);

  for (const size of AVAILABLE_ICO_SIZES) {
    const label = document.createElement("label");
    label.className = "size-option";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "icoSize";
    checkbox.value = String(size);
    checkbox.checked = selectedSet.has(size);

    label.append(checkbox, `${size}×${size}`);
    fragment.append(label);
  }

  sizesGrid.replaceChildren(fragment);
}

function populateForm(settings) {
  renderSizeCheckboxes(settings.icoSizes);

  const jpgPct = Math.round(settings.jpgQuality * 100);
  const webpPct = Math.round(settings.webpQuality * 100);

  jpgInput.value = String(jpgPct);
  jpgValue.textContent = `${jpgPct}%`;

  webpInput.value = String(webpPct);
  webpValue.textContent = `${webpPct}%`;
}

function showStatus(message, type = "success") {
  clearTimeout(statusTimer);
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;

  statusTimer = setTimeout(() => {
    statusEl.textContent = "";
    statusEl.className = "status";
  }, 2500);
}

jpgInput.addEventListener("input", () => {
  jpgValue.textContent = `${jpgInput.value}%`;
});

webpInput.addEventListener("input", () => {
  webpValue.textContent = `${webpInput.value}%`;
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const checkedSizes = Array.from(
    form.querySelectorAll('input[name="icoSize"]:checked'),
    (el) => Number(el.value)
  );

  if (checkedSizes.length === 0) {
    showStatus("Select at least one resolution for .ico.", "error");
    return;
  }

  await saveSettings({
    icoSizes: checkedSizes,
    jpgQuality: Number(jpgInput.value) / 100,
    webpQuality: Number(webpInput.value) / 100,
  });

  showStatus("Settings saved.");
});

resetBtn.addEventListener("click", async () => {
  await saveSettings(DEFAULT_SETTINGS);
  populateForm(DEFAULT_SETTINGS);
  showStatus("Default settings restored.");
});

getSettings().then(populateForm);