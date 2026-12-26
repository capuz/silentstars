---
repo: "fcarvajalbrown/Tickora"
name: "Tickora"
description: "Rust game engine for first-person 3D horror, for people and coding agents: deterministic replay, scenario tests, headless screenshots, built-in MCP server."
readmeQualityOk: true
url: "https://github.com/fcarvajalbrown/Tickora"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["amnesia", "coding-agents", "deterministic-simulation", "ecs", "game-engine", "gamedev", "hpl3", "mcp-server", "model-context-protocol", "rust"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-27T15:07:52Z"
lastCommitAt: "2026-12-26T10:05:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 50
maintainers: ["fcarvajalbrown"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf0e37af7e7e59788afd5d6e0df42b33fdb0745491a53cafb58278cdb00f5603/fcarvajalbrown/Tickora"
---

Tickora is a game engine in Rust for first-person 3D horror, in the style of Amnesia and SOMA. You make the game, play it and judge whether it is any good. A coding agent can work beside you: it plays through a built-in MCP server, looks at a frame, reads a description of the sound and saves the run as a test. You can also use Tickora without one.

A visual editor comes with it. Open a project, place objects in the 3D view and change their settings. `cargo run --release -p tickora-editor -- FOLDER` starts it. A game you make with Tickora has an editor of its own that also plays it: run `cargo editor` in the game's folder and press Play.

| | |
| --- | --- |
|  |  |
|  |  |

These are frames from the coal mine demo, rendered by the engine without opening a window.

## Quick start

You need [Rust](https://rustup.rs) 1.96 or newer. On Windows that includes the Visual Studio C++ Build Tools. The first build compiles the renderer and takes some minutes.

```
git clone https://github.com/fcarvajalbrown/Tickora
cd Tickora
```

Play the coal mine:

```
cargo run --release -p coal-mine
```

Make a game of your own, in a new folder beside the engine:
