---
repo: "SamG-Coder/iso-rpg-engine"
name: "iso-rpg-engine"
description: "A small WebGPU engine for realistic isometric scenes, path traced in real time"
readmeQualityOk: true
url: "https://github.com/SamG-Coder/iso-rpg-engine"
language: "JavaScript"
languages: ["JavaScript", "WGSL", "Python"]
languagePcts: [40, 30, 29]
topics: ["game-engine", "isometric", "path-tracing", "rendering", "webgpu", "wgsl"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-16T13:07:25Z"
lastCommitAt: "2026-12-16T14:45:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 16
maintainers: ["SamG-Coder"]
openGraphImageUrl: "https://opengraph.githubassets.com/a54690fb5cf5299707613be066d9e205efdaaa20336713cbe1ceeab672caa1ce/SamG-Coder/iso-rpg-engine"
---

# Isometric RPG engine

A small WebGPU engine for realistic isometric scenes, path traced in real time in the browser. Trees come from [TreeGen](https://github.com/SamG-Coder/ProcThreeTree) at its highest detail. The engine itself has no runtime dependencies.

**[Play it in your browser](https://samg-coder.github.io/iso-rpg-engine/)**. It needs WebGPU.

## Run it

It needs Node 20.19 or newer, a browser with WebGPU, and TreeGen checked out next to this folder under the name `TreeGen`:

```sh
git clone https://github.com/SamG-Coder/ProcThreeTree.git TreeGen
git clone https://github.com/SamG-Coder/iso-rpg-engine.git
cd iso-rpg-engine
npm install
npm run dev
```

Open http://localhost:5180.
