---
repo: "sepahead/crebain"
name: "crebain"
description: "Standalone 3D embodied-agent simulator fusing Gaussian splats, meshes, and aligned camera, audio, and thermal sensor feeds."
readmeQualityOk: true
url: "https://github.com/sepahead/crebain"
homepage: "https://github.com/sepahead/crebain"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [35, 33]
topics: ["computer-vision", "gaussian-splatting", "rust", "sensor-fusion", "tauri", "threejs", "simulation", "uav", "drone-simulation", "robotics"]
stars: 23
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-03-23T02:18:02Z"
lastCommitAt: "2026-12-27T15:39:01Z"
lastReleaseAt: "2026-07-16T16:42:41Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 35
maintainers: ["sepahead"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1189129553/51f38466-ea21-4c4c-8200-2128d1e2f54f"
discussionCount: 0
---

# CREBAIN

**A 3D environment for drone simulation and sensor-fusion research.**

Run simulated drones through city geometry. Inspect camera pixels, microphone pressure, and thermal radiance.
Compare independent branches from the same recorded state.
CREBAIN owns its world, agents, and sensor models. It runs without another ecosystem project.

**Current package: `0.9.0`, research scope.** New native components have separate tested contracts.
Their source gates do not certify an installed desktop, physical fidelity, model accuracy, or a complete NCP v1 release.
The [0.9 release decision](https://github.com/sepahead/crebain/blob/HEAD/docs/NARROWED_GO_0.9.0.md) and its remaining exclusions stay in force.
