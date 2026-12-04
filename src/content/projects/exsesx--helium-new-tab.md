---
repo: "exsesx/helium-new-tab"
name: "helium-new-tab"
description: "A lightweight, unofficial New Tab extension for Helium with search, a clock, and local customization."
readmeQualityOk: true
url: "https://github.com/exsesx/helium-new-tab"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [80]
stars: 17
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 7
createdAt: "2026-09-21T19:43:26Z"
lastCommitAt: "2026-12-04T20:25:18Z"
lastReleaseAt: "2026-12-03T20:20:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 37
maintainers: ["exsesx"]
openGraphImageUrl: "https://opengraph.githubassets.com/b9722b86fc3e8b85253c17b061a7407f92ee3dee36e7a6c2fc359c8816e000a7/exsesx/helium-new-tab"
---

# Helium New Tab

A minimal, unofficial new-tab extension inspired by [Helium's brand kit](https://helium.computer/brand) and [Prism](https://prism.helium.computer/). Plain HTML, CSS, and JavaScript, built with Bun. Shimmer uses Helium Prism's own WebGL renderer.

## Install in Helium

Requires Helium or another Chromium browser, version 117 or later.

Download the ZIP from [Releases](https://github.com/exsesx/helium-new-tab/releases/latest),
extract it, and load the extracted folder through **Load unpacked**. No Bun installation
is needed for a release ZIP.

To build from source:

1. Run `bun install --frozen-lockfile` and `bun run build`.
2. Open `chrome://extensions` in Helium.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the `dist` folder in this project.
5. Open a new tab. If Helium asks, keep the new-tab change.

Disable or remove Helium New Tab on the extensions page to restore your previous new tab. After changing source files, reload the extension there and open a fresh tab.
