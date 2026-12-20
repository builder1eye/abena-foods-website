const STORAGE_KEY = "abena_foods_uploads_v1";
const input = document.getElementById("photo-input");
const grid = document.getElementById("gallery-grid");
const statusEl = document.getElementById("upload-status");
const clearBtn = document.getElementById("clear-uploads");

function readSavedImages() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function renderImages() {
  if (!grid) return;
  const items = readSavedImages();
  grid.innerHTML = "";

  items.forEach((src, idx) => {
    const card = document.createElement("article");
    card.className = "card";
    const img = document.createElement("img");
    img.src = src;
    img.alt = `Uploaded dish preview ${idx + 1}`;
    card.appendChild(img);
    grid.appendChild(card);
  });
}

if (input) {
  input.addEventListener("change", () => {
    const file = input.files && input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const items = readSavedImages();
      items.unshift(dataUrl);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 6)));
        statusEl.textContent = `Loaded "${file.name}" preview.`;
      } catch {
        statusEl.textContent = "Preview shown, but browser storage is full.";
      }
      renderImages();
    };
    reader.readAsDataURL(file);
  });
}

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    if (input) input.value = "";
    statusEl.textContent = "Cleared saved previews.";
    renderImages();
  });
}

renderImages();