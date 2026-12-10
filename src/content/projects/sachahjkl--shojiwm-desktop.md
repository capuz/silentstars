---
repo: "sachahjkl/shojiwm-desktop"
name: "shojiwm-desktop"
description: "A complete Wayland desktop environment"
readmeQualityOk: true
url: "https://github.com/sachahjkl/shojiwm-desktop"
homepage: "https://desktop.froment.software"
language: "Rust"
languages: ["Rust"]
languagePcts: [71]
topics: ["aero", "desktop", "linux", "nix", "qml", "quickshell", "shojiwm", "typescript", "wayland", "windows-7"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-06T19:16:24Z"
lastCommitAt: "2026-12-10T15:53:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 60
maintainers: ["sachahjkl"]
openGraphImageUrl: "https://opengraph.githubassets.com/7351dd2dd3b6bb3f15151673276bf39d88d6515592294448c55e7a1eafc16bf2/sachahjkl/shojiwm-desktop"
---

# shojiwm-desktop

Site and documentation: <https://desktop.froment.software/>

A complete Wayland desktop environment, built on [ShojiWM](https://github.com/bea4dev/ShojiWM).

It gives the compositor window frames and window groups, a taskbar, a Start
menu, a notification area, a Control Panel, a lock screen and a log-on screen,
in two themes: **Kernel** (the default) and **Aero** (pale glass that blurs
what is behind it).

It has three parts:

- **The compositor configuration** (`src/`, TypeScript). ShojiWM runs it. It
  draws the window frames and manages the windows: placement, Aero Snap,
  Alt+Tab, Aero Peek, screen zoom, window groups and the keys.
- **The shell** `shojiwm-shell` (`crates/shell/`, Rust). It draws the rest:
  the taskbar, the Start menu, the launcher, the notification area, the
  desktop, the dialogs, the Control Panel, the lock screen and the log-on
  screen. It is built on [AntiWebUI](https://github.com/bea4dev/AntiWebUI), a
  GPU-rendered native UI toolkit by bea4dev, the author of ShojiWM.
- **The portal** (`portal/`, Rust): an xdg-desktop-portal GlobalShortcuts
  backend, so that programs can bind global keys.
