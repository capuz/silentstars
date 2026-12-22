---
repo: "Far-Beyond-Pulsar/Helio"
name: "Helio"
description: "A high performance rendering engine implemented in Rust"
readmeQualityOk: true
url: "https://github.com/Far-Beyond-Pulsar/Helio"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
stars: 18
forks: 5
openIssues: 4
closedIssues: 185
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-02-04T15:23:35Z"
lastCommitAt: "2026-12-22T20:22:21Z"
lastReleaseAt: "2026-03-11T21:39:15Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 62
maintainers: ["tristanpoland", "Tuafo", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/576e13b7233281c1c3563ba7eb06b632cb4736be6b962d021d6d18c2ef84a951/Far-Beyond-Pulsar/Helio"
---

A kind-agnostic, GPU-driven renderer in Rust on wgpu

Helio is the renderer of the [Pulsar](https://github.com/Far-Beyond-Pulsar/Pulsar-Native) engine.
It owns the frame, the render graph, GPU uploads, shaders, profiling and settings.
It knows no object kind. Meshes, lights, materials, sky, fog, water, voxels, foliage and every other kind are Pulsar plugins that bring their own components, features, passes and contracts.

This README covers what Helio is, its layers, the seams a plugin plugs into, and how to build and test it.
The design and its history are in [`docs/architecture/`](https://github.com/Far-Beyond-Pulsar/Helio/blob/HEAD/docs/architecture/).
