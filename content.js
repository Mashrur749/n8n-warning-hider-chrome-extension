(function () {
  const SELECTOR = '[data-test-id="node-issues"]';
  const HIDE_CLASS = "n8n-warning-hider-hidden";
  const STORAGE_KEY = "n8nWarningsHidden";

  // Self-hosted n8n can live on any domain/subdomain, so the extension runs on
  // every page and detects n8n at runtime instead of matching a host list.
  const N8N_MARKERS = [
    "#n8n-app",
    '[data-test-id="canvas"]',
    '[data-test-id="canvas-wrapper"]',
    '[data-test-id="node-issues"]',
    '[class*="n8n-"]',
  ].join(",");

  const DETECT_INTERVAL_MS = 1000;
  const DETECT_TIMEOUT_MS = 60000;

  function isN8n() {
    return !!document.querySelector(N8N_MARKERS);
  }

  let currentHidden = false;
  let started = false;

  function applyState(hidden) {
    document.querySelectorAll(SELECTOR).forEach((el) => {
      el.classList.toggle(HIDE_CLASS, hidden);
    });
  }

  function start() {
    if (started) return;
    started = true;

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
  }

  if (isN8n()) {
    start();
  } else {
    // The editor is an SPA: markers may not exist yet at document_idle.
    const deadline = Date.now() + DETECT_TIMEOUT_MS;
    const timer = setInterval(() => {
      if (isN8n()) {
        clearInterval(timer);
        start();
      } else if (Date.now() > deadline) {
        clearInterval(timer);
      }
    }, DETECT_INTERVAL_MS);
  }
})();
