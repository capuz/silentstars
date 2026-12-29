---
repo: "sufyan-motala/labsky"
name: "labsky"
description: "Your homelab as a living galaxy, in 3D or a top-down 2D map: a self-hosted, read-only three.js dashboard for wall screens and kiosks. Docker, Prometheus, Unraid."
readmeQualityOk: true
url: "https://github.com/sufyan-motala/labsky"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["dashboard", "docker", "homelab", "kiosk", "monitoring", "prometheus", "self-hosted", "threejs", "3d-visualization", "unraid"]
stars: 15
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-12-12T23:49:08Z"
lastCommitAt: "2026-12-29T17:50:53Z"
lastReleaseAt: "2026-12-19T22:44:51Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 43
maintainers: ["sufyan-motala", "jarvis"]
openGraphImageUrl: "https://opengraph.githubassets.com/c557b83c703063cc9440b9036697d825782100239b4e0bdd88fae1e3b9555fd9/sufyan-motala/labsky"
---

# labsky

Your homelab as a living galaxy, made for a wall screen.

labsky is a small self-hosted dashboard that draws your lab as a 3D universe: hosts are galaxies, containers and
VMs are planets and moons, drives are asteroid belts, and network traffic flows in from a sun at the centre. A
scrolling terminal along the edge shows what is happening right now. It is meant for a kiosk or spare monitor that
people walk past, and it also works in a normal desktop browser.

- **Read-only.** labsky only looks. It has no buttons that change anything, and never will.
- **Zero config to start.** Point it at a Docker host (or nothing at all, with `DEMO=1`) and it already looks full.
- **Gets richer the more you feed it.** Each extra source adds bodies, metrics and events to the same sky.
- **3D or 2D.** Add `?view=2d` for a fixed top-down map of the same sky.
- **Light.** One small Node process; the page runs at 60 fps on a 2015-era Pentium kiosk with Intel graphics.

### 2D view (`?view=2d`)

## Quick start

Try it with a synthetic lab:

```sh
docker run --rm -e DEMO=1 -p 8080:8080 ghcr.io/sufyan-motala/labsky:latest
```

Then open `http://localhost:8080`.
