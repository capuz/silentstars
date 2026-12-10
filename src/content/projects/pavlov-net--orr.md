---
repo: "pavlov-net/orr"
name: "orr"
description: "Experimental OpenPBR Raytracing Renderer"
readmeQualityOk: true
url: "https://github.com/pavlov-net/orr"
homepage: "https://orr.graphics/"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
topics: ["openpbr", "vulkan-renderer"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-30T18:42:12Z"
lastCommitAt: "2026-12-10T18:42:59Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 51
maintainers: ["stuartparmenter", "dependabot[bot]", "mate-h"]
openGraphImageUrl: "https://opengraph.githubassets.com/467cce6859905067bc9331af7919bda429309910289da34e605d65d350002ced/pavlov-net/orr"
---

# orr

orr (OpenPBR Raytracing Renderer) is an experimental renderer for Rust and Vulkan (with a Metal 4
backend in progress for Apple silicon), built around path tracing and OpenPBR materials, and aimed
at today's top end GPUs and the ones coming next.

It starts from one question: what would you build if you were starting now and looking ahead?
So all lighting is ray traced, geometry is meshlets from the start, the GPU decides what to draw,
and assets are built ahead of time into the forms the GPU reads directly. There's no shadow map
fallback and no older path kept alongside.

The [docs site](https://orr.graphics/) holds the guides and each crate's API docs.

## Get the data onto the GPU and let it work

orr follows the thinking in Sebastian Aaltonen's
[No Graphics API](https://www.sebastianaaltonen.com/blog/no-graphics-api), across the whole
renderer and not only at the GPU layer:
