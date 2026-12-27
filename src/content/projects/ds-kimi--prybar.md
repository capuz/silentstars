---
repo: "ds-kimi/prybar"
name: "prybar"
description: "Rust toolkit for Source engine modding"
readmeQualityOk: true
url: "https://github.com/ds-kimi/prybar"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["decompiler", "garrysmod", "gma", "mcp", "mdl", "rust", "source-engine", "steam-workshop", "tf2", "vpk"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-11-22T16:09:53Z"
lastCommitAt: "2026-12-27T12:42:37Z"
lastReleaseAt: "2026-12-08T15:04:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 54
maintainers: ["ds-kimi"]
openGraphImageUrl: "https://opengraph.githubassets.com/0caf511b72ff07e891631cd69a75d9e8ff885a49c68f0d83a0aeb2b6df3ed0c2/ds-kimi/prybar"
---

Prybar is a from-scratch Rust toolkit for Source engine modding. It is a desktop app, a CLI (`prybar`) and an MCP server (`prybar-mcp`) over one core, so a person, Claude, Codex, Cursor or a script can do the same things.

**What it does**

- **Models:** inspect, decompile (MDL 04 to 53 to QC, SMD, VTA, VRD), compile with `studiomdl`, view in `hlmv`, export to glTF (.glb) with skeleton, skins, animations and flexes, render to PNG without a GPU, import a model edited in Blender (glTF or .blend) back to QC/SMD/VMT and compile it. Agents can drive Blender through a Blender MCP server and prybar for the rest.
- **Textures and skins:** VTF to PNG and image to VTF, a skin work folder you edit in any image app, build the result into VTF and VMT files, live 3D preview in the app.
- **Packages:** list, unpack and pack VPK and GMA (APK and HFS read), `deps` lists every file a model needs, `bundle` copies or packs them.
- **Workshop:** publish and update Steam Workshop items, your items and stats, BBCode and preview checks, download items and whole collections into a folder.

---
