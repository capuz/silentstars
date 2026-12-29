---
repo: "mmartinez/shotcraft"
name: "shotcraft"
description: "Capture, annotate, redact and share screenshots. A cross-platform screenshot tool in pure Rust with a native egui UI for Linux, Windows and macOS."
readmeQualityOk: true
url: "https://github.com/mmartinez/shotcraft"
homepage: "https://github.com/mmartinez/shotcraft/releases/latest"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["annotation", "cross-platform", "desktop-app", "egui", "linux", "macos", "ocr", "redaction", "rust", "screen-capture"]
stars: 9
forks: 3
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-10-16T20:25:52Z"
lastCommitAt: "2026-12-29T17:40:02Z"
lastReleaseAt: "2026-10-17T18:03:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 58
undervaluedScore: 37
maintainers: ["mmartinez", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1422640009/b2d771d1-bb1c-4514-9a23-4cbb747dfb1f"
---

# ShotCraft

A cross-platform (Linux, Windows, macOS) screenshot tool in pure Rust.
The UI is egui/eframe; there is no webview.

## Features

| Feature | ShotCraft |
|---|---|
| One shortcut, every capture mode (All-In-One) | `all-in-one`: area, fullscreen, window, scrolling, timer and OCR from one bar, with resize handles, typed size and locked aspect ratio |
| Area, previous area, fullscreen, window capture | `capture-area`, `capture-previous-area`, `capture-fullscreen`, `capture-window` over a frozen screen, with crosshair and magnifier; windows can get a shadow or a background |
| Self-timer | `self-timer`: select, then a countdown beside the region |
| Annotate, redact and polish | Editor with arrow (4 styles, curved), rectangle, filled rectangle, ellipse, line, pen with smoothing, highlighter, text (7 styles), counter, spotlight, blur, pixelate and solid redaction, crop with aspect ratios, image drop-in, colour palette and picker |
| Background tool | Gradients, solid, image and blurred fills, padding, corner radius, shadow, aspect ratio, alignment, auto-balance, saved presets |
| Editable project files | `.shotcraft` (JSON with the base image and every annotation) |
