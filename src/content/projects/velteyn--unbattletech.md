---
repo: "velteyn/UnBattletech"
name: "UnBattletech"
description: "BattleTech: The Crescent Hawk's Inception reverse engeneering"
readmeQualityOk: true
url: "https://github.com/velteyn/UnBattletech"
language: "C"
languages: ["C", "C#"]
languagePcts: [65, 26]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-12-23T17:48:38Z"
lastCommitAt: "2026-12-17T05:29:54Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 62
maintainers: ["velteyn"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9ab39467d05228ffa32e2b50ebf9053403e3c21f24e1b0eee5b457a753f51d0/velteyn/UnBattletech"
---

# UnBattletech

Reverse engineering of **BattleTech: The Crescent Hawk's Inception** (1988, MS-DOS; published by
Infocom, engine by **Westwood Associates**) — and an in-progress **Godot 4 / C# recreation** of it.

> **Read this section before trusting anything else in this repo.**
> The project is two efforts with very different maturity, and the word "phase" elsewhere in the
> docs means *code written*, **not** *behaviour proven*.

---

## 1. Two deliverables, built in parallel

This project produces **two artifacts at the same time**, and the second one *poses on* the first:

**(1) The documented reverse engineering.** The `reko/` decompilation, `docs/` specifications, the
Spice86 emulator with BattleTech-specific MCP tools, and the Python tooling. This is the real RE work:
file formats, story text, memory map, and a large part of engine logic are documented and
cross-checked against decompiler output and live emulator traces. It is a deliverable **in its own
right**, and it is also the **specification** for (2).
