# n8n Warning Hider

A tiny Chrome extension that adds a toggle to hide the warning/error/issue icons that n8n displays on workflow nodes. Works on any `*.n8n.cloud` instance.

![n8n Warning Hider Screenshot](screenshot.png)

## Why

n8n shows a red warning triangle (`node-issues`) on nodes that have configuration issues, missing credentials, or execution errors.

![Warning triangle icon on n8n node](warning_node.png)

Sometimes you just want a clean view of your canvas without those distractions (e.g. for demos, screenshots, or walkthroughs). This extension lets you hide/show them with one click.

## Features

- One-click toggle in the extension popup
- Setting is synced via `chrome.storage.sync`, so it persists across tabs, browser restarts, and (if signed into Chrome) across your devices
- Works on any n8n Cloud subdomain (`*.n8n.cloud`) automatically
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

1. Open any n8n Cloud workflow (`https://<your-instance>.app.n8n.cloud/workflow/...`).
2. Click the extension icon in your toolbar.
3. Flip the **Hide warning icons** toggle on or off.
4. Warning icons on all nodes will hide/show immediately.

## File structure

| File                      | Purpose                                                                                                                       |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `manifest.json`           | Extension configuration (Manifest V3), declares the content script and popup                                                  |
| `content.js`              | Runs on n8n pages, hides/shows elements matching `[data-test-id="node-issues"]`, watches for new nodes via `MutationObserver` |
| `styles.css`              | Defines the CSS class used to hide elements                                                                                   |
| `popup.html` / `popup.js` | The toggle UI shown when you click the extension icon                                                                         |

## How it works

The extension targets elements n8n marks with `data-test-id="node-issues"` and toggles a `display: none` class on them based on a value stored in `chrome.storage.sync`. A `MutationObserver` keeps re-applying the hidden state as the n8n canvas re-renders nodes.

## Permissions

- `storage` — to remember your toggle preference
- `host_permissions` for `*.n8n.cloud` — to run the content script only on n8n Cloud pages

No data is collected or sent anywhere; everything runs locally in your browser.

## Notes / limitations

- This relies on n8n's internal `data-test-id="node-issues"` attribute, which is an implementation detail of n8n's UI. If n8n changes this attribute in a future update, the selector in `content.js` may need to be updated accordingly.
- Only tested against n8n Cloud (`*.n8n.cloud`). To use with a self-hosted n8n instance, add your domain to the `matches` array in `manifest.json` and `host_permissions`.

## License

Add your preferred license here (e.g. MIT).
