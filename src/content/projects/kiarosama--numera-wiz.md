---
repo: "KiaroSama/Numera-Wiz"
name: "Numera-Wiz"
description: "Pure Rust and FFmpeg 9.1 GPU-accelerated media studio, timeline editor, stream cleaner, CLI, Web WASM, and MCP server"
readmeQualityOk: true
url: "https://github.com/KiaroSama/Numera-Wiz"
homepage: "https://github.com/KiaroSama/Numera-Wiz"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["cli", "ffmpeg", "linux", "mcp", "media-editor", "rust", "video-editor", "windows", "cross-platform", "egui"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-22T23:14:34Z"
lastCommitAt: "2026-12-29T22:53:54Z"
lastReleaseAt: "2026-12-29T01:55:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 55
maintainers: ["KiaroSama", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/88421326efd6a143889c30bac41dd95514a319e0a7ea9b8c692284267106bc50/KiaroSama/Numera-Wiz"
---

# Numera Wiz

**Pure Rust and FFmpeg media editor and utility suite for desktop, browser, CLI, and MCP.**

Numera Wiz edits timelines, inspects streams, cleans tracks, and runs FFmpeg jobs from two synchronized local Rust binaries: **`Numera Wiz`** (`Numera Wiz.exe` on Windows) for the Desktop GUI, embedded offline Web WASM UI, CLI, and MCP, and **`Numera-Wiz-cli`** (`Numera-Wiz-cli.exe` on Windows) as the dedicated headless CLI and MCP bridge. Desktop GUI, Web WASM, `Numera-Wiz-cli`, and MCP (`stdio` and loopback HTTP on port `1578`) stay at 100% parity through one shared command registry ([ADR-0001](https://github.com/KiaroSama/Numera-Wiz/blob/HEAD/docs/adr/0001-surface-parity-gui-web-cli-mcp.md)). No Python, Node.js, or PowerShell runtime is needed to run the app.

Read the complete step-by-step guide in [docs/TUTORIAL.md](https://github.com/KiaroSama/Numera-Wiz/blob/HEAD/docs/TUTORIAL.md).
