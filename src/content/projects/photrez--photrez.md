---
repo: "photrez/photrez"
name: "photrez"
description: "A fast, lightweight image editor for everyday work."
readmeQualityOk: true
url: "https://github.com/photrez/photrez"
homepage: "https://photrez.github.io/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["desktop-app", "image-editor", "rust", "graphics-editor", "open-source", "photo-editor", "print"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-23T05:22:27Z"
lastCommitAt: "2026-12-10T15:52:36Z"
lastReleaseAt: "2026-08-06T11:33:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 58
maintainers: ["rahmanqolbi", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e101198a0bb6012506609800fbea773ece0482a3735560df87091619c2c8f5d/photrez/photrez"
---

Raster layers, selections, transforms, text, shapes, print and export in one Rust application.<br>
  No embedded browser, no account, no telemetry.

## What this is

Photrez is a local-first image editor written in Rust. GPUI draws the window, menus, canvas and panels. The `photrez-core` engine owns the document, pixels and history. The two parts share one process, so the UI projects core state and never becomes a second document authority.

It opens layered `.ptz` projects and common raster images, then exports flat PNG, JPEG or WebP files. The current native app is in alpha. The release page still lists the archived predecessor, so read the install note before you download.

## Features

## Screenshots

The screenshots come from the native GPUI build, not from the archived predecessor.

## Install

Portable archives are published from the [releases page](https://github.com/photrez/photrez/releases):

- **Windows 10/11 (64-bit):** `Photrez-v<version>-windows-x64.zip`, then run `photrez.exe`.
- **macOS 12+ (Apple silicon):** `Photrez-v<version>-macos-arm64.tar.gz`, then run `photrez`.
- **Linux (X11 or Wayland, x64):** `Photrez-v<version>-linux-x64.tar.gz`, then run `photrez`.
