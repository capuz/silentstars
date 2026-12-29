---
repo: "swayward-wm/swayward"
name: "swayward"
description: "An i3/sway-compatible tiling Wayland compositor, built in Rust on Smithay"
readmeQualityOk: true
url: "https://github.com/swayward-wm/swayward"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
stars: 7
forks: 1
openIssues: 0
closedIssues: 12
watchers: 0
contributors: 181
recentReleases: 5
createdAt: "2026-09-12T10:29:07Z"
lastCommitAt: "2026-12-29T13:51:07Z"
lastReleaseAt: "2026-12-28T12:43:52Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 63
maintainers: ["YaLTeR", "HigherOrderLogic", "faetalize"]
openGraphImageUrl: "https://opengraph.githubassets.com/73c150cdeddeeddd4822face11f46ff88c2eee48db794b1f0e8a6fd0b38b3996/swayward-wm/swayward"
---

# swayward

An i3/sway-compatible tiling Wayland compositor, built in Rust on Smithay.

swayward is a fork of [niri](https://github.com/YaLTeR/niri) that keeps niri's
rendering, backend, protocol, and portal code, and replaces the scrollable
strip with i3's nested container tree: splits inside splits, tabbed and stacked
containers, marks, criteria, the scratchpad, and sway's IPC protocol on
`SWAYSOCK`.

Waybar's sway modules, `swaymsg`, i3ipc-python, autotiling, Quickshell's I3
model, and DankMaterialShell work unmodified for the surfaces tested in the
[client coverage matrix](https://github.com/swayward-wm/swayward/blob/HEAD/docs/SWAY_IPC_ECOSYSTEM.md).

Status: beta. Daily-driven on Fedora 45 (single-monitor with Waybar and kanshi,
and dual-monitor with DankMaterialShell and Noctalia 5), and on a multi-monitor
setup by a contributor. It is a compositor, so a crash takes your session.
