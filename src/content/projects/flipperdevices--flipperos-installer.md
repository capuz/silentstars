---
repo: "flipperdevices/flipperos-installer"
name: "flipperos-installer"
description: "Small Rust program designed to run from a Linux initramfs and install a complete Flipper OS"
readmeQualityOk: true
url: "https://github.com/flipperdevices/flipperos-installer"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 8
forks: 1
openIssues: 2
closedIssues: 1
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-07-16T21:00:50Z"
lastCommitAt: "2026-12-18T15:04:19Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 35
maintainers: ["alchark"]
openGraphImageUrl: "https://opengraph.githubassets.com/0868cae14f5b776562fe94b931f2ac6683ec5901d4da79bd0e2d9ed19bd8fbeb/flipperdevices/flipperos-installer"
---

# flipperos-installer

A small installer for Rockchip **RK3576** boards (the **Flipper One** and other
RK3576 boards used for testing), designed to run from a Linux **initramfs** for
on-device installs.

It can:

- **Discover the running board** from the device tree (`/proc/device-tree`).
- **Enumerate local storage** the RK3576 boot ROM can boot from (UFS, eMMC, SD)
  via sysfs.
- **Check a UFS target's logical units** against the Flipper provisioning scheme
  and offer to **reprovision** it — writing the Configuration Descriptor over the
  kernel's UFS BSG endpoint.
- **Browse update bundles** published per channel (`release`,
  `release-candidate`, `nightly`, and `dev` builds of per-developer topic
  branches), and verify each artifact against the SHA-256 digests in the bundle's
  manifest.
- **Query the image server** for available U-Boot images and exported profile
  snapshots for the board (the *custom development build* flow).
- **Mount removable storage** (SD / USB) read-only and search it for update
  bundles, offline U-Boot images and profile snapshots.
- Present a **TUI** (Cursive + Crossterm) for serial-console operation.
