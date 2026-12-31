---
repo: "kud/qobuz-cli"
name: "qobuz-cli"
description: "Command-line interface for Qobuz — search, library, and quick-open in the app"
readmeQualityOk: true
url: "https://github.com/kud/qobuz-cli"
homepage: "https://kud.io/projects/qobuz-cli"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["cli", "kud-site", "music", "nodejs", "qobuz", "typescript", "kud-site-cli", "kud-site-eco-qobuz"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-21T18:47:55Z"
lastCommitAt: "2026-12-31T11:26:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 36
maintainers: ["kud", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b83d01d437fd440fc82c9d1e7e403e3715b7c108be1584ec97fc68c1ca709e75/kud/qobuz-cli"
---

**Command-line interface for Qobuz — search, library, and quick-open in the app**

## Features

- **Interactive TUI** — full-screen terminal UI (Ink/React): type to search, arrow-key navigate, drill into detail, act. Launched with bare `qobuz` or `qobuz tui`.
- **Fast search & metadata** — search albums, tracks, and artists; inspect album, artist, and track details.
- **Library & playlists** — list, add, and remove favourites; list, show, create, and edit playlists.
- **Collection stats** — `qobuz stats` shows your genre mix, hi-res ratio, and top artists/labels from the local desktop library.
- **Media-key playback control** — `play`, `next`, `previous`, `forward`, and `rewind` drive the Qobuz desktop app via real media keys (macOS, requires Accessibility permission).
- **Quick open & copy** — `open` deep-links straight into the Qobuz app; `url` (alias `copy-url`) copies a link to the clipboard — bare `qobuz url` copies the **currently-playing** track.
- **Secure login** — stores a browser-borrowed token in the macOS Keychain; no password handling.

## Install

```sh
npm install -g @kud/qobuz-cli
```
