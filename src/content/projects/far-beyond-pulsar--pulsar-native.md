---
repo: "Far-Beyond-Pulsar/Pulsar-Native"
name: "Pulsar-Native"
description: "The next-generation game engine that you deserve implemented in rust https://pulsarnative.com/ Developer_Blogs: https://pulsarnative.com/blog/ Research: https://pulsarnative.com/Research/ UI-Framework: https://pulsarnative.com/UI/ Discord_Server: https://discord.gg/BXyZDMeUJc Formerly_Twitter: https://x.com/PulsarEngineRS"
readmeQualityOk: true
url: "https://github.com/Far-Beyond-Pulsar/Pulsar-Native"
homepage: "https://pulsarnative.com/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["game-engine", "gpui", "rust", "engine", "game"]
stars: 464
forks: 47
openIssues: 53
closedIssues: 1923
watchers: 1
contributors: 63
recentReleases: 0
createdAt: "2025-09-15T16:53:02Z"
lastCommitAt: "2026-12-28T07:24:38Z"
lastReleaseAt: "2025-10-02T06:51:12Z"
status: "thriving"
tags: ["needs_contributors", "funded"]
healthScore: 99
undervaluedScore: 38
maintainers: ["HeadClot", "claude", "tristanpoland"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1057387662/c0982fe2-27c8-4cc6-bf6d-1e47515ba890"
fundingLinks: ["GITHUB:https://github.com/tristanpoland"]
discussionCount: 7
---

Focused on scalability, modularity, and modern systems design.

> **Warning**
>
> **Pulsar is in early development.** The engine is experimental, interfaces may change, and it is not yet recommended for production games.

## Overview

Pulsar is a **Rust-first game engine**. The editor is the program that runs the game while you make it, and a finished game is its own program with only the parts it uses.

### Key Features

- **One world for everything:** The editor, the renderer, scripts and physics read and write the same typed components.
- **Everything is a plugin:** Meshes, lights, sky, terrain, physics, audio, NPCs and more. A project turns on the ones it needs.
- **Three ways to write a game:** Blueprints, TypeScript and Rust, side by side in one project.
- **Voxel worlds:** Whole planets, moons and asteroid fields that you can dig and build on.
- **Multiplayer:** Games with a server that decides, and several people editing one project together.
- **[Helio](https://github.com/Far-Beyond-Pulsar/Helio) renderer:** A GPU-driven renderer that costs what changed or what is visible, not everything that exists.
