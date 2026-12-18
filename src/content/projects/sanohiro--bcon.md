---
repo: "sanohiro/bcon"
name: "bcon"
description: "GPU-accelerated terminal emulator for Linux console (TTY) — no X11/Wayland required"
readmeQualityOk: true
url: "https://github.com/sanohiro/bcon"
language: "Rust"
languages: ["Rust"]
languagePcts: [70]
topics: ["cli", "console", "drm", "gpu", "japanese-input", "kitty-graphics", "kms", "linux", "rust", "sixel"]
stars: 77
forks: 8
openIssues: 3
closedIssues: 18
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-02-10T11:53:49Z"
lastCommitAt: "2026-12-18T09:58:02Z"
lastReleaseAt: "2026-02-10T23:52:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 42
maintainers: ["sanohiro"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1154445441/7175486d-1ac0-4bf9-ad9c-411f4f0bd7ec"
---

# bcon

GPU-accelerated terminal emulator for Linux console (TTY) — no X11/Wayland required.

**[Quick Start](#quick-start)** · **[Installation](https://github.com/sanohiro/bcon/blob/HEAD/docs/installation.md#supported-systems)** · **[Configuration](https://github.com/sanohiro/bcon/blob/HEAD/docs/configuration.md)** · **[Documentation](#documentation)** · **[Kitty Graphics apps](#kitty-graphics-apps-tested-in-bcon)** · **[Japanese](https://github.com/sanohiro/bcon/blob/HEAD/README.ja.md)**

- **GPU-rendered text** — OpenGL ES via DRM/KMS for sharp, smooth rendering
- **Sixel & Kitty graphics** — display images directly in your terminal
- **Built-in panes & tabs** — no tmux needed, no graphics passthrough issues
- **Japanese input** — use Fcitx5 on the Linux console

[Performance measurements](https://github.com/sanohiro/bcon/blob/HEAD/docs/performance.md) · [Development checklist (Japanese)](https://github.com/sanohiro/bcon/blob/HEAD/docs/roadmap.ja.md)

## Quick Start

After [installation](https://github.com/sanohiro/bcon/blob/HEAD/docs/installation.md#supported-systems), we recommend running bcon **as a regular user (rootless)** on a local Linux text console.

```bash
bcon
```
