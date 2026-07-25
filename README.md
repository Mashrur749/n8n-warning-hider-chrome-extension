# n8n Warning Hider

A tiny Chrome extension that adds a toggle to hide the warning/error/issue icons that n8n displays on workflow nodes. Works on any n8n instance — n8n Cloud or self-hosted on any domain/subdomain.

![n8n Warning Hider Screenshot](screenshot.png)

## Why

n8n shows a red warning triangle (`node-issues`) on nodes that have configuration issues, missing credentials, or execution errors.

![Warning triangle icon on n8n node](warning_node.png)

Sometimes you just want a clean view of your canvas without those distractions (e.g. for demos, screenshots, or walkthroughs). This extension lets you hide/show them with one click.

## Features

- One-click toggle in the extension popup
- Setting is synced via `chrome.storage.sync`, so it persists across tabs, browser restarts, and (if signed into Chrome) across your devices
- Works on any n8n instance automatically: n8n Cloud, or self-hosted on any domain or subdomain (e.g. `https://n8n-internal.example.com/`)
- Re-applies itself as you pan, zoom, or add nodes to the canvas, since n8n renders nodes dynamically

## Installation

This extension isn't published on the Chrome Web Store — install it manually in developer mode:

1. Download or clone this repository to a local folder.
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked**.
5. Select the folder containing this repo's files (the one with `manifest.json` in it).
6. Pin the extension icon to your toolbar for easy access (optional).

## Usage

1. Open any n8n workflow (`https://<your-instance>.app.n8n.cloud/workflow/...` or your self-hosted URL).
2. Click the extension icon in your toolbar.
3. Flip the **Hide warning icons** toggle on or off.
4. Warning icons on all nodes will hide/show immediately.

## File structure

| File                      | Purpose                                                                                                                       |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `manifest.json`           | Extension configuration (Manifest V3), declares the content script and popup                                                  |
| `content.js`              | Detects whether the page is an n8n editor, then hides/shows elements matching `[data-test-id="node-issues"]` and watches for new nodes via `MutationObserver` |
| `styles.css`              | Defines the CSS class used to hide elements                                                                                   |
| `popup.html` / `popup.js` | The toggle UI shown when you click the extension icon                                                                         |

## How it works

Because self-hosted n8n can live on any domain, the content script is registered for all `http(s)` pages and detects n8n at runtime (looking for markers like `#n8n-app`, the canvas test IDs, or `n8n-` prefixed classes). On non-n8n pages it does nothing and never installs a `MutationObserver`. Since the editor is an SPA, detection retries once per second for up to 60 seconds, then gives up.

The extension targets elements n8n marks with `data-test-id="node-issues"` and toggles a `display: none` class on them based on a value stored in `chrome.storage.sync`. A `MutationObserver` keeps re-applying the hidden state as the n8n canvas re-renders nodes.

## Permissions

- `storage` — to remember your toggle preference
- content script on `http://*/*` and `https://*/*` — required because a self-hosted n8n can be on any domain; the script exits immediately on pages that aren't n8n and only ever toggles a CSS class

No data is collected or sent anywhere; everything runs locally in your browser.

## Notes / limitations

- This relies on n8n's internal `data-test-id="node-issues"` attribute, which is an implementation detail of n8n's UI. If n8n changes this attribute in a future update, the selector in `content.js` may need to be updated accordingly.
- n8n detection is heuristic. If a future n8n version drops all of the markers listed in `N8N_MARKERS` in `content.js`, add one that your instance uses.
- If you'd rather not grant all-sites access, replace the `matches` array in `manifest.json` with your specific hosts (e.g. `["*://*.n8n.cloud/*", "https://n8n-internal.example.com/*"]`) — the runtime detection still works.

## License

Add your preferred license here (e.g. MIT).
