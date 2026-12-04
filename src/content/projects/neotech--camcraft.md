---
repo: "NeoTech/Camcraft"
name: "Camcraft"
description: "A clean room implementation of a CAM package."
readmeQualityOk: true
url: "https://github.com/NeoTech/Camcraft"
homepage: "https://neotech.github.io/Camcraft/"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
stars: 96
forks: 44
openIssues: 771
closedIssues: 2192
watchers: 3
contributors: 34
recentReleases: 10
createdAt: "2026-10-24T08:24:29Z"
lastCommitAt: "2026-12-04T19:54:49Z"
lastReleaseAt: "2026-11-11T08:53:19Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 94
undervaluedScore: 41
maintainers: ["qsmits", "NeoTech", "mkinney"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b589d389ef434c2c5c396de4d1608a7885bbc6b3afd2f27a075f3e4e952de96/NeoTech/Camcraft"
fundingLinks: ["GITHUB:https://github.com/NeoTech", "CUSTOM:https://buy.stripe.com/8x2dR93Up10S6eP0FO4c800"]
---

# CamCraft

A CAM system that turns 3D models into NC programs (G-code) for CNC milling
machines and lathes. Written in Rust on a Flecs ECS core with an egui
interface.

CamCraft is a clean-room implementation of HSMWorks' user-visible behavior:
its operation types, parameters and workflow, specced from published
documentation and general machining knowledge. "HSMWorks" is a trademark of
Autodesk; this project is independent and unaffiliated. No HSMWorks code,
text, assets or post processors were used.

> **Status: pre-1.0, for testing.** Every toolpath is verified against the
> part, the stock and the fixtures before it can be posted, and anything that
> cannot be proven safe is refused by name. Still, check every program in
> your machine's own simulation and dry-run it before cutting metal.
