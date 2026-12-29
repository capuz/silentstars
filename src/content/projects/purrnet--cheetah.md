---
repo: "PurrNet/Cheetah"
name: "Cheetah"
description: "An ECS based, deterministic, CSP system that is compiled from C code."
readmeQualityOk: true
url: "https://github.com/PurrNet/Cheetah"
homepage: "https://purrnet.dev/docs/cheetah"
language: "C"
languages: ["C", "C#"]
languagePcts: [46, 25]
stars: 113
forks: 6
openIssues: 54
closedIssues: 75
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-12-25T16:39:15Z"
lastCommitAt: "2026-12-29T17:53:02Z"
lastReleaseAt: "2026-12-25T17:19:32Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 92
undervaluedScore: 35
maintainers: ["celojevic", "BlenMiner", "cooper-ross"]
openGraphImageUrl: "https://opengraph.githubassets.com/45dc9077446fd10cafc6f33e2ed5d5a65faea965e0a11ef988a1fb0b35f874c0/PurrNet/Cheetah"
---

# PurrNet Cheetah

A deterministic multiplayer simulation that lives beside a game engine instead of inside it: an ECS with server authority, prediction and rollback, written in the engine's own language and compiled to native code and WebAssembly.

You write your game's simulation in C#, GDScript, TypeScript or Unreal's C++ and Blueprints. Cheetah compiles it, runs it on many threads with bit-identical results on every machine, and keeps every player's match the same. Your engine still draws, plays sound and authors content.

## Install with a coding agent

An agent can't click through an editor, so each engine has steps made of file edits and commands. Read the engine's page
before installing:

- `https://purrnet.dev/api/mcp?engine=unity`
- `https://purrnet.dev/api/mcp?engine=godot`
- `https://purrnet.dev/api/mcp?engine=godot-csharp`
- `https://purrnet.dev/api/mcp?engine=three-js`
- `https://purrnet.dev/api/mcp?engine=unreal`

It needs no account. The address is also an [MCP server](https://purrnet.dev/docs/services/ai-assistants), for searching the docs.
