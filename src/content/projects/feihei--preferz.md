---
repo: "Feihei/PReferZ"
name: "PReferZ"
description: "A cross-platform lightweight chalkboard for inspiration, easy to use and no dependency"
readmeQualityOk: true
url: "https://github.com/Feihei/PReferZ"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["bulletinboard", "reference-tool", "rust-desktop", "chalkboard", "chalkboard-design", "ai-agent", "mcp-tools"]
stars: 12
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-07-22T09:20:48Z"
lastCommitAt: "2026-12-24T09:53:18Z"
lastReleaseAt: "2026-12-22T06:03:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 43
maintainers: ["Feihei"]
openGraphImageUrl: "https://opengraph.githubassets.com/2fb6ae5d19eb59f5a86b3dde0d8c1463240683ac9e31d70db7dd1d20ad2c1fc8/Feihei/PReferZ"
---

# PReferZ

[中文readme](#chinese)

A minimalist reference image aggregator desktop app written in Rust. Infinite canvas, pan/zoom, image import, Excalidraw-style hand-drawn shapes, freehand ink, text notes, flowcharts, charts, frame slides, undo/redo, and `.prz` project save/load. Also ships a headless CLI (`--headless` / `--exec`) and an MCP server (`--mcp`) so AI agents can drive the canvas.

For design / architecture details (crate layout, data models, phases), see [`.agents/specs/preferz-spec.md`](https://github.com/Feihei/PReferZ/blob/HEAD/.agents/specs/preferz-spec.md). Roadmap & delivery archive: [`.agents/plan.md`](https://github.com/Feihei/PReferZ/blob/HEAD/.agents/plan.md) / [`.agents/CHANGELOG.md`](https://github.com/Feihei/PReferZ/blob/HEAD/.agents/CHANGELOG.md).

---

### Install

The easiest way: grab a prebuilt binary from [GitHub Releases](https://github.com/Feihei/PReferZ/releases) and run it — no dependencies, no install steps. (macOS: the download is `PReferZ.app` inside a tar.gz — double-click to extract; first launch needs a one-time approval via System Settings → Privacy & Security → "Open Anyway", see each release page for details.)
