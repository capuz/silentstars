---
repo: "tuzuminami/symplect3d"
name: "symplect3d"
description: "CUDA-independent procedural 3D physics and photoreal CGI rendering engine in Rust (portable CPU + vendor-neutral wgpu), with AI-first architecture and documentation."
readmeQualityOk: true
url: "https://github.com/tuzuminami/symplect3d"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 62
forks: 4
openIssues: 30
closedIssues: 26
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-27T01:39:36Z"
lastCommitAt: "2026-12-29T00:13:07Z"
lastReleaseAt: "2026-12-28T09:12:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 89
undervaluedScore: 35
maintainers: ["tuzuminami"]
openGraphImageUrl: "https://opengraph.githubassets.com/1efe7d0346025c0bf9dd161b7187f843b32bbe581ff515315ba704dbe85e0028/tuzuminami/symplect3d"
---

https://github.com/user-attachments/assets/f676bf66-6932-4edc-9169-6775276110dd

**New here?** Just keep reading, or go straight to [your first picture](#draw-your-first-picture).<br>**Want the details?** The [guide](https://github.com/tuzuminami/symplect3d/blob/HEAD/docs/guide.md) has every command, the math with the code behind it, and the measurements.

## One calculation, two pictures

On the left is **Beauty**, the finished picture. On the right is **Clay**, the same moment with color and material taken away. The engine works out what is visible only once and paints that result twice, so the two outlines never drift apart. If a picture looks wrong, Clay tells you whether the shape or the paint is to blame.

## Water, ice, snow, stone

Eight samples built on top of symplect3d. The engine drew the frames, found what is visible, wrote the files and checked them. Much of the look and motion of the materials was written for each sample, and **that code is not in this repository**.
