---
repo: "cococry/runara"
name: "runara"
description: "Minimal & fast 2D rendering engine"
readmeQualityOk: true
url: "https://github.com/cococry/runara"
language: "C"
languages: ["C"]
languagePcts: [97]
stars: 75
forks: 9
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2024-07-31T14:31:10Z"
lastCommitAt: "2026-12-04T19:51:29Z"
lastReleaseAt: "2026-10-28T16:40:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 52
maintainers: ["cococry"]
openGraphImageUrl: "https://opengraph.githubassets.com/7009214eea1915fc5edb52c04c2e13238c97d2545dd0e45adb65f283c4e7d7a7/cococry/runara"
---

**Runara is a simple, well documented, bloatless 2D rendering library**

Runara is a high level abstraction over both Vulkan and OpenGL that renders and manages 2D textures and rectangles. 
It implements an instanced batch renderer that efficiently draws queued lists of textures and rectangles in an immediate-mode
manner. One can upload texture data into Runara's managed texture atlas or to directly to a dedicated texture.  

---

## Features
- **Vulkan & OpenGL** backend support 
- Efficient instanced & batched 2D renderer 
- Merging of adjacent render batches
- Optimized 3D texture atlas
- **Highly embeddable**; does not force any display platform  
- Ability to supply [custom shaders](https://github.com/cococry/runara/blob/master/examples/custom-shader-gl.c)
