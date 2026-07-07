const STORAGE_KEY = "n8nWarningsHidden";
const toggle = document.getElementById("toggle");

chrome.storage.sync.get([STORAGE_KEY], (result) => {
  toggle.checked = !!result[STORAGE_KEY];
});

toggle.addEventListener("change", () => {
  chrome.storage.sync.set({ [STORAGE_KEY]: toggle.checked });
});
