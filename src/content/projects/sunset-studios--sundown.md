---
repo: "Sunset-Studios/Sundown"
name: "Sundown"
description: "WebGPU game engine for fun and games."
readmeQualityOk: true
url: "https://github.com/Sunset-Studios/Sundown"
language: "JavaScript"
languages: ["JavaScript", "WGSL"]
languagePcts: [73, 27]
topics: ["3d-graphics", "game", "game-development", "game-engine", "rendering-engine", "simulation", "webgpu"]
stars: 124
forks: 2
openIssues: 0
closedIssues: 1
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2024-06-22T20:59:54Z"
lastCommitAt: "2026-12-22T20:20:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 45
maintainers: ["gitbetter"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f086875d56ef03fc9d8c9636e235ae494645f75b2ecd0c5b8ccb5e236df53b9/Sunset-Studios/Sundown"
---

# Sundown Engine 🕹️

An extensible WebGPU game and simulation engine for fun, games, and research.

## Quick start

Install a current LTS release of [Node.js](https://nodejs.org/) with npm and use a
machine with hardware WebGPU support. Run all commands from the repository root.

```sh
git clone https://github.com/Sunset-Studio/Sundown.git
cd Sundown
npm install
```

### Start your own application

```sh
npm run app:init -- --name my-game && cd ../my-game
npm run dev
```

Setup creates `app/app.js`, a lit cube and sky
in `app/main_scene.js`, a smoke catalog in `app/smoke.config.js`, and an
`assets/app/` directory for your assets. It switches `index.html` from the sample
app to your starter and adds `npm run smoke:app`.
`--name` sets the engine project name and renames the repository folder in place
(default: `my-app`). Start the name with a lowercase letter and use only lowercase
letters, digits, and hyphens. Use `--dir_name MyGame` to choose a different folder
name, or `--dir_name Sundown` to keep the original clone name.
The `cd` runs in your shell after setup succeeds. If you override the folder
name, use the matching `cd` command printed by setup.
