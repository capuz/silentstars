---
repo: "EL4CTEO/rust-blender-mcp"
name: "rust-blender-mcp"
description: "Blender MCP, in Rust. 20x faster tool calls."
readmeQualityOk: true
url: "https://github.com/EL4CTEO/rust-blender-mcp"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["3d", "3d-modeling", "ai-agents", "blender", "blender-addon", "claude", "claude-code", "gamedev", "llm", "mcp"]
stars: 479
forks: 30
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 3
recentReleases: 4
createdAt: "2026-12-03T19:33:16Z"
lastCommitAt: "2026-12-07T14:01:38Z"
lastReleaseAt: "2026-12-05T22:48:23Z"
status: "newborn"
tags: ["funded"]
healthScore: 90
undervaluedScore: 25
maintainers: ["sbrusse-git", "EL4CTEO"]
openGraphImageUrl: "https://opengraph.githubassets.com/8bf1ae574dba9907a1d230344bdbb21690345c1eb7d0e250ecd024046068c4b8/EL4CTEO/rust-blender-mcp"
fundingLinks: ["GITHUB:https://github.com/EL4CTEO"]
---

- **26 typed tools** for modelling, materials, UVs, baking, animation, rendering and export, so the model rarely has to write Python.
- **Every change is a transaction**: one undo step, a diff of the scene in the reply, and a rollback if it fails.
- **It can see**: one image with labelled angles, the camera, the viewport, wireframe, clay, face orientation, material or UV diagnostics, a zoomed crop, a texture, or a difference between two images.
- **Safe by default**: Python runs under a guarded policy, or not at all with `--exec off`.
- Windows, Linux and macOS. Blender 4.2 or newer.

## Speed

Measured against [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) 2.4.1 with both servers on the same Blender 5.3 (Windows 11). Reproduce it with [`docs/bench.mjs`](https://github.com/EL4CTEO/rust-blender-mcp/blob/HEAD/docs/bench.mjs).

## Install

Rust Blender MCP works best with the latest stable Blender release.

```sh
npm install -g @el4cteo/rust-blender-mcp   # or: cargo install rust-blender-mcp
rust-blender-mcp install                   # adds the extension to Blender
claude mcp add --scope user blender -- rust-blender-mcp
```
