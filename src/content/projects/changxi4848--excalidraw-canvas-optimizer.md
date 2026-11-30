---
repo: "changxi4848/excalidraw-canvas-optimizer"
name: "excalidraw-canvas-optimizer"
description: "Companion optimizer plugin for Excalidraw: navigation minimap + smooth zoom and pan; personally developed and maintained, for learning and reference only | Companion optimizer for Excalidraw"
originalDescription: "Excalidraw 配套优化插件：导航小地图 + 顺滑缩放拖动；个人开发维护，仅供学习参考 | Companion optimizer for Excalidraw"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/changxi4848/excalidraw-canvas-optimizer"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
topics: ["canvas", "excalidraw", "javascript", "minimap", "obsidian", "obsidian-plugin", "performance", "windows"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-13T10:25:24Z"
lastCommitAt: "2026-11-30T15:09:37Z"
lastReleaseAt: "2026-11-30T15:21:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 48
maintainers: ["changxi4848"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9554ae7cf573fd2b1a2ebbf92e80fe2329b745b5e0c6cd97a3d63d8343d52ab/changxi4848/excalidraw-canvas-optimizer"
---

# Excali Canvas Optimizer

**Excali Canvas Optimizer (Excali Canvas Optimization)** — a companion plugin for [Obsidian](https://obsidian.md) + [Excalidraw](https://github.com/zsviczian/obsidian-excalidraw-plugin).

> Requires [obsidian-excalidraw-plugin](https://github.com/zsviczian/obsidian-excalidraw-plugin) to be installed and enabled.

---

## What problem it solves

**English** — Excalidraw is great, but once a page grows to thousands of strokes two things break down: (1) you cannot tell where you are without zooming out, and the canvas gets blurry and slow when you do; (2) every zoom step or pan re-renders the whole scene, so gestures stutter. This plugin solves both. It never modifies your documents and never touches the undo stack — it only manipulates the view.
