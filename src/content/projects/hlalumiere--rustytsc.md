---
repo: "HLalumiere/rustytsc"
name: "rustytsc"
description: "A fully compatible and feature complete accelerated RDP client for Linux Wayland."
readmeQualityOk: true
url: "https://github.com/HLalumiere/rustytsc"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 10
forks: 1
openIssues: 1
closedIssues: 12
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-29T08:38:48Z"
lastCommitAt: "2026-12-17T05:30:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 50
maintainers: ["HLalumiere"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e770f62717b8a3674300893e798b667a2189ae6bf8582b807d9b84f373664bf/HLalumiere/rustytsc"
discussionCount: 1
---

# rustytsc

A Wayland-native Remote Desktop (RDP) client for Linux. The name is a nod to Windows'
`mstsc.exe`, which it aims to match: true multi-monitor fullscreen, GPU-accelerated
rendering, standard `.rdp` files, and every feature that can work on Linux. It is
written in Rust on top of [FreeRDP 3](https://github.com/FreeRDP/FreeRDP).

## Why

RDP has been around for more than 25 years and is fully documented, yet Linux still
has no open-source client that is feature-complete and as good as mstsc. The existing
clients either lack true multi-monitor fullscreen on Wayland, render on the CPU, or
support only part of the `.rdp` format. As far as I can tell the reason is mostly
ideological ("Microsoft bad"), not technical. For me it is the number one reason I
can't switch to Linux for good: I remote into Windows servers all day, every day. This
project is my attempt to fix that.
