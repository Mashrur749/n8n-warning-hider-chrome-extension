(function () {
  const SELECTOR = '[data-test-id="node-issues"]';
  const HIDE_CLASS = "n8n-warning-hider-hidden";
  const STORAGE_KEY = "n8nWarningsHidden";
  let currentHidden = false;

  function applyState(hidden) {
    document.querySelectorAll(SELECTOR).forEach((el) => {
      el.classList.toggle(HIDE_CLASS, hidden);
    });
  }

  chrome.storage.sync.get([STORAGE_KEY], (result) => {
    currentHidden = !!result[STORAGE_KEY];
    applyState(currentHidden);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "sync" && changes[STORAGE_KEY]) {
      currentHidden = !!changes[STORAGE_KEY].newValue;
      applyState(currentHidden);
    }
  });

  // n8n renders nodes dynamically as you pan/zoom/add nodes, so keep re-applying
  const observer = new MutationObserver(() => {
    if (currentHidden) applyState(true);
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
