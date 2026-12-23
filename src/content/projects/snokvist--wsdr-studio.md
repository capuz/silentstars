---
repo: "snokvist/wsdr-studio"
name: "wsdr-studio"
description: "Desktop live-spectrum app for RTL8812BU/8812CU Wi-Fi dongles (wifi-sdr receive path)"
readmeQualityOk: true
url: "https://github.com/snokvist/wsdr-studio"
language: "C++"
languages: ["C++", "TypeScript"]
languagePcts: [49, 40]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-25T12:27:57Z"
lastCommitAt: "2026-12-23T10:43:39Z"
lastReleaseAt: "2026-12-06T22:09:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 53
maintainers: ["snokvist"]
openGraphImageUrl: "https://opengraph.githubassets.com/2665d9854eb646fe3f163f2e695926f0d502d8a84ded08122c8f46993fb54e32/snokvist/wsdr-studio"
---

# wsdr-studio

A desktop app that turns a Realtek RTL8812BU (or RTL8812CU / RTL8812EU) USB Wi-Fi dongle into a live spectrum
receiver: plug it in, press Start, pick a Wi-Fi channel, watch the spectrum and waterfall. With two
dongles it shows two views side by side on one axis (Two views: Extend) or stacked on the same
channel (Two views: Compare), one dongle can sweep a whole band into a heatmap (Sweep), and a fleet
of dongles, on this PC and on other PCs running as nodes, can share a band between them (Fleet).

It can also look for signals in the samples and mark them on the waterfall (Look for): Wi-Fi frames,
with who sent them and their constellation; Bluetooth and other narrow bursts; analog video, with its
picture; and ExpressLRS radio-control links, with their sticks, switches and telemetry.

**Latest release:** [0.6.0](https://github.com/snokvist/wsdr-studio/releases/tag/v0.6.0) (2026-12-20),
which added Look for ELRS in Fleet, with the adapters you choose. Each release's notes on the
[Releases](https://github.com/snokvist/wsdr-studio/releases) page say what changed.
