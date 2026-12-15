---
repo: "mtolhuys/omarchy-theme-manager"
name: "omarchy-theme-manager"
description: "Browse, install, and remove Omarchy themes from the native full-screen theme switcher."
readmeQualityOk: true
url: "https://github.com/mtolhuys/omarchy-theme-manager"
language: "QML"
languages: ["QML", "JavaScript", "Python"]
languagePcts: [38, 28, 21]
stars: 6
forks: 6
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 6
recentReleases: 1
createdAt: "2026-08-23T17:00:44Z"
lastCommitAt: "2026-12-15T17:02:38Z"
lastReleaseAt: "2026-11-09T15:58:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 73
maintainers: ["mtolhuys", "farangkao", "lbonvarl"]
openGraphImageUrl: "https://opengraph.githubassets.com/8169b8e91201ef4b488a444c10ea6f1cbd0039175bf61c0d0440b4681e497af2/mtolhuys/omarchy-theme-manager"
---

# Omarchy Theme Manager

  Themes, sticky wallpapers/icons, open wallpaper browsing, and Pling icons inside
  Omarchy's native full-screen picker — one replacement for

## Features

- **Sticky per-theme memory** — wallpaper and icon overrides persist in
  `~/.local/state/io.github.mtolhuys.theme-manager/theme-manager-memory.json`
  and restore after theme switches (including native `omarchy-theme-set`).
- **Favorites and collections** — star installed themes (`Ctrl+D`), group them
  into named collections (`Ctrl+M` / `Ctrl+Shift+N` / `Ctrl+R`), and switch the
  theme picker between the carousel and a grouped grid (`Ctrl+G`) with
  Favorites, Omarchy defaults, Installed, and your collections as sections. An
  **ACTIVE** badge marks the applied theme apart from the highlighted card, and
  search also matches collection names. The chosen layout and everything else
  lives in
  `~/.local/state/io.github.mtolhuys.theme-manager/theme-collections.json`;
  nothing is written until you use it.
- **Icons mode** — `Ctrl+I` opens a live-preview grid of installed icon themes;
  the footer Icons chip shows three previews for the _highlighted_ theme
  (sticky memory or package default).
