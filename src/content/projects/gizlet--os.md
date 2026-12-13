---
repo: "gizlet/os"
name: "os"
description: "Linux base system and SD card images for Gizlet devices"
readmeQualityOk: true
url: "https://github.com/gizlet/os"
homepage: "https://gizlet.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
topics: ["gaming", "handheld", "rust"]
stars: 109
forks: 4
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-21T11:59:00Z"
lastCommitAt: "2026-12-13T18:12:01Z"
lastReleaseAt: "2026-11-29T19:27:04Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 34
maintainers: ["idy"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3d7a6916d90f2f9a33f4464a1f83cb5c6e6e687a8d9a3da12acbdc5fc9acca9/gizlet/os"
---

# Gizlet OS

[简体中文](https://github.com/gizlet/os/blob/HEAD/README.zh-CN.md) · [Install Gizlet OS](https://gizlet.io/install) · [Browse Store](https://gizlet.io/explore) · [Build a Gizlet](https://gizlet.io/create)

**TL;DR** — Gizlet OS turns budget RK3326 handhelds (R36S, R36MAX2, G80C, R36S V20) into pocket Linux computers with a 60 FPS gamepad-first Launcher, an open Store, signed OTA updates, and a clean three-layer architecture (**`rootfs`** → **`runtime`** → **`game / app` & `service`**).

---

## Screenshots

---

## Architecture: Three Layers

Gizlet OS splits the system into **three decoupled layers** so hardware updates never break software, shared engines are never duplicated across packages, and user data always survives updates:
