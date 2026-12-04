---
repo: "cbyrd01/glifftop"
name: "glifftop"
description: "An unofficial native Mac client for Gliff, the remote desktop for Hyprland and Omarchy"
readmeQualityOk: true
url: "https://github.com/cbyrd01/glifftop"
language: "Swift"
languages: ["Swift"]
languagePcts: [94]
topics: ["gliff", "hyprland", "macos", "metal", "omarchy", "remote-desktop", "swift", "swiftui", "videotoolbox"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-21T23:37:48Z"
lastCommitAt: "2026-12-04T04:40:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 48
maintainers: ["cbyrd01", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1467046715/5c40974e-4120-4c67-9ab9-7098e5b64b90"
---

# Glifftop

**An unofficial native Mac client for [Gliff](https://github.com/omacom/gliff)**, the
remote desktop for Hyprland and Omarchy. Not affiliated with the Gliff project.

Glifftop connects over ssh to a machine running the stock `gliff-server` and shows its
desktop in a native macOS window.

The name combines *gliff*, the Scots word for a glimpse, with *desktop* and *clifftop*.

## Status: preview

**Works:**

- Connecting over ssh, with your own ssh config, keys and agent. ssh's questions come up in
  the window: a new host's key to allow or deny, a password, or a key's passphrase.
- Sharp 4:4:4 colour: H.264 decoded with VideoToolbox and recombined on the GPU.
- Keyboard and pointer capture with your own keyboard layout, and the remote cursor shape.
- Two input modes: Integrated (⌘ shortcuts over the toolbar are the Mac's) and Capture (the
  pointer kept in the picture).
- ⌘Q held to quit while a session is live.
- ⌘Tab and ⌘Space sent to the host while input is captured, under a setting that needs
  Accessibility.
- An Input menu in the toolbar that sends Super+Tab, Shift+Super+Tab, Super+Space, Print
  Screen and Insert to the host with a click, no permission needed.
