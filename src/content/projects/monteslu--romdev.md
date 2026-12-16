---
repo: "monteslu/romdev"
name: "romdev"
description: "suite of tools and mcp server for quickly making retro console roms and romhacks"
readmeQualityOk: true
url: "https://github.com/monteslu/romdev"
language: "JavaScript"
languages: ["JavaScript", "C"]
languagePcts: [52, 35]
topics: ["ai-agents", "claude", "emulator", "game-boy", "gamedev", "homebrew", "libretro", "llm", "mcp", "mcp-server"]
stars: 54
forks: 7
openIssues: 6
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-05-29T15:00:12Z"
lastCommitAt: "2026-12-16T16:24:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 28
maintainers: ["monteslu"]
openGraphImageUrl: "https://opengraph.githubassets.com/43c7e35b60a88d9366e466a0efb17b3cf5c49aeb3d17d8252a267fa43d7c9d80/monteslu/romdev"
---

# romdev

romdev is a tool server that lets a coding agent (or you) build, run, debug, reverse-engineer and recompile retro console games. It covers 19 consoles and computers from the Atari 2600 to the Dreamcast, plus PICO-8 and two native WebAssembly game runtimes. Every compiler, emulator core and analysis engine ships as WebAssembly through npm, so there is nothing else to install.

```
npx romdevtools
```

That starts the server on `http://127.0.0.1:7331`. It works the same on Linux, Windows and macOS (Node 24 or newer). The output is a standard ROM (`.nes`, `.gb`, `.md`, `.sfc`, `.gba`, ...) that runs in other emulators, on flash carts and on real hardware.

Or just tell your coding agent you want to use https://romdev.org. The site has the setup steps for agents at [romdev.org/llms.txt](https://romdev.org/llms.txt).

## What it does

romdev exposes 38 tools over MCP and plain HTTP. Each tool is a verb with an operation axis, such as `memory({op:'search'})` or `disasm({target:'cfg'})`.
