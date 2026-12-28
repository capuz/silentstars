---
repo: "BWSL-Lang/BWSL"
name: "BWSL"
description: "Brawl Shading Language"
readmeQualityOk: true
url: "https://github.com/BWSL-Lang/BWSL"
language: "C++"
languages: ["C++"]
languagePcts: [78]
stars: 5
forks: 0
openIssues: 0
closedIssues: 71
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2025-12-27T23:01:37Z"
lastCommitAt: "2026-12-28T13:53:49Z"
lastReleaseAt: "2026-10-15T08:23:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 83
maintainers: ["apresthus"]
openGraphImageUrl: "https://opengraph.githubassets.com/eab0d9d75993cda651f9465ae412ea1339392cfdfb3c3ca2c69649fceedbd805/BWSL-Lang/BWSL"
---

# BWSL - Shader Language Compiler

BWSL (Brawl Shading Language) is a graphics and compute shader language with a compiler that generates SPIR-V and cross-compiles to Metal, HLSL, GLSL, and GLSL ES (WebGL).

[Documentation](https://www.bwsl.dev) · [Language reference](https://www.bwsl.dev/docs/language) · [Getting started](#getting-started)

## Example Shaders

A graphics pipeline keeps its vertex and fragment stages together. Values written
to `output.uv` in the vertex stage become interpolated `input.uv` values in the
fragment stage. Floating-point varyings use perspective-correct interpolation by
default. Decorate the vertex-stage output assignment with `@noperspective` for
linear interpolation in screen space, `@flat` to disable interpolation, or
`@centroid` to keep MSAA edge pixels inside the primitive—for example,
`@flat output.uv = attributes.texcoord;`. See
[varying interpolation](https://www.bwsl.dev/docs/language/shader-io#interpolation-qualifiers).
