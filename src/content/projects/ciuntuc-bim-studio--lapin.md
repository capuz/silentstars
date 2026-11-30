---
repo: "Ciuntuc-BIM-Studio/lapin"
name: "lapin"
description: "Lapin — an open-source classic BIM modeller built natively on IFC (MIT). Helpware: if it helps you, please help someone who needs it, in any way you can."
readmeQualityOk: true
url: "https://github.com/Ciuntuc-BIM-Studio/lapin"
language: "TypeScript"
languages: ["TypeScript", "C#"]
languagePcts: [54, 42]
stars: 191
forks: 52
openIssues: 51
closedIssues: 55
watchers: 5
contributors: 11
recentReleases: 3
createdAt: "2026-10-23T18:13:01Z"
lastCommitAt: "2026-11-30T12:34:27Z"
lastReleaseAt: "2026-11-28T05:49:07Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 31
maintainers: ["ionuting", "falkenvdlagent", "cloo"]
openGraphImageUrl: "https://opengraph.githubassets.com/6a83e790e14f29f240fc54686a580a078cfa92254100bc5ded9a16cb527863e7/Ciuntuc-BIM-Studio/lapin"
---

# Lapin

BIM authoring for architects and engineers.

Lapin is a desktop application and a classic modeller on the IFC schema. Its interface
(React, TypeScript, three.js) runs in a Tauri window and talks over a local WebSocket to
Lapin's engine (C#, .NET 10, `engine/`), which holds the IFC model and derives its geometry
with its own B-rep kernel (`engine/src/Geometry`) and manifold for the booleans.

> Open source under the MIT licence (see `LICENSE`), and helpware (below).
> The geometry kernel was taken from BubbleBIM Pro (the author's own engine) on
> 25.10.2026 and is Lapin's own code since, under the same licence. manifold
> (Apache-2.0) and Clipper2 (BSL-1.0) are described in `engine/native/README.md`.
> The LAZ decoder is a C# port of laz-rs (Apache-2.0): its notice is in
> `engine/src/Platform/Lapin.PointClouds/Laz/NOTICE.md`.
