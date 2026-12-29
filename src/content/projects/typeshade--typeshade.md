---
repo: "typeshade/typeshade"
name: "typeshade"
description: "Write GPU shaders in TypeScript."
readmeQualityOk: true
url: "https://github.com/typeshade/typeshade"
homepage: "https://typeshade.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["compiler", "computer-graphics", "glsl", "gpgpu", "graphics", "language-service", "rendering", "shader", "shaders", "shading-language"]
stars: 6
forks: 0
openIssues: 445
closedIssues: 588
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-09-07T08:19:16Z"
lastCommitAt: "2026-12-29T05:25:12Z"
lastReleaseAt: "2026-12-23T23:27:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 54
maintainers: ["claude", "Seungup"]
openGraphImageUrl: "https://opengraph.githubassets.com/c66f86a6dc4efbac6154cb9a64ce658d78e03b766db55f68ca55d2b99a070086/typeshade/typeshade"
---

# [TypeShade](https://typeshade.dev/)

**Write shaders in TypeScript. Start with `"use typeshade"`.**

TypeShade is a shader language and compiler built around the TypeScript authoring experience. A TypeScript source file opts into TypeShade with the file-level `"use typeshade"` directive, then uses TypeShade's typed resources, value layouts and shader-stage entry points.

- **TypeScript-shaped authoring.** Keep familiar functions, types, expressions and modules where they fit the GPU execution model.
- **GPU semantics at the language boundary.** `declare` resources, GPU value types and stage decorators make shader constraints explicit in the source.
- **One source, multiple targets.** The compiler lowers the TypeShade source to a shared IR and emits WGSL for WebGPU and GLSL ES 3.00 for WebGL2 where the example supports both.
- **Typed in the editor.** TypeScript catches wrong types and misspelled fields before shader code is emitted.
- **Reflection.** `reflect(module)` exposes bind groups, layouts and entry signatures from the same IR used for emission.
