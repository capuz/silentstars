---
repo: "souta-lab/facet"
name: "facet"
description: "Native Vulkan 1.3 renderer for Minecraft 1.12.2 on CleanroomMC — Iris-format shader packs, GPU-driven terrain."
readmeQualityOk: true
url: "https://github.com/souta-lab/facet"
homepage: "https://s0u7a.net"
language: "Java"
languages: ["Java"]
languagePcts: [96]
topics: ["minecraft", "minecraft-forge", "vulkan", "cleanroommc", "graphics-engine", "minecraft-mod", "optimization", "rendering", "shader-packs"]
stars: 8
forks: 3
openIssues: 16
closedIssues: 198
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2026-10-08T11:10:35Z"
lastCommitAt: "2026-12-18T05:42:19Z"
lastReleaseAt: "2026-11-19T21:31:05Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 69
maintainers: ["souta-lab", "geyesborg", "An0nym0us-Cr4ck3r"]
openGraphImageUrl: "https://opengraph.githubassets.com/64e4760e97a054aafeeb1749bfdaa3d0325bdb60c78ea014f20070b46ae2f1e8/souta-lab/facet"
discussionCount: 2
---

## Overview

> **Project status: pre-release.** Facet has not shipped a supported release
> yet. The first public release will be **0.4.0**, and it ships only when the
> reported rendering defects are fixed and Facet beats Celeritas on the
> project's benchmark scenes. Every existing release on the
> [Releases page](https://github.com/souta-lab/facet/releases) is an old
> pre-release marked **DO NOT USE** — please do not install them. If you want
> to test the current state, use a CI build artifact instead (see
> [Trying a CI build](#trying-a-ci-build-experimental)) or build from source.
> Questions and show-and-tell belong in
> [Discussions](https://github.com/souta-lab/facet/discussions); reproducible
> bugs belong in [Issues](https://github.com/souta-lab/facet/issues).

Facet replaces Minecraft 1.12.2's renderer on CleanroomMC with a native Vulkan 1.3 engine. It creates the game window without an OpenGL context and renders terrain, entities, items, particles, sky, clouds, and the GUI directly through Vulkan.

Facet is a full rewrite from the former `celtium` codebase. It is not based on Celeritas and contains zero Celeritas code.

Key design choices:
