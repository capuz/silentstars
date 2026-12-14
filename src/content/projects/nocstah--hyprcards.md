---
repo: "nocstah/hyprcards"
name: "hyprcards"
description: "Desktop card panel for Hyprflip on Hyprland: standalone Quickshell popup + native OmaCards Omarchy bar plugin (formerly OmaCards)."
readmeQualityOk: true
url: "https://github.com/nocstah/hyprcards"
language: "QML"
languages: ["QML", "Python"]
languagePcts: [71, 29]
topics: ["hyprland", "omarchy", "quickshell", "wayland", "window-management", "hyprflip", "omarchy-plugin"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-09-22T07:04:22Z"
lastCommitAt: "2026-12-14T09:36:11Z"
lastReleaseAt: "2026-09-23T10:55:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 56
maintainers: ["nocstah"]
openGraphImageUrl: "https://opengraph.githubassets.com/d50dd55f21066a156e96ad8c2e15059ec6b3909794583dfab815121adb57c9eb/nocstah/hyprcards"
---

# Hyprcards

**Keep a project or a workflow together in one two-sided card.** Hyprcards is
the desktop card panel for [Hyprflip](https://github.com/nocstah/hyprflip) on
Hyprland: create cards, edit their apps, save arrangements and bring them back
on a chosen workspace.

Hyprcards ships from one repository in two ways, both sharing the same
host-agnostic `hyprcards/` QML module:

- **Standalone on any Hyprland desktop** (`standalone/` + `bin/hyprcards`): a
  floating Quickshell layer-shell popup you summon from a keybind, terminal, or
  Waybar, with no dependency on Omarchy.
- **OmaCards on Omarchy** (`omarchy/` + `manifest.json`): the native Omarchy
  bar plugin (`io.github.nocstah.omacards`), built on `hyprcards/` and bound
  live to Omarchy's theme, font and shell controls.
