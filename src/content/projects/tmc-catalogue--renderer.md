---
repo: "tmc-catalogue/renderer"
name: "renderer"
description: "Fast WebGL2 Minecraft schematic viewer, GPU vertex-pulling record renderer"
readmeQualityOk: true
url: "https://github.com/tmc-catalogue/renderer"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-10-21T14:25:30Z"
lastCommitAt: "2026-12-21T19:49:12Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 47
maintainers: ["worldInColors", "xTektonic", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/e43583b52824a3fc476098bc6feb0df96c8b590cc02107c5175ccdf353a20381/tmc-catalogue/renderer"
---

# Schematic Renderer

TMC Catalogue's browser-based 3D viewer and rendering library for Minecraft schematics. Open Litematica (`.litematic`), Sponge schematic (`.schem`), and Java structure (`.nbt`) files to inspect blocks, view individual layers, and take screenshots.

## Static entities

The viewer loads entities automatically. It shows mobs, boats, minecarts, passengers, armor stands, item frames, paintings, dropped items, projectiles, and block, item, and text displays. Layer views include entities whose saved positions fall inside the selected range.

Models stay in a static pose. Items use flat inventory sprites. Some newer mobs use similar models or simplified geometry, and equipment, passenger placement, and text formatting are approximate. The viewer skips unsupported IDs and does not simulate AI, movement, or particles.

## Run the viewer locally

```sh
git clone https://github.com/tmc-catalogue/renderer.git
cd renderer
bun install
bun run start
```

Open [the local viewer](http://localhost:4000/viewer.html) and drop a schematic file onto the page. You can also paste a schematic URL into the viewer.
