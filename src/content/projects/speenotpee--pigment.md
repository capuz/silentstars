---
repo: "SpeeNotPee/Pigment"
name: "Pigment"
description: "Bloxstrap-style Roblox launcher for Linux: settings, profiles, FastFlags and mods for Sober, without hand-editing JSON."
readmeQualityOk: true
url: "https://github.com/SpeeNotPee/Pigment"
homepage: "https://pigmentlab.net"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
topics: ["bloxstrap", "fastflags", "gtk4", "libadwaita", "linux", "linux-gaming", "roblox", "roblox-launcher", "roblox-linux", "rust"]
stars: 6
forks: 2
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-07-13T16:26:15Z"
lastCommitAt: "2026-12-27T11:29:30Z"
lastReleaseAt: "2026-12-20T06:40:27Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 69
undervaluedScore: 44
maintainers: ["SpeeNotPee"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1299501051/61f7fcc8-9f60-4f5b-9290-52d613187865"
discussionCount: 0
---

# Pigment

A Bloxstrap-style Roblox launcher for Linux: settings, profiles, FastFlags and mods for Sober, without hand-editing JSON.

**[Website](https://pigmentlab.net/)** ·
**[Documentation](https://pigmentlab.net/guide.html)** ·
**[Install video](https://youtu.be/isQyiBBmBL0)** ·
**[Report a bug](https://github.com/SpeeNotPee/Pigment/issues/new/choose)**

[Sober](https://sober.vinegarhq.org/) is the runtime that actually runs Roblox on
Linux. Roblox Player can't run under Wine (Hyperion anti-cheat blocks it), so Sober runs the Android version instead. It works well, and it
has a small settings window for the basics, but FastFlags, mods and switching
between setups mean editing JSON and copying files by hand. Pigment gives you a real
GUI on top of it: settings, profiles, FastFlags, mods, and one-click launching.

Pigment does **not** reimplement the runtime. It drives Sober as it is: reading and
safely rewriting its config, composing mods into its overlay, launching it, and
(opt in) becoming the `roblox://` handler so it can apply your profile first.
