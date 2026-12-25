---
repo: "marmikshah/atelier"
name: "atelier"
description: "Offline pixel art editor for game developers and AI agents. Animate sprites and pack texture atlases for Godot, Unity and Bevy with a Rust CLI and MCP server."
readmeQualityOk: true
url: "https://github.com/marmikshah/atelier"
homepage: "https://marmikshah.github.io/atelier/"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
topics: ["claude", "codex", "gamedev", "pixelart", "ai", "antigravity", "ai-agents", "aseprite", "bevy", "cli"]
stars: 116
forks: 5
openIssues: 0
closedIssues: 42
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-06-07T04:00:10Z"
lastCommitAt: "2026-12-25T02:57:06Z"
lastReleaseAt: "2026-12-17T14:46:26Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 97
undervaluedScore: 40
maintainers: ["marmikshah", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/07500602358a422627eebb31791f8e57190a53f9e7a944ffba5cc6319754858c/marmikshah/atelier"
discussionCount: 0
---

Draw sprites and animated scenes from your terminal or with a coding agent.<br>
  Commit a plain-text recipe to Git and replay it offline, layer by layer.

  · <a href="#install">Install</a>
  · <a href="docs/getting-started.md">First sprite</a>
  · <a href="https://marmikshah.github.io/atelier/gallery.html">Gallery</a>

## Make it yours

Pick a sprite to open **Remix**. Change its palette, hide a layer or adjust the timing. Download the GIF and its editable recipe straight from your browser.

## Install

**macOS and Linux** · Intel or ARM64

```sh
curl -fsSL https://github.com/marmikshah/atelier/releases/latest/download/install.sh | sh
```

**Windows x64** · PowerShell

```powershell
irm https://github.com/marmikshah/atelier/releases/latest/download/install.ps1 | iex
```

The installer checks the archive, updates your PATH and connects detected agents. Set `ATELIER_NO_MODIFY_PATH=1` or `ATELIER_NO_CONNECT=1` to skip either step. [Manual downloads](https://github.com/marmikshah/atelier/releases/latest) · [Docker](https://github.com/marmikshah/atelier/blob/HEAD/docs/running.md#container-image) · [Uninstall](https://github.com/marmikshah/atelier/blob/HEAD/docs/running.md#uninstall)
