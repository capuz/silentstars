---
repo: "theromis/Froxel"
name: "Froxel"
description: "Voxel editor in Rust with a GPU path tracer, glTF export with bones, Rhai scripting, and an MCP server for AI agents. Opens MagicaVoxel .vox."
readmeQualityOk: true
url: "https://github.com/theromis/Froxel"
homepage: "https://github.com/theromis/Froxel/releases/latest"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["3d-modeling", "ai-agents", "egui", "gltf", "magicavoxel", "mcp", "model-context-protocol", "path-tracing", "pixel-art", "rhai"]
stars: 19
forks: 1
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 8
createdAt: "2026-10-24T21:47:34Z"
lastCommitAt: "2026-12-12T18:45:33Z"
lastReleaseAt: "2026-12-10T06:39:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 41
maintainers: ["theromis", "github-actions[bot]", "DommileG"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1432621493/25fcca01-4a20-49af-8526-a49ebf7a6ffa"
---

A voxel editor with a path tracer and an MCP server, written in Rust.<br>
macOS, Windows, Linux, FreeBSD, Android, and iOS.

Froxel opens and saves MagicaVoxel `.vox` files, edits them with brushes, shapes,
and selections, path-traces them on the GPU, and exports glTF with bones and
animation clips. An AI agent can drive all of it through the built-in
[Model Context Protocol](https://modelcontextprotocol.io) server.

## Features

- **`.vox` in and out.** Keeps groups, layers, hidden objects, animation frames,
  and materials (`_diffuse`, `_metal`, `_glass`, `_emit`). Files saved by Froxel open
  in MagicaVoxel.
- **Editing.** Brush, line, circle, square, box, face fill, generators, mutators,
  marquee, box select, and flood select. Add, remove, and paint modes. Object mode
  moves, rotates, mirrors, and flips whole objects. Each stroke undoes in one step.
- **Characters.** Bones, rigid binding of objects to bones, poses, and animation
  clips, saved in the `.vox` file and exported to glTF.
- **Render mode.** A path tracer with sky, sun, metal, glass, and emission. It
  accumulates on the GPU through wgpu (Metal, Vulkan, DX12) and falls back to the
  CPU. Denoising is built in.
