---
repo: "guantou-guantou/Minecraft-Command-Simulator"
name: "Minecraft-Command-Simulator"
description: "Offline simulator for Minecraft Bedrock (NetEase) commands and command block chains."
originalDescription: "Offline simulator for Minecraft Bedrock (NetEase) commands and command block chains."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/guantou-guantou/Minecraft-Command-Simulator"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
stars: 13
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-26T02:34:10Z"
lastCommitAt: "2026-11-30T12:17:47Z"
lastReleaseAt: "2026-11-29T05:28:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 60
maintainers: ["guantou-guantou", "Diamond-Minec"]
openGraphImageUrl: "https://opengraph.githubassets.com/17be2f88ee9f0725b5afd6b3f9e6d1c7bc277ad4a9789309aca5d629c6937afd/guantou-guantou/Minecraft-Command-Simulator"
---

# MC Command Simulator

An offline simulator for Minecraft Bedrock Edition (NetEase China version) commands. It uses a TypeScript engine, a React interface, and an Electron desktop shell, so you can write, run, and test commands and command block chains without launching the game.

## Features

- Built-in scripting language (`.mcsim`): declare entities, blocks, and command block chains, and build scenes with syntax such as `fill(...)`, `block(..., nbt=...)`, and `cb(first_tick=...)`
- Editor based on CodeMirror 6: syntax highlighting, completion, hover tooltips, and signature hints
- Command engine: selectors, `execute`, scoreboards, FMBE / Molang, and more
- `test` blocks: write assertions for scripts and run them in batches
- Structure and BDX conversion: import and export `.mcstructure` and BDX files, convert structures to scripts, and convert entities to command block chains
- Particle panel: multiple views shown at once, each view independently controlled, with a maximized grid mode
- Command-line mode: run scripts and tests without opening the interface
