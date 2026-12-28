---
repo: "NeoTech/Camcraft"
name: "Camcraft"
description: "A clean room implementation of a CAM package."
readmeQualityOk: true
url: "https://github.com/NeoTech/Camcraft"
homepage: "https://neotech.github.io/Camcraft/"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 202
forks: 71
openIssues: 1114
closedIssues: 3747
watchers: 4
contributors: 46
recentReleases: 10
createdAt: "2026-10-24T08:24:29Z"
lastCommitAt: "2026-12-28T07:59:36Z"
lastReleaseAt: "2026-11-11T08:53:19Z"
status: "thriving"
tags: ["funded", "release_machine"]
healthScore: 95
undervaluedScore: 35
maintainers: ["NeoTech", "mkinney", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0639c7756fc6bb65dd5eb55e4ef106ce7a55065cdb8fd8aede4c24501270f01/NeoTech/Camcraft"
fundingLinks: ["KO_FI:https://ko-fi.com/camcraft"]
---

# CamCraft

A CAM system that turns 3D models into NC programs (G-code) for CNC milling
machines and lathes. Written in Rust on a Flecs ECS core with an egui
interface.

**Website: [camcraft.cc](https://www.camcraft.cc/)** ·
**Video tutorials: [CamCraft Tutorials on YouTube](https://www.youtube.com/@CamCraftTutorials/)**

CamCraft is a clean-room implementation of HSMWorks' user-visible behavior:
its operation types, parameters and workflow, specced from published
documentation and general machining knowledge. "HSMWorks" is a trademark of
Autodesk; this project is independent and unaffiliated. No HSMWorks code,
text, assets or post processors were used.

> **Status: pre-1.0, for testing.** Every toolpath is verified against the
> part, the stock and the fixtures before it can be posted, and anything that
> cannot be proven safe is refused by name. Still, check every program in
> your machine's own simulation and dry-run it before cutting metal.
