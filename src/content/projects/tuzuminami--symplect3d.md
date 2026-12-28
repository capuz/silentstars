---
repo: "tuzuminami/symplect3d"
name: "symplect3d"
description: "CUDA-independent procedural 3D physics and photoreal CGI rendering engine in Rust (portable CPU + vendor-neutral wgpu), with AI-first architecture and documentation."
readmeQualityOk: true
url: "https://github.com/tuzuminami/symplect3d"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 56
forks: 4
openIssues: 6
closedIssues: 21
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-27T01:39:36Z"
lastCommitAt: "2026-12-28T12:12:45Z"
lastReleaseAt: "2026-12-28T09:12:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 40
maintainers: ["tuzuminami"]
openGraphImageUrl: "https://opengraph.githubassets.com/2975cb69e3565ac530374b824b9336b86d8a0decd97d288618f4db98607f351f/tuzuminami/symplect3d"
---

https://github.com/user-attachments/assets/f676bf66-6932-4edc-9169-6775276110dd

**New here?** Just keep reading, or go straight to [your first picture](#draw-your-first-picture).<br>**Want the details?** The [guide](https://github.com/tuzuminami/symplect3d/blob/HEAD/docs/guide.md) has every command, the math with the code behind it, and the measurements.

## One calculation, two pictures

On the left is **Beauty**, the finished picture. On the right is **Clay**, the same moment with color and material taken away. The engine works out what is visible only once and paints that result twice, so the two outlines never drift apart. If a picture looks wrong, Clay tells you whether the shape or the paint is to blame.

## Water, ice, snow, stone

Eight samples built on top of symplect3d. The engine drew the frames, found what is visible, wrote the files and checked them. Much of the look and motion of the materials was written for each sample, and **that code is not in this repository**.

The [requests given to the AI agents](https://github.com/tuzuminami/symplect3d/blob/HEAD/prompts/README.md) are published with all ten samples, with templates you can try yourself.
