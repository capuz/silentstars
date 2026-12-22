---
repo: "Babadzaki4an/Godot-PCK-Compressor"
name: "Godot-PCK-Compressor"
description: "One-click solution to shrink Godot PCK and WASM files and auto-convert them to .js/.html for faster browser loading."
readmeQualityOk: true
url: "https://github.com/Babadzaki4an/Godot-PCK-Compressor"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [40, 27]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-09-23T08:34:46Z"
lastCommitAt: "2026-12-19T20:31:24Z"
lastReleaseAt: "2026-06-27T17:45:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 45
maintainers: ["Babadzaki4an"]
openGraphImageUrl: "https://opengraph.githubassets.com/e45644e53ab359fcb5fb1504b02bebd8f7c4b70edd7995e3578cd28f44f5d5a3/Babadzaki4an/Godot-PCK-Compressor"
---

# Godot PCK Compressor

A desktop app for compressing Godot web builds: shrinks `.pck` and `.wasm` files and automatically patches the engine loader so the game can decompress them in the browser.

> The `web` branch — FastAPI + pywebview UI (a native window with a web UI inside).

## Features

- **Gzip compression** (levels 0–9) — decompression in the browser via [pako](https://github.com/nodeca/pako).
- **Brotli compression** (levels 0–11) — decompression via the built-in `brotli_inflate.min.js` decoder.
- **ZStandard compression** (levels 1–22) — decompression via the built-in `zstd_inflate.min.js` decoder.
- Separate compression levels for `.wasm` and `.pck`.
- **JS patching**: the build's main JS file is modified so compressed `.wasm`/`.pck` files are decompressed when the game loads.
- A decoder (`pako_inflate.min.js` / `brotli_inflate.min.js` / `zstd_inflate.min.js`) is copied into the build folder and included via a `<script>` tag in the `.html` before the main script.
- **Backups**: `.pck.backup`, `.wasm.backup`, `.js.backup` copies are created before compression (optional).
- **ZIP packaging** with exclusion of unneeded files (`.backup`, `.import`, `.png`, etc.).
